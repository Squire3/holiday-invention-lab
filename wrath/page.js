var Lp=Object.create;var bu=Object.defineProperty;var Dp=Object.getOwnPropertyDescriptor;var Np=Object.getOwnPropertyNames;var Bp=Object.getPrototypeOf,Fp=Object.prototype.hasOwnProperty;var _u=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Op=(i,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Np(e))!Fp.call(i,s)&&s!==t&&bu(i,s,{get:()=>e[s],enumerable:!(n=Dp(e,s))||n.enumerable});return i};var Ya=(i,e,t)=>(t=i!=null?Lp(Bp(i)):{},Op(e||!i||!i.__esModule?bu(t,"default",{value:i,enumerable:!0}):t,i));var Tp=_u(Sc=>{"use strict";var EM=Symbol.for("react.transitional.element"),MM=Symbol.for("react.fragment");function _p(i,e,t){var n=null;if(t!==void 0&&(n=""+t),e.key!==void 0&&(n=""+e.key),"key"in e){t={};for(var s in e)s!=="key"&&(t[s]=e[s])}else t=e;return e=t.ref,{$$typeof:EM,type:i,key:n,ref:e!==void 0?e:null,props:t}}Sc.Fragment=MM;Sc.jsx=_p;Sc.jsxs=_p});var za=_u((DT,Sp)=>{"use strict";Sp.exports=Tp()});var LM=globalThis.Audio,DM=globalThis.Avatar,NM=globalThis.AvatarStack,BM=globalThis.Await,FM=globalThis.BackToTop,OM=globalThis.Bars,UM=globalThis.BulletList,GM=globalThis.Button,kM=globalThis.CalendarHeatmap,zM=globalThis.Callout,VM=globalThis.CardCarousel,WM=globalThis.CardGrid,XM=globalThis.Checkbox,YM=globalThis.Checklist,qM=globalThis.CodeBlock,ZM=globalThis.ColumnSeries,$M=globalThis.Columns,JM=globalThis.Confirm,KM=globalThis.ConfirmButton,QM=globalThis.DayView,jM=globalThis.Diagram,e1=globalThis.Divider,t1=globalThis.Equation,n1=globalThis.Floating,i1=globalThis.Footnote,s1=globalThis.Frac,r1=globalThis.Fragment,a1=globalThis.Gallery,o1=globalThis.Grid,l1=globalThis.Heatmap,c1=globalThis.Image,h1=globalThis.Input,u1=globalThis.Legend,d1=globalThis.LineChart,f1=globalThis.LinkButton,p1=globalThis.LinkCards,m1=globalThis.MapView,g1=globalThis.Matrix2x2,x1=globalThis.Metrics,y1=globalThis.MonthView,E1=globalThis.NumberedList,M1=globalThis.Page,v1=globalThis.PageHero,b1=globalThis.PageMeta,_1=globalThis.Paren,T1=globalThis.PhotoStrip,S1=globalThis.Pie,w1=globalThis.Pow,R1=globalThis.ProductCard,A1=globalThis.ProductRows,C1=globalThis.Properties,P1=globalThis.ProsCons,I1=globalThis.Quote,H1=globalThis.RatingSummary,L1=globalThis.ReplyButton,D1=globalThis.Rows,N1=globalThis.Scatter,B1=globalThis.Section,F1=globalThis.Segmented,O1=globalThis.Select,U1=globalThis.Sequence,G1=globalThis.SourceStamp,k1=globalThis.Sqrt,z1=globalThis.StackedBars,V1=globalThis.Stamp,W1=globalThis.Status,X1=globalThis.Stepper,Y1=globalThis.Steps,q1=globalThis.Suggestions,Z1=globalThis.Sum,$1=globalThis.SvgArrow,J1=globalThis.Table,K1=globalThis.TableOfContents,Q1=globalThis.Text,j1=globalThis.TextLink,ev=globalThis.Toggle,tv=globalThis.Venn,nv=globalThis.Video,iv=globalThis.WatchCard,sv=globalThis.WeekView,rv=globalThis.YearInReview,av=globalThis.computeDAGLayout,ov=globalThis.definePage,lv=globalThis.refreshSources,gn=globalThis.useCallback,Oi=globalThis.useEffect,cv=globalThis.useGrokTheme,hv=globalThis.useMemo,uv=globalThis.useReducer,Kt=globalThis.useRef,dv=globalThis.useSource,Dn=globalThis.useState;var rt=[{level:1,name:"HADES",title:"UNDERWORLD",yTop:2880,yBot:3200,primary:16722474,accent:16743194,ambient:3803915,cssPrimary:"#ff3b30",cssAccent:"#ff8c2a",noteHz:196,desc:"Cerberus Pop Bumpers"},{level:2,name:"POSEIDON",title:"ABYSSAL SEA",yTop:2560,yBot:2880,primary:58879,accent:35071,ambient:403512,cssPrimary:"#00e5ff",cssAccent:"#38a6ff",noteHz:220,desc:"Whirlpool Currents"},{level:3,name:"ARES",title:"WAR FORGE",yTop:2240,yBot:2560,primary:16735744,accent:16763955,ambient:3544069,cssPrimary:"#ff6614",cssAccent:"#ffd24c",noteHz:246.94,desc:"Battle Drop Targets"},{level:4,name:"HERMES",title:"WIND LANES",yTop:1920,yBot:2240,primary:16766720,accent:16774557,ambient:3155462,cssPrimary:"#ffd700",cssAccent:"#fff49e",noteHz:261.63,desc:"Speed-Boost Accelerators"},{level:5,name:"APOLLO",title:"SUN CHARIOT",yTop:1600,yBot:1920,primary:16755200,accent:16772696,ambient:3547140,cssPrimary:"#ffaa00",cssAccent:"#fff066",noteHz:293.66,desc:"Solar Prism & Pegasus Ramp"},{level:6,name:"ARTEMIS",title:"MOON HUNT",yTop:1280,yBot:1600,primary:3077552,accent:13697008,ambient:470562,cssPrimary:"#2ef5b0",cssAccent:"#c8ffeb",noteHz:329.63,desc:"Silver Crescent Targets"},{level:7,name:"HEPHAESTUS",title:"VOLCANO ANVIL",yTop:960,yBot:1280,primary:16729344,accent:15114565,ambient:3346950,cssPrimary:"#ff571a",cssAccent:"#f0b35e",noteHz:349.23,desc:"Lava Anvil Kickers"},{level:8,name:"ATHENA",title:"OWL SANCTUARY",yTop:640,yBot:960,primary:3048191,accent:16765286,ambient:596795,cssPrimary:"#3d8bff",cssAccent:"#ffd97d",noteHz:392,desc:"Aegis Shield Gates"},{level:9,name:"HERA",title:"STORM THRONE",yTop:320,yBot:640,primary:11947263,accent:15389183,ambient:2427450,cssPrimary:"#c063ff",cssAccent:"#ecd6ff",noteHz:440,desc:"Storm-Flash Slingshots"},{level:10,name:"ZEUS",title:"OLYMPUS SUMMIT",yTop:0,yBot:320,primary:4909311,accent:16771453,ambient:1452870,cssPrimary:"#5eeeff",cssAccent:"#ffed8a",noteHz:523.25,desc:"Summit Crown Victory"}];function qa(i){let e=Math.max(0,Math.min(9,Math.floor((3200-Math.max(1,Math.min(3199,i)))/320)));return rt[e]}var Un=[{id:0,tier:1,side:"L",px:122,py:3059.2,len:62,restAngle:.44,upAngle:-.58,rBase:10,rTip:5.5},{id:1,tier:1,side:"R",px:272,py:3059.2,len:62,restAngle:Math.PI-.44,upAngle:Math.PI+.58,rBase:10,rTip:5.5},{id:2,tier:2,side:"L",px:104,py:2470.4,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:3,tier:2,side:"R",px:290,py:2470.4,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:4,tier:3,side:"L",px:104,py:1830.4,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:5,tier:3,side:"R",px:290,py:1830.4,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:6,tier:4,side:"L",px:104,py:1190.4,len:64,restAngle:.42,upAngle:-.6,rBase:9.5,rTip:5.2},{id:7,tier:4,side:"R",px:290,py:1190.4,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.6,rBase:9.5,rTip:5.2},{id:8,tier:5,side:"L",px:104,py:563.2,len:64,restAngle:.42,upAngle:-.62,rBase:9.5,rTip:5.2},{id:9,tier:5,side:"R",px:290,py:563.2,len:64,restAngle:Math.PI-.42,upAngle:Math.PI+.62,rBase:9.5,rTip:5.2}],Fr=[{id:0,tier:2,x1:164,x2:230,y:2542.1,realm:3},{id:1,tier:3,x1:164,x2:230,y:1902.1,realm:5},{id:2,tier:4,x1:164,x2:230,y:1262.1,realm:7},{id:3,tier:5,x1:164,x2:230,y:634.9,realm:9}];function Tu(i,e,t,n,s,r,a="outer"){let o=[];for(let c=0;c<r;c++){let l=n+(s-n)*(c/r),h=n+(s-n)*((c+1)/r);o.push({x1:i+Math.cos(l)*t,y1:e+Math.sin(l)*t,x2:i+Math.cos(h)*t,y2:e+Math.sin(h)*t,rest:.5,kind:a})}return o}var Za=[...Tu(197,236.8,175,Math.PI,Math.PI*2,18,"outer"),{x1:22,y1:236.8,x2:22,y2:2951.7,rest:.5,kind:"outer"},{x1:22,y1:2951.7,x2:118,y2:3046.4,rest:.42,kind:"guide"},{x1:372,y1:236.8,x2:372,y2:2621.4,rest:.5,kind:"outer"},...Tu(372,2677.8,32,-Math.PI*.5,0,8,"lane"),{x1:404,y1:2677.8,x2:404,y2:3169.3,rest:.4,kind:"lane"},{x1:372,y1:3169.3,x2:404,y2:3169.3,rest:.3,kind:"lane"},{x1:372,y1:2732.8,x2:372,y2:3169.3,rest:.45,kind:"lane"},{x1:372,y1:2951.7,x2:276,y2:3046.4,rest:.42,kind:"guide"},{x1:66,y1:2826.2,x2:66,y2:2900.5,rest:.55,kind:"sling"},{x1:66,y1:2900.5,x2:108,y2:2933.8,rest:.55,kind:"sling"},{x1:66,y1:2826.2,x2:108,y2:2933.8,rest:1.15,sling:!0,slingId:0,kind:"sling"},{x1:328,y1:2826.2,x2:328,y2:2900.5,rest:.55,kind:"sling"},{x1:328,y1:2900.5,x2:286,y2:2933.8,rest:.55,kind:"sling"},{x1:328,y1:2826.2,x2:286,y2:2933.8,rest:1.15,sling:!0,slingId:1,kind:"sling"},{x1:22,y1:2373.1,x2:99,y2:2458.2,rest:.42,kind:"guide"},{x1:372,y1:2373.1,x2:295,y2:2458.2,rest:.42,kind:"guide"},{x1:22,y1:1733.1,x2:99,y2:1818.2,rest:.42,kind:"guide"},{x1:372,y1:1733.1,x2:295,y2:1818.2,rest:.42,kind:"guide"},{x1:22,y1:1093.1,x2:99,y2:1178.2,rest:.42,kind:"guide"},{x1:372,y1:1093.1,x2:295,y2:1178.2,rest:.42,kind:"guide"},{x1:22,y1:465.9,x2:99,y2:551,rest:.42,kind:"guide"},{x1:372,y1:465.9,x2:295,y2:551,rest:.42,kind:"guide"},{x1:68,y1:330.2,x2:68,y2:396.8,rest:.55,kind:"sling"},{x1:68,y1:396.8,x2:108,y2:427.5,rest:.55,kind:"sling"},{x1:68,y1:330.2,x2:108,y2:427.5,rest:1.2,sling:!0,slingId:2,kind:"sling"},{x1:326,y1:330.2,x2:326,y2:396.8,rest:.55,kind:"sling"},{x1:326,y1:396.8,x2:286,y2:427.5,rest:.55,kind:"sling"},{x1:326,y1:330.2,x2:286,y2:427.5,rest:1.2,sling:!0,slingId:3,kind:"sling"},{x1:22,y1:1984,x2:54,y2:2041.6,rest:.7,kind:"rail"},{x1:54,y1:2041.6,x2:22,y2:2099.2,rest:.7,kind:"rail"},{x1:372,y1:1984,x2:340,y2:2041.6,rest:.7,kind:"rail"},{x1:340,y1:2041.6,x2:372,y2:2099.2,rest:.7,kind:"rail"},{x1:22,y1:3092.5,x2:122,y2:3073.3,rest:.5,kind:"rail"},{x1:372,y1:3092.5,x2:272,y2:3073.3,rest:.5,kind:"rail"},{x1:22,y1:2506.2,x2:104,y2:2484.5,rest:.5,kind:"rail"},{x1:372,y1:2506.2,x2:290,y2:2484.5,rest:.5,kind:"rail"},{x1:22,y1:1866.2,x2:104,y2:1844.5,rest:.5,kind:"rail"},{x1:372,y1:1866.2,x2:290,y2:1844.5,rest:.5,kind:"rail"},{x1:22,y1:1226.2,x2:104,y2:1204.5,rest:.5,kind:"rail"},{x1:372,y1:1226.2,x2:290,y2:1204.5,rest:.5,kind:"rail"},{x1:22,y1:599,x2:104,y2:577.3,rest:.5,kind:"rail"},{x1:372,y1:599,x2:290,y2:577.3,rest:.5,kind:"rail"},{x1:22,y1:1344,x2:54,y2:1401.6,rest:.7,kind:"rail"},{x1:54,y1:1401.6,x2:22,y2:1459.2,rest:.7,kind:"rail"},{x1:372,y1:1344,x2:340,y2:1401.6,rest:.7,kind:"rail"},{x1:340,y1:1401.6,x2:372,y2:1459.2,rest:.7,kind:"rail"}],Gn=[{id:0,x:116,y:2762.2,r:20,realm:1,points:1500,kick:540},{id:1,x:278,y:2762.2,r:20,realm:1,points:1500,kick:540},{id:2,x:96,y:2598.4,r:17,realm:2,points:2e3,kick:560},{id:3,x:298,y:2598.4,r:17,realm:2,points:2e3,kick:560},{id:4,x:132,y:2310.4,r:19,realm:3,points:3500,kick:620},{id:5,x:262,y:2310.4,r:19,realm:3,points:3500,kick:620},{id:6,x:197,y:2073.6,r:20,realm:4,points:4500,kick:680},{id:7,x:132,y:1664,r:20,realm:5,points:5500,kick:640},{id:8,x:262,y:1664,r:20,realm:5,points:5500,kick:640},{id:9,x:112,y:1452.8,r:19,realm:6,points:6500,kick:640},{id:10,x:282,y:1452.8,r:19,realm:6,points:6500,kick:640},{id:11,x:197,y:1350.4,r:20,realm:6,points:7e3,kick:660},{id:12,x:128,y:1030.4,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:13,x:266,y:1030.4,r:21,realm:7,points:8500,kick:740,kind:"anvil"},{id:14,x:114,y:812.8,r:19,realm:8,points:1e4,kick:680},{id:15,x:280,y:812.8,r:19,realm:8,points:1e4,kick:680},{id:16,x:197,y:714.2,r:21,realm:8,points:12e3,kick:700},{id:17,x:106,y:302.1,r:18,realm:9,points:15e3,kick:700},{id:18,x:288,y:302.1,r:18,realm:9,points:15e3,kick:700},{id:19,x:106,y:186.9,r:19,realm:10,points:25e3,kick:740,kind:"summit"},{id:20,x:288,y:186.9,r:19,realm:10,points:25e3,kick:740,kind:"summit"}],kn=[{id:0,x:42,y:2304,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:1,x:42,y:2247.7,w:10,h:32,angle:.12,realm:3,points:5e3,kind:"drop"},{id:2,x:352,y:2284.8,w:12,h:42,angle:-.12,realm:3,points:15e3,kind:"pegasus",label:"PEGASUS"},{id:3,x:42,y:1648.6,w:12,h:42,angle:.12,realm:5,points:25e3,kind:"pegasus",label:"PEGASUS"},{id:4,x:352,y:1516.8,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:5,x:352,y:1459.2,w:10,h:32,angle:-.12,realm:6,points:8e3,kind:"drop"},{id:6,x:44,y:755.2,w:12,h:40,angle:.14,realm:8,points:14e3,kind:"shield"},{id:7,x:350,y:755.2,w:12,h:40,angle:-.14,realm:8,points:14e3,kind:"shield"},{id:8,x:197,y:84.5,w:68,h:18,angle:0,realm:10,points:25e4,kind:"crown",label:"ZEUS CROWN"}],$a=[{id:0,x:88,y:2105.6,w:34,h:110,vx:30,vy:-880,realm:4},{id:1,x:306,y:2105.6,w:34,h:110,vx:-30,vy:-880,realm:4},{id:2,x:197,y:1075.2,w:38,h:90,vx:0,vy:-820,realm:7}],ji=[{id:0,name:"OLYMPUS ASCENT RAMP",subtitle:"ELEVATED CLIMB TO APOLLO!",kind:"climb",mouthX:82,mouthY:2291.2,mouthR:25,minVy:-120,speed:560,exitVx:150,exitVy:-300,points:18e3,color:16762941,cssColor:"#ffc83d",points3d:[{x:82,y:2291.2,z:.55},{x:54,y:2201.6,z:2},{x:46,y:2073.6,z:2.65},{x:48,y:1932.8,z:2.75},{x:96,y:1811.2,z:2.3},{x:192,y:1743.4,z:.65}]},{id:1,name:"CELESTIAL STAIRWAY RAMP",subtitle:"SOARING TO ZEUS GATEWAY!",kind:"climb",mouthX:312,mouthY:1644.8,mouthR:25,minVy:-120,speed:620,exitVx:-150,exitVy:-300,points:35e3,color:4909311,cssColor:"#4ae8ff",points3d:[{x:312,y:1644.8,z:.55},{x:342,y:1516.8,z:2.1},{x:346,y:1254.4,z:2.85},{x:346,y:947.2,z:2.95},{x:332,y:640,z:2.65},{x:268,y:505.6,z:1.7},{x:218,y:458.2,z:.65}]},{id:2,name:"STYX EXPRESS WIREFORM",subtitle:"ALL THE WAY DOWN TO LEVEL 1!",kind:"express",mouthX:78,mouthY:1056,mouthR:25,minVy:-90,speed:780,exitVx:170,exitVy:140,points:25e3,color:16731451,cssColor:"#ff5a47",points3d:[{x:78,y:1056,z:.55},{x:42,y:998.4,z:2.2},{x:36,y:1177.6,z:3},{x:36,y:1587.2,z:3.05},{x:36,y:2073.6,z:2.95},{x:36,y:2534.4,z:2.7},{x:40,y:2828.8,z:1.6},{x:52,y:2924.8,z:.55}]},{id:3,name:"OLYMPUS EXPRESS WIREFORM",subtitle:"ZEUS SUMMIT -> LEVEL 1 EXPRESS!",kind:"express",mouthX:318,mouthY:236.8,mouthR:26,minVy:0,speed:860,exitVx:-170,exitVy:140,points:5e4,color:16770155,cssColor:"#ffe46b",points3d:[{x:318,y:236.8,z:.55},{x:356,y:211.2,z:2.3},{x:358,y:460.8,z:3.15},{x:358,y:998.4,z:3.15},{x:358,y:1587.2,z:3.1},{x:358,y:2201.6,z:2.95},{x:354,y:2739.2,z:1.9},{x:342,y:2924.8,z:.55}]}],Ja=[{level:1,name:"HADES",x:2,y:2956.8,facing:.85},{level:2,name:"POSEIDON",x:396,y:2649.6,facing:-.85},{level:3,name:"ARES",x:2,y:2355.2,facing:.85},{level:4,name:"HERMES",x:396,y:2060.8,facing:-.85},{level:5,name:"APOLLO",x:2,y:1728,facing:.85},{level:6,name:"ARTEMIS",x:396,y:1420.8,facing:-.85},{level:7,name:"HEPHAESTUS",x:2,y:1088,facing:.85},{level:8,name:"ATHENA",x:396,y:780.8,facing:-.85},{level:9,name:"HERA",x:2,y:441.6,facing:.85},{level:10,name:"ZEUS",x:197,y:17.9,facing:0}],yn={x:312,y:1594.9,r:15},ps=7,Su=[{side:-1,x1:22,x2:100,y1:1958.4,y2:2370.6},{side:1,x1:294,x2:372,y1:1958.4,y2:2370.6}],Hc=-860,wu=5200,Ru=1.6;var md=0,Eh=1,gd=2;var ba=1,xd=2,xr=3,cs=0,Hn=1,Nt=2,_s=0,yr=1,wt=2,Mh=3,vh=4,yd=5;var Ts=100,Ed=101,Md=102,vd=103,bd=104,_d=200,Td=201,Sd=202,wd=203,bh=204,_h=205,Rd=206,Ad=207,Cd=208,Pd=209,Id=210,Hd=211,Ld=212,Dd=213,Nd=214,Lo=0,Do=1,No=2,Js=3,Bo=4,Fo=5,Oo=6,Uo=7,Th=0,Bd=1,Fd=2,Ii=0,Sh=1,wh=2,Rh=3,_a=4,Ah=5,Ch=6,Ph=7;var Ih=300,qi=301,hs=302,Ta=303,Sa=304,Xn=1e3,Wn=1001,Go=1002,hn=1003,ml=1004;var Hh=1005;var In=1006,Od=1007;var Ss=1008;var Bn=1009,Lh=1010,Dh=1011,Er=1012,gl=1013,mi=1014,Ln=1015,gi=1016,xl=1017,yl=1018,ws=1020,Nh=35902,Bh=35899,Fh=1021,Oh=1022,xi=1023,Ti=1026,Hi=1027,El=1028,Ml=1029,us=1030,vl=1031;var bl=1033,wa=33776,Ra=33777,Aa=33778,Ca=33779,_l=35840,Tl=35841,Sl=35842,wl=35843,Rl=36196,Al=37492,Cl=37496,Pl=37488,Il=37489,Pa=37490,Hl=37491,Ll=37808,Dl=37809,Nl=37810,Bl=37811,Fl=37812,Ol=37813,Ul=37814,Gl=37815,kl=37816,zl=37817,Vl=37818,Wl=37819,Xl=37820,Yl=37821,ql=36492,Zl=36494,$l=36495,Jl=36283,Kl=36284,Ia=36285,Ql=36286;var Zr=2300,ko=2301,Po=2302,oh=2303,lh=2400,ch=2401,hh=2402;var Ud=3200;var jl=0,Gd=1,Zi="",ln="srgb",$r="srgb-linear",Jr="linear",Zt="srgb";var Io=7680;var kd=519,zd=512,Vd=513,Wd=514,Uh=515,Xd=516,Yd=517,Gh=518,kh=519,qd=35044,ec=35048;var zh="300 es",Qn=2e3,Ks=2001;function Up(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Gp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Gp.Float16Array=Float16Array);function kp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zd(){let i=Qs("canvas");return i.style.display="block",i}var Au={},js=null;function Vh(...i){let e="THREE."+i.shift();js?js("log",e,...i):console.log(e,...i)}function $d(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function vt(...i){i=$d(i);let e="THREE."+i.shift();if(js)js("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function bt(...i){i=$d(i);let e="THREE."+i.shift();if(js)js("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in Au||(Au[e]=!0,vt(...i))}function Jd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Kd={[Lo]:Lo,[No]:Oo,[Bo]:Bo,[Js]:Fo,[Do]:Do,[Oo]:No,[Uo]:Uo,[Fo]:Js},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,zo=180/Math.PI;function Mr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[t&63|128]+wn[t>>8&255]+"-"+wn[t>>16&255]+wn[t>>24&255]+wn[n&255]+wn[n>>8&255]+wn[n>>16&255]+wn[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function zp(i,e){return(i%e+e)%e}function Dc(i,e,t){return(1-t)*i+t*e}function tc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Wh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Wp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Wh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Fe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(d!==x||c!==u||l!==p||h!==m){let g=c*u+l*p+h*m+d*x;g<0&&(u=-u,p=-p,m=-m,x=-x,g=-g);let f=1-o;if(g<.9995){let E=Math.acos(g),_=Math.sin(E);f=Math.sin(f*E)/_,o=Math.sin(o*E)/_,c=c*f+u*o,l=l*f+p*o,h=h*f+m*o,d=d*f+x*o}else{c=c*f+u*o,l=l*f+p*o,h=h*f+m*o,d=d*f+x*o;let E=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=E,l*=E,h*=E,d*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*d+c*p-l*u,e[t+1]=c*m+h*u+l*d-o*p,e[t+2]=l*m+h*p+o*u-c*d,e[t+3]=h*m-o*d-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),d=o(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"YXZ":this._x=u*h*d+l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"ZXY":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d-u*p*m;break;case"ZYX":this._x=u*h*d-l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d+u*p*m;break;case"YZX":this._x=u*h*d+l*p*m,this._y=l*p*d+u*h*m,this._z=l*h*m-u*p*d,this._w=l*h*d-u*p*m;break;case"XZY":this._x=u*h*d-l*p*m,this._y=l*p*d-u*h*m,this._z=l*h*m+u*p*d,this._w=l*h*d+u*p*m;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=n+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*h,this.y=n+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Nc.copy(this).projectOnVector(e),this.sub(Nc)}reflect(e){return this.sub(Nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new V,Cu=new Nn,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],p=n[5],m=n[8],x=s[0],g=s[3],f=s[6],E=s[1],_=s[4],M=s[7],T=s[2],b=s[5],y=s[8];return r[0]=a*x+o*E+c*T,r[3]=a*g+o*_+c*b,r[6]=a*f+o*M+c*y,r[1]=l*x+h*E+d*T,r[4]=l*g+h*_+d*b,r[7]=l*f+h*M+d*y,r[2]=u*x+p*E+m*T,r[5]=u*g+p*_+m*b,r[8]=u*f+p*M+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,p=l*r-a*c,m=t*d+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=d*x,e[1]=(s*l-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=u*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*c-l*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Bc=new St,Pu=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Iu=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xp(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Zt&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Zt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:e,whitePoint:n,transfer:Jr,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:Pu,fromXYZ:Iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}var Ut=Xp();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ds,Vo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=Qs("canvas")),Ds.width=e.width,Ds.height=e.height;let s=Ds.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wi(t[n]/255)*255):t[n]=Wi(t[n]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yp=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=Mr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fc(s[a].image)):r.push(Fc(s[a]))}else r=Fc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var qp=0,Oc=new V,Cn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Wn,s=Wn,r=In,a=Ss,o=xi,c=Bn,l=i.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Mr(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ih)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xn:e.x=e.x-Math.floor(e.x);break;case Wn:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xn:e.y=e.y-Math.floor(e.y);break;case Wn:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Ih;Cn.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],p=c[5],m=c[9],x=c[2],g=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,M=(p+1)/2,T=(f+1)/2,b=(h+u)/4,y=(d+x)/4,v=(m+g)/4;return _>M&&_>T?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=b/n,r=y/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=v/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=y/r,s=v/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(d-x)/E,this.z=(u-h)/E,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wo=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new er(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Yn=class extends Wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Kr=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Xo=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Wn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var kt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g)}set(e,t,n,s,r,a,o,c,l,h,d,u,p,m,x,g){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ns.setFromMatrixColumn(e,0).length(),r=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=p+m*l,t[5]=u-x*l,t[9]=-o*c,t[2]=x-u*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u+x*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=x+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,p=c*d,m=l*h,x=l*d;t[0]=u-x*o,t[4]=-a*d,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=x-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,p=a*d,m=o*h,x=o*d;t[0]=c*h,t[4]=m*l-p,t[8]=u*l+x,t[1]=c*d,t[5]=x*l+u,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-u*d,t[8]=m*d+p,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=p*d+m,t[10]=u-x*d}else if(e.order==="XZY"){let u=a*c,p=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+x,t[5]=a*h,t[9]=p*d-m,t[2]=m*d-p,t[6]=o*h,t[10]=x*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Zp,e,$p)}lookAt(e,t,n){let s=this.elements;return zn.subVectors(e,t),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),es.crossVectors(n,zn),es.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),es.crossVectors(n,zn)),es.normalize(),Ka.crossVectors(zn,es),s[0]=es.x,s[4]=Ka.x,s[8]=zn.x,s[1]=es.y,s[5]=Ka.y,s[9]=zn.y,s[2]=es.z,s[6]=Ka.z,s[10]=zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],p=n[13],m=n[2],x=n[6],g=n[10],f=n[14],E=n[3],_=n[7],M=n[11],T=n[15],b=s[0],y=s[4],v=s[8],H=s[12],S=s[1],U=s[5],F=s[9],G=s[13],Z=s[2],P=s[6],O=s[10],W=s[14],k=s[3],Y=s[7],Q=s[11],de=s[15];return r[0]=a*b+o*S+c*Z+l*k,r[4]=a*y+o*U+c*P+l*Y,r[8]=a*v+o*F+c*O+l*Q,r[12]=a*H+o*G+c*W+l*de,r[1]=h*b+d*S+u*Z+p*k,r[5]=h*y+d*U+u*P+p*Y,r[9]=h*v+d*F+u*O+p*Q,r[13]=h*H+d*G+u*W+p*de,r[2]=m*b+x*S+g*Z+f*k,r[6]=m*y+x*U+g*P+f*Y,r[10]=m*v+x*F+g*O+f*Q,r[14]=m*H+x*G+g*W+f*de,r[3]=E*b+_*S+M*Z+T*k,r[7]=E*y+_*U+M*P+T*Y,r[11]=E*v+_*F+M*O+T*Q,r[15]=E*H+_*G+M*W+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15],E=c*p-l*u,_=o*p-l*d,M=o*u-c*d,T=a*p-l*h,b=a*u-c*h,y=a*d-o*h;return t*(x*E-g*_+f*M)-n*(m*E-g*T+f*b)+s*(m*_-x*T+f*y)-r*(m*M-x*b+g*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],E=t*o-n*a,_=t*c-s*a,M=t*l-r*a,T=n*c-s*o,b=n*l-r*o,y=s*l-r*c,v=h*x-d*m,H=h*g-u*m,S=h*f-p*m,U=d*g-u*x,F=d*f-p*x,G=u*f-p*g,Z=E*G-_*F+M*U+T*S-b*H+y*v;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/Z;return e[0]=(o*G-c*F+l*U)*P,e[1]=(s*F-n*G-r*U)*P,e[2]=(x*y-g*b+f*T)*P,e[3]=(u*b-d*y-p*T)*P,e[4]=(c*S-a*G-l*H)*P,e[5]=(t*G-s*S+r*H)*P,e[6]=(g*M-m*y-f*_)*P,e[7]=(h*y-u*M+p*_)*P,e[8]=(a*F-o*S+l*v)*P,e[9]=(n*S-t*F-r*v)*P,e[10]=(m*b-x*M+f*E)*P,e[11]=(d*M-h*b-p*E)*P,e[12]=(o*H-a*U-c*v)*P,e[13]=(t*U-n*H+s*v)*P,e[14]=(x*_-m*T-g*E)*P,e[15]=(h*T-d*_+u*E)*P,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,p=r*h,m=r*d,x=a*h,g=a*d,f=o*d,E=c*l,_=c*h,M=c*d,T=n.x,b=n.y,y=n.z;return s[0]=(1-(x+f))*T,s[1]=(p+M)*T,s[2]=(m-_)*T,s[3]=0,s[4]=(p-M)*b,s[5]=(1-(u+f))*b,s[6]=(g+E)*b,s[7]=0,s[8]=(m+_)*y,s[9]=(g-E)*y,s[10]=(1-(u+x))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),c=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ai.copy(this);let l=1/a,h=1/o,d=1/c;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=h,ai.elements[5]*=h,ai.elements[6]*=h,ai.elements[8]*=d,ai.elements[9]*=d,ai.elements[10]*=d,t.setFromRotationMatrix(ai),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2*r/(t-e),d=2*r/(n-s),u=(t+e)/(t-e),p=(n+s)/(n-s),m,x;if(c)m=r/(a-r),x=a*r/(a-r);else if(o===Qn)m=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Ks)m=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn,c=!1){let l=this.elements,h=2/(t-e),d=2/(n-s),u=-(t+e)/(t-e),p=-(n+s)/(n-s),m,x;if(c)m=1/(a-r),x=a/(a-r);else if(o===Qn)m=-2/(a-r),x=-(a+r)/(a-r);else if(o===Ks)m=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ns=new V,ai=new kt,Zp=new V(0,0,0),$p=new V(1,1,1),es=new V,Ka=new V,zn=new V,Hu=new kt,Lu=new Nn,qn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lu.setFromEuler(this),this.setFromQuaternion(Lu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Jp=0,Du=new V,Bs=new Nn,Ui=new kt,Qa=new V,Or=new V,Kp=new V,Qp=new Nn,Nu=new V(1,0,0),Bu=new V(0,1,0),Fu=new V(0,0,1),Ou={type:"added"},jp={type:"removed"},Fs={type:"childadded",child:null},Uc={type:"childremoved",child:null},Gc=!0,kc=!0,fn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=Mr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new qn,n=new Nn,s=new V(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new kt},normalMatrix:{value:new St}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Gc,this.matrixWorldAutoUpdate=kc,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Nu,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return Du.copy(e).applyQuaternion(this.quaternion),this.position.add(Du.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nu,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ui.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ui.lookAt(Or,Qa,this.up):Ui.lookAt(Qa,Or,this.up),this.quaternion.setFromRotationMatrix(Ui),s&&(Ui.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ui),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(bt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ou),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null):bt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jp),Uc.child=e,this.dispatchEvent(Uc),Uc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ui.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ui.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ui),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ou),Fs.child=e,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,e,Kp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,Qp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),kc=e}};fn.DEFAULT_UP=new V(0,1,0);var Ge=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},e0={type:"move"},tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),f=this._getHandJoint(l,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&u>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ge;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Qd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},ms={h:0,s:0,l:0};function zc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=zp(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=zc(a,r,e+1/3),this.g=zc(a,r,e),this.b=zc(a,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=ln){function n(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let n=Qd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return Ut.workingToColorSpace(Rn.copy(this),e),Math.round(Ft(Rn.r*255,0,255))*65536+Math.round(Ft(Rn.g*255,0,255))*256+Math.round(Ft(Rn.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Rn.copy(this),t);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Rn.copy(this),t),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=ln){Ut.workingToColorSpace(Rn.copy(this),e);let t=Rn.r,n=Rn.g,s=Rn.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(ms),oi.s===0&&(oi.h=ms.h),ms.s===0&&(ms.h=oi.h);let n=Dc(oi.h,ms.h,t),s=Dc(oi.s,ms.s,t),r=Dc(oi.l,ms.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Je;Je.NAMES=Qd;var jr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var nr=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},li=new V,Gi=new V,Vc=new V,ki=new V,Os=new V,Us=new V,Uu=new V,Wc=new V,Xc=new V,Yc=new V,qc=new Qt,Zc=new Qt,$c=new Qt,ea=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),li.subVectors(e,t),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){li.subVectors(s,t),Gi.subVectors(n,t),Vc.subVectors(e,t);let a=li.dot(li),o=li.dot(Gi),c=li.dot(Vc),l=Gi.dot(Gi),h=Gi.dot(Vc),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(l*c-o*h)*u,m=(a*h-o*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(a,ki.y),c.addScaledVector(o,ki.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return qc.setScalar(0),Zc.setScalar(0),$c.setScalar(0),qc.fromBufferAttribute(e,t),Zc.fromBufferAttribute(e,n),$c.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(qc,r.x),a.addScaledVector(Zc,r.y),a.addScaledVector($c,r.z),a}static isFrontFacing(e,t,n,s){return li.subVectors(n,t),Gi.subVectors(e,t),li.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return li.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),li.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Us.subVectors(r,n),Wc.subVectors(e,n);let c=Os.dot(Wc),l=Us.dot(Wc);if(c<=0&&l<=0)return t.copy(n);Xc.subVectors(e,s);let h=Os.dot(Xc),d=Us.dot(Xc);if(h>=0&&d<=h)return t.copy(s);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Os,a);Yc.subVectors(e,r);let p=Os.dot(Yc),m=Us.dot(Yc);if(m>=0&&p<=m)return t.copy(r);let x=p*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(n).addScaledVector(Us,o);let g=h*m-p*d;if(g<=0&&d-h>=0&&p-m>=0)return Uu.subVectors(r,s),o=(d-h)/(d-h+(p-m)),t.copy(s).addScaledVector(Uu,o);let f=1/(g+x+u);return a=x*f,o=u*f,t.copy(n).addScaledVector(Os,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wi=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ja.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(e.matrixWorld),this.union(ja)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ur),eo.subVectors(this.max,Ur),Gs.subVectors(e.a,Ur),ks.subVectors(e.b,Ur),zs.subVectors(e.c,Ur),!Jc(t0,Gs,ks,zs,eo)))return!1;ts.subVectors(ks,Gs),ns.subVectors(zs,ks),gs.subVectors(Gs,zs);let t=[0,-ts.z,ts.y,0,-ns.z,ns.y,0,-gs.z,gs.y,ts.z,0,-ts.x,ns.z,0,-ns.x,gs.z,0,-gs.x,-ts.y,ts.x,0,-ns.y,ns.x,0,-gs.y,gs.x,0];return Jc(t,Gs,ks,zs,eo)?(to.crossVectors(ts,ns),t=[to.x,to.y,to.z],Jc(t,Gs,ks,zs,eo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new V,new V,new V,new V,new V,new V,new V,new V],ci=new V,ja=new wi,Gs=new V,ks=new V,zs=new V,ts=new V,ns=new V,gs=new V,Ur=new V,eo=new V,to=new V,xs=new V,t0=[1,0,0,0,1,0,0,0,1];function Jc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){xs.fromArray(i,r);let o=s.x*Math.abs(xs.x)+s.y*Math.abs(xs.y)+s.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),h=n.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var En=new V,no=new Fe,n0=0,xn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:n0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=qd,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=e!==void 0?Wh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXY(t,no.x,no.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Wp(e,this.array)}};var ir=class extends xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sr=class extends xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Tt=class extends xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},i0=new wi,Gr=new V,Kc=new V,Ri=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):i0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Gr.subVectors(e,this.center);let t=Gr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Gr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Gr.copy(e.center).add(Kc)),this.expandByPoint(Gr.copy(e.center).sub(Kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},s0=0,Kn=new kt,Qc=new fn,Vs=new V,Vn=new wi,kr=new wi,vi=new V,io=new V,so=new V,jt=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:s0++}),this.uuid=Mr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Up(e)?sr:ir)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return Qc.lookAt(e),Qc.updateMatrix(),this.applyMatrix4(Qc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Tt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(io.addVectors(this.boundingBox.min,Vn.min),so.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(io),this.boundingBox.expandByPoint(so)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&bt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){bt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(io.addVectors(Vn.min,kr.min),so.addVectors(Vn.max,kr.max),Vn.expandByPoint(io),Vn.expandByPoint(so)):(Vn.expandByPoint(kr.min),Vn.expandByPoint(kr.max))}Vn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)vi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(vi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)vi.fromBufferAttribute(o,l),c&&(Vs.fromBufferAttribute(e,l),vi.add(Vs)),s=Math.max(s,n.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&bt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){bt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new V,c[H]=new V;let h=new V,d=new V,u=new V,p=new Fe,m=new Fe,x=new Fe,g=new V,f=new V;function E(H,S,U){l[H]=l[S]=l[U]=1,h.fromBufferAttribute(n,H),d.fromBufferAttribute(n,S),u.fromBufferAttribute(n,U),p.fromBufferAttribute(r,H),m.fromBufferAttribute(r,S),x.fromBufferAttribute(r,U),d.sub(h),u.sub(h),m.sub(p),x.sub(p);let F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),f.copy(u).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(F),o[H].add(g),o[S].add(g),o[U].add(g),c[H].add(f),c[S].add(f),c[U].add(f))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let H=0,S=_.length;H<S;++H){let U=_[H],F=U.start,G=U.count;for(let Z=F,P=Math.min(e.count,F+G);Z<P;Z+=3)E(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}let M=new V,T=new V,b=new V,y=new V;function v(H){b.fromBufferAttribute(s,H),y.copy(b);let S=o[H];M.copy(S),M.sub(b.multiplyScalar(b.dot(S))).normalize(),M.lengthSq()===0&&(Math.abs(y.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(y,M).normalize()),T.crossVectors(y,S);let F=T.dot(c[H])<0?-1:1;a.setXYZW(H,M.x,M.y,M.z,F)}for(let H=0,S=n.count;H<S;++H)l[H]&&v(H);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new xn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,o=new V,c=new V,l=new V,h=new V,d=new V;if(e)for(let u=0,p=e.count;u<p;u+=3){let m=e.getX(u+0),x=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)vi.fromBufferAttribute(e,t),vi.normalize(),e.setXYZ(t,vi.x,vi.y,vi.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),p=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?p=c[x]*o.data.stride+o.offset:p=c[x]*h;for(let f=0;f<h;f++)u[m++]=l[p++]}return new xn(u,h,d)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],p=e(u,n);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let p=l[d];h.push(p.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],d=r[l];for(let u=0,p=d.length;u<p;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new V,r0=new V,a0=new St,hi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jc.subVectors(n,t).cross(r0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||a0.getNormalMatrix(e),s=this.coplanarPoint(jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},o0=0,Ai=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=Mr(),this.name="",this.type="Material",this.blending=yr,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bh,this.blendDst=_h,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Io,this.stencilZFail=Io,this.stencilZPass=Io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new hi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Fe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Fe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Vi=new V,eh=new V,ro=new V,ao=new V,rr=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Vi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,t),Vi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){eh.copy(e).add(t).multiplyScalar(.5),ro.copy(t).sub(e).normalize(),ao.copy(this.origin).sub(eh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ro),o=ao.dot(this.direction),c=-ao.dot(ro),l=ao.lengthSq(),h=Math.abs(1-a*a),d,u,p,m;if(h>0)if(d=a*c-o,u=a*o-c,m=r*h,d>=0)if(u>=-m)if(u<=m){let x=1/h;d*=x,u*=x,p=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;else u<=-m?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l):u<=m?(d=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(eh).addScaledVector(ro,u),p}intersectSphere(e,t){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,p=e.z-a.z,m=t.x-a.x,x=t.y-a.y,g=t.z-a.z,f=n.x-a.x,E=n.y-a.y,_=n.z-a.z,M=Math.abs(c),T=Math.abs(l),b=Math.abs(h),y,v,H,S,U,F,G,Z,P,O,W,k;if(M>=T&&M>=b?(H=c,F=d,P=m,k=f,c>=0?(y=l,v=h,S=u,U=p,G=x,Z=g,O=E,W=_):(y=h,v=l,S=p,U=u,G=g,Z=x,O=_,W=E)):T>=b?(H=l,F=u,P=x,k=E,l>=0?(y=h,v=c,S=p,U=d,G=g,Z=m,O=_,W=f):(y=c,v=h,S=d,U=p,G=m,Z=g,O=f,W=_)):(H=h,F=p,P=g,k=_,h>=0?(y=c,v=l,S=d,U=u,G=m,Z=x,O=f,W=E):(y=l,v=c,S=u,U=d,G=x,Z=m,O=E,W=f)),H===0)return null;let Y=y/H,Q=v/H,de=1/H,_e=S-Y*F,Ne=U-Q*F,re=G-Y*P,ce=Z-Q*P,Ce=O-Y*k,Pe=W-Q*k,we=Ce*ce-Pe*re,ke=_e*Pe-Ne*Ce,ut=re*Ne-ce*_e;if(s){if(we<0||ke<0||ut<0)return null}else if((we<0||ke<0||ut<0)&&(we>0||ke>0||ut>0))return null;let tt=we+ke+ut;if(tt===0)return null;let pt=de*(we*F+ke*P+ut*k);return(tt>0?pt<0:pt>0)?null:this.at(pt/tt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class extends Ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=Th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Gu=new kt,ys=new rr,oo=new Ri,ku=new V,lo=new V,co=new V,ho=new V,zu=new V,Vu=new V,Wu=new V,uo=new Fe,fo=new Fe,po=new Fe,th=new Qt,mo=new Qt,Xu=new V,go=new V,A=class extends fn{constructor(e=new jt,t=new ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){mo.setScalar(0);for(let l=0,h=a.length;l<h;l++){let d=c[l];d!==0&&(th.fromBufferAttribute(a[l],t),o?mo.addScaledVector(th,d):mo.addScaledVector(th.sub(n),d))}n.add(mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(r),ys.copy(e.ray).recast(e.near),!(oo.containsPoint(ys.origin)===!1&&(ys.intersectSphere(oo,ku)===null||ys.origin.distanceToSquared(ku)>(e.far-e.near)**2))&&(Gu.copy(r).invert(),ys.copy(e.ray).applyMatrix4(Gu),!(n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=a[g.materialIndex],E=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,T=_;M<T;M+=3){let b=o.getX(M),y=o.getX(M+1),v=o.getX(M+2);s=xo(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let E=o.getX(g),_=o.getX(g+1),M=o.getX(g+2);s=xo(this,a,e,n,l,h,d,E,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=u.length;m<x;m++){let g=u[m],f=a[g.materialIndex],E=Math.max(g.start,p.start),_=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let M=E,T=_;M<T;M+=3){let b=M,y=M+1,v=M+2;s=xo(this,f,e,n,l,h,d,b,y,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),x=Math.min(c.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){let E=g,_=g+1,M=g+2;s=xo(this,a,e,n,l,h,d,E,_,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function l0(i,e,t,n,s,r,a,o){let c;if(e.side===Hn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===cs,o),c===null)return null;go.copy(o),go.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(go);return l<t.near||l>t.far?null:{distance:l,point:go.clone(),object:i}}function xo(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,lo),i.getVertexAttribute("position",c,co),i.getVertexAttribute("position",l,ho);let h=l0(i,e,t,n,lo,co,ho,Xu);if(h){let d=new V;ea.getBarycoord(Xu,lo,co,ho,d),s&&(i.getVertexAttribute("uv",o,uo),i.getVertexAttribute("uv",c,fo),i.getVertexAttribute("uv",l,po),h.uv=new Fe().addScaledVector(uo,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),r&&(i.getVertexAttribute("uv1",o,uo),i.getVertexAttribute("uv1",c,fo),i.getVertexAttribute("uv1",l,po),h.uv1=new Fe().addScaledVector(uo,d.x).addScaledVector(fo,d.y).addScaledVector(po,d.z)),a&&(i.getVertexAttribute("normal",o,zu),i.getVertexAttribute("normal",c,Vu),i.getVertexAttribute("normal",l,Wu),h.normal=new V().addScaledVector(zu,d.x).addScaledVector(Vu,d.y).addScaledVector(Wu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new V,materialIndex:0};ea.getNormal(lo,co,ho,u.normal),h.face=u,h.barycoord=d}return h}var ta=class extends Cn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=hn,h=hn,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ar=class extends xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new kt,Yu=new kt,yo=[],qu=new wi,c0=new kt,zr=new A,Vr=new Ri,or=class extends A{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ar(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,c0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),qu.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(qu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ri),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),Vr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(zr.geometry=this.geometry,zr.material=this.material,zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),e.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),Yu.multiplyMatrices(n,Ws),zr.matrixWorld=Yu,zr.raycast(e,yo);for(let a=0,o=yo.length;a<o;a++){let c=yo[a];c.instanceId=r,c.object=this,t.push(c)}yo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ar(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ta(new Float32Array(s*this.count),s,this.count,El,Ln));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Es=new Ri,h0=new Fe(.5,.5),Eo=new V,ss=class{constructor(e=new hi,t=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],p=r[7],m=r[8],x=r[9],g=r[10],f=r[11],E=r[12],_=r[13],M=r[14],T=r[15];if(s[0].setComponents(l-a,p-h,f-m,T-E).normalize(),s[1].setComponents(l+a,p+h,f+m,T+E).normalize(),s[2].setComponents(l+o,p+d,f+x,T+_).normalize(),s[3].setComponents(l-o,p-d,f-x,T-_).normalize(),n)s[4].setComponents(c,u,g,M).normalize(),s[5].setComponents(l-c,p-u,f-g,T-M).normalize();else if(s[4].setComponents(l-c,p-u,f-g,T-M).normalize(),t===Qn)s[5].setComponents(l+c,p+u,f+g,T+M).normalize();else if(t===Ks)s[5].setComponents(c,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(e){Es.center.set(0,0,0);let t=h0.distanceTo(e.center);return Es.radius=.7071067811865476+t,Es.applyMatrix4(e.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Eo.x=s.normal.x>0?e.max.x:e.min.x,Eo.y=s.normal.y>0?e.max.y:e.min.y,Eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new kt,Yo=class i{constructor(){this.coordinateSystem=Qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ss),n[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ss),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var rs=class extends Ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qo=new V,Zo=new V,$u=new kt,Wr=new rr,Mo=new Ri,nh=new V,Ju=new V,lr=class extends fn{constructor(e=new jt,t=new rs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qo.fromBufferAttribute(t,s-1),Zo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qo.distanceTo(Zo);e.setAttribute("lineDistance",new Tt(n,1))}else vt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(s),Mo.radius+=r,e.ray.intersectsSphere(Mo)===!1)return;$u.copy(s).invert(),Wr.copy(e.ray).applyMatrix4($u);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let f=h.getX(x),E=h.getX(x+1),_=vo(this,e,Wr,c,f,E,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(p),f=vo(this,e,Wr,c,x,g,m-1);f&&t.push(f)}}else{let p=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let x=p,g=m-1;x<g;x+=l){let f=vo(this,e,Wr,c,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){let x=vo(this,e,Wr,c,m-1,p,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vo(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(qo.fromBufferAttribute(o,s),Zo.fromBufferAttribute(o,r),t.distanceSqToSegment(qo,Zo,nh,Ju)>n)return;nh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(nh);if(!(l<e.near||l>e.far))return{distance:l,point:Ju.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Ku=new V,Qu=new V,cr=class extends lr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ku.fromBufferAttribute(t,s),Qu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ku.distanceTo(Qu);e.setAttribute("lineDistance",new Tt(n,1))}else vt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $o=class extends Ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ju=new kt,uh=new rr,bo=new Ri,_o=new V,na=class extends fn{constructor(e=new jt,t=new $o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bo.copy(n.boundingSphere),bo.applyMatrix4(s),bo.radius+=r,e.ray.intersectsSphere(bo)===!1)return;ju.copy(s).invert(),uh.copy(e.ray).applyMatrix4(ju);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=u,x=p;m<x;m++){let g=l.getX(m);_o.fromBufferAttribute(d,g),ed(_o,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=u,x=p;m<x;m++)_o.fromBufferAttribute(d,m),ed(_o,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ed(i,e,t,n,s,r,a){let o=uh.distanceSqToPoint(i);if(o<t){let c=new V;uh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var ia=class extends Cn{constructor(e=[],t=qi,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ui=class extends Cn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends Cn{constructor(e,t,n=mi,s,r,a,o=hn,c=hn,l,h=Ti,d=1){if(h!==Ti&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends Xi{constructor(e,t=mi,n=qi,s,r,a=hn,o=hn,c,l=Ti){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Be=class i extends jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,p=0;m("z","y","x",-1,-1,n,t,e,a,r,0),m("z","y","x",1,-1,n,t,-e,a,r,1),m("x","z","y",1,1,e,n,t,s,a,2),m("x","z","y",1,-1,e,n,-t,s,a,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2));function m(x,g,f,E,_,M,T,b,y,v,H){let S=M/y,U=T/v,F=M/2,G=T/2,Z=b/2,P=y+1,O=v+1,W=0,k=0,Y=new V;for(let Q=0;Q<O;Q++){let de=Q*U-G;for(let _e=0;_e<P;_e++){let Ne=_e*S-F;Y[x]=Ne*E,Y[g]=de*_,Y[f]=Z,l.push(Y.x,Y.y,Y.z),Y[x]=0,Y[g]=0,Y[f]=b>0?1:-1,h.push(Y.x,Y.y,Y.z),d.push(_e/y),d.push(1-Q/v),W+=1}}for(let Q=0;Q<v;Q++)for(let de=0;de<y;de++){let _e=u+de+P*Q,Ne=u+de+P*(Q+1),re=u+(de+1)+P*(Q+1),ce=u+(de+1)+P*Q;c.push(_e,Ne,ce),c.push(Ne,re,ce),k+=6}o.addGroup(p,k,H),p+=k,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},un=class i extends jt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],c=[],l=[],h=t/2,d=Math.PI/2*e,u=t,p=2*d+u,m=n*2+r,x=s+1,g=new V,f=new V;for(let E=0;E<=m;E++){let _=0,M=0,T=0,b=0;if(E<=n){let H=E/n,S=H*Math.PI/2;M=-h-e*Math.cos(S),T=e*Math.sin(S),b=-e*Math.cos(S),_=H*d}else if(E<=n+r){let H=(E-n)/r;M=-h+H*t,T=e,b=0,_=d+H*u}else{let H=(E-n-r)/n,S=H*Math.PI/2;M=h+e*Math.sin(S),T=e*Math.cos(S),b=e*Math.sin(S),_=d+u+H*d}let y=Math.max(0,Math.min(1,_/p)),v=0;E===0?v=-.5/s:E===m&&(v=.5/s);for(let H=0;H<=s;H++){let S=H/s,U=S*Math.PI*2,F=Math.sin(U),G=Math.cos(U);f.x=-T*G,f.y=M,f.z=T*F,o.push(f.x,f.y,f.z),g.set(-T*G,b,T*F),g.normalize(),c.push(g.x,g.y,g.z),l.push(S+v,y)}if(E>0){let H=(E-1)*x;for(let S=0;S<s;S++){let U=H+S,F=H+S+1,G=E*x+S,Z=E*x+S+1;a.push(U,F,G),a.push(F,Z,G)}}}this.setIndex(a),this.setAttribute("position",new Tt(o,3)),this.setAttribute("normal",new Tt(c,3)),this.setAttribute("uv",new Tt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Tn=class i extends jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new V,h=new Fe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=t;d++,u+=3){let p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("normal",new Tt(o,3)),this.setAttribute("uv",new Tt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pe=class i extends jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],p=[],m=0,x=[],g=n/2,f=0;E(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(p,2));function E(){let M=new V,T=new V,b=0,y=(t-e)/n;for(let v=0;v<=r;v++){let H=[],S=v/r,U=S*(t-e)+e;for(let F=0;F<=s;F++){let G=F/s,Z=G*c+o,P=Math.sin(Z),O=Math.cos(Z);T.x=U*P,T.y=-S*n+g,T.z=U*O,d.push(T.x,T.y,T.z),M.set(P,y,O).normalize(),u.push(M.x,M.y,M.z),p.push(G,1-S),H.push(m++)}x.push(H)}for(let v=0;v<s;v++)for(let H=0;H<r;H++){let S=x[H][v],U=x[H+1][v],F=x[H+1][v+1],G=x[H][v+1];(e>0||H!==0)&&(h.push(S,U,G),b+=3),(t>0||H!==r-1)&&(h.push(U,F,G),b+=3)}l.addGroup(f,b,0),f+=b}function _(M){let T=m,b=new Fe,y=new V,v=0,H=M===!0?e:t,S=M===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,g*S,0),u.push(0,S,0),p.push(.5,.5),m++;let U=m;for(let F=0;F<=s;F++){let Z=F/s*c+o,P=Math.cos(Z),O=Math.sin(Z);y.x=H*O,y.y=g*S,y.z=H*P,d.push(y.x,y.y,y.z),u.push(0,S,0),b.x=P*.5+.5,b.y=O*.5*S+.5,p.push(b.x,b.y),m++}for(let F=0;F<s;F++){let G=T+F,Z=U+F;M===!0?h.push(Z,Z+1,G):h.push(Z+1,Z,G),v+=3}l.addGroup(f,v,M===!0?1:2),f+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_t=class i extends pe{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hr=class i extends jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Tt(r,3)),this.setAttribute("normal",new Tt(r.slice(),3)),this.setAttribute("uv",new Tt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let _=new V,M=new V,T=new V;for(let b=0;b<t.length;b+=3)p(t[b+0],_),p(t[b+1],M),p(t[b+2],T),c(_,M,T,E)}function c(E,_,M,T){let b=T+1,y=[];for(let v=0;v<=b;v++){y[v]=[];let H=E.clone().lerp(M,v/b),S=_.clone().lerp(M,v/b),U=b-v;for(let F=0;F<=U;F++)F===0&&v===b?y[v][F]=H:y[v][F]=H.clone().lerp(S,F/U)}for(let v=0;v<b;v++)for(let H=0;H<2*(b-v)-1;H++){let S=Math.floor(H/2);H%2===0?(u(y[v][S+1]),u(y[v+1][S]),u(y[v][S])):(u(y[v][S+1]),u(y[v+1][S+1]),u(y[v+1][S]))}}function l(E){let _=new V;for(let M=0;M<r.length;M+=3)_.x=r[M+0],_.y=r[M+1],_.z=r[M+2],_.normalize().multiplyScalar(E),r[M+0]=_.x,r[M+1]=_.y,r[M+2]=_.z}function h(){let E=new V;for(let _=0;_<r.length;_+=3){E.x=r[_+0],E.y=r[_+1],E.z=r[_+2];let M=g(E)/2/Math.PI+.5,T=f(E)/Math.PI+.5;a.push(M,1-T)}m(),d()}function d(){for(let E=0;E<a.length;E+=6){let _=a[E+0],M=a[E+2],T=a[E+4],b=Math.max(_,M,T),y=Math.min(_,M,T);b>.9&&y<.1&&(_<.2&&(a[E+0]+=1),M<.2&&(a[E+2]+=1),T<.2&&(a[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,_){let M=E*3;_.x=e[M+0],_.y=e[M+1],_.z=e[M+2]}function m(){let E=new V,_=new V,M=new V,T=new V,b=new Fe,y=new Fe,v=new Fe;for(let H=0,S=0;H<r.length;H+=9,S+=6){E.set(r[H+0],r[H+1],r[H+2]),_.set(r[H+3],r[H+4],r[H+5]),M.set(r[H+6],r[H+7],r[H+8]),b.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),v.set(a[S+4],a[S+5]),T.copy(E).add(_).add(M).divideScalar(3);let U=g(T);x(b,S+0,E,U),x(y,S+2,_,U),x(v,S+4,M,U)}}function x(E,_,M,T){T<0&&E.x===1&&(a[_]=E.x-1),M.x===0&&M.z===0&&(a[_]=T/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Zn=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,p=(a-h)/u;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Fe:new V);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,s=[],r=[],a=[],o=new V,c=new kt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new V)}r[0]=new V,a[0]=new V;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(Ft(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ft(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ur=class extends $n{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Fe){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*h-p*d+this.aX,l=u*d+p*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends ur{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Xh(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,p=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,p*=h,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var td=new V,nd=new V,ih=new Xh,sh=new Xh,rh=new Xh,Ci=class extends $n{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new V){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(nd.subVectors(s[0],s[1]).add(s[0]),l=nd);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(td.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=td),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),x=Math.pow(d.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),ih.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,m,x,g),sh.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,m,x,g),rh.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(ih.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),sh.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),rh.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(ih.calc(c),sh.calc(c),rh.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new V().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function id(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,c=i*o;return(2*t-2*n+r+a)*c+(-3*t+3*n-2*r-a)*o+r*i+t}function u0(i,e){let t=1-i;return t*t*e}function d0(i,e){return 2*(1-i)*i*e}function f0(i,e){return i*i*e}function Yr(i,e,t,n){return u0(i,e)+d0(i,t)+f0(i,n)}function p0(i,e){let t=1-i;return t*t*t*e}function m0(i,e){let t=1-i;return 3*t*t*i*e}function g0(i,e){return 3*(1-i)*i*i*e}function x0(i,e){return i*i*i*e}function qr(i,e,t,n,s){return p0(i,e)+m0(i,t)+g0(i,n)+x0(i,s)}var aa=class extends $n{constructor(e=new Fe,t=new Fe,n=new Fe,s=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,s.x,r.x,a.x,o.x),qr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ko=class extends $n{constructor(e=new V,t=new V,n=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(e,s.x,r.x,a.x,o.x),qr(e,s.y,r.y,a.y,o.y),qr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oa=class extends $n{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends $n{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends $n{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yi=class extends $n{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(e,s.x,r.x,a.x),Yr(e,s.y,r.y,a.y),Yr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(id(o,c.x,l.x,h.x,d.x),id(o,c.y,l.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Fe().fromArray(s))}return this}},jo=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:Ci,CubicBezierCurve:aa,CubicBezierCurve3:Ko,EllipseCurve:ur,LineCurve:oa,LineCurve3:Qo,QuadraticBezierCurve:la,QuadraticBezierCurve3:Yi,SplineCurve:ca}),el=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new jo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new jo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ha=class extends el{constructor(e){super(),this.type="Path",this.currentPoint=new Fe,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new oa(this.currentPoint.clone(),new Fe(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new aa(this.currentPoint.clone(),new Fe(e,t),new Fe(n,s),new Fe(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,a,o,c),this}absellipse(e,t,n,s,r,a,o,c){let l=new ur(e,t,n,s,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},di=class extends ha{constructor(e){super(e),this.uuid=Mr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ha().fromJSON(s))}return this}};function y0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=jd(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=_0(i,e,r,t)),i.length>80*t){o=i[0],c=i[1];let h=o,d=c;for(let u=t;u<s;u+=t){let p=i[u],m=i[u+1];p<o&&(o=p),m<c&&(c=m),p>h&&(h=p),m>d&&(d=m)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return ua(r,a,t,o,c,l,0),a}function jd(i,e,t,n,s){let r;if(s===D0(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=sd(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=sd(a/n|0,i[a],i[a+1],r);return r&&dr(r,r.next)&&(fa(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(dr(t,t.next)||cn(t.prev,t,t.next)===0)){if(fa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&A0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?M0(i,n,s,r):E0(i)){e.push(c.i,i.i,l.i),fa(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=v0(vs(i),e),ua(i,e,t,n,s,r,2)):a===2&&b0(i,e,t,n,s,r):ua(vs(i),e,t,n,s,r,1);break}}}function E0(i){let e=i.prev,t=i,n=i.next;if(cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,c=t.y,l=n.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),p=Math.max(o,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=d&&m.y<=p&&Xr(s,o,r,c,a,l,m.x,m.y)&&cn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function M0(i,e,t,n){let s=i.prev,r=i,a=i.next;if(cn(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,p=Math.min(o,c,l),m=Math.min(h,d,u),x=Math.max(o,c,l),g=Math.max(h,d,u),f=dh(p,m,e,t,n),E=dh(x,g,e,t,n),_=i.prevZ,M=i.nextZ;for(;_&&_.z>=f&&M&&M.z<=E;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Xr(o,h,c,d,l,u,_.x,_.y)&&cn(_.prev,_,_.next)>=0||(_=_.prevZ,M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Xr(o,h,c,d,l,u,M.x,M.y)&&cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Xr(o,h,c,d,l,u,_.x,_.y)&&cn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;M&&M.z<=E;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&Xr(o,h,c,d,l,u,M.x,M.y)&&cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function v0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!dr(n,s)&&tf(n,t,t.next,s)&&da(n,s)&&da(s,n)&&(e.push(n.i,t.i,s.i),fa(t),fa(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function b0(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&I0(a,o)){let c=nf(a,o);a=vs(a,a.next),c=vs(c,c.next),ua(a,e,t,n,s,r,0),ua(c,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function _0(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,c=r<a-1?e[r+1]*n:i.length,l=jd(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(P0(l))}s.sort(T0);for(let r=0;r<s.length;r++)t=S0(s[r],t);return t}function T0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function S0(i,e){let t=w0(i,e);if(!t)return e;let n=nf(t,i);return vs(n,n.next),vs(t,t.next)}function w0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(dr(i,t))return t;do{if(dr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=c&&n!==t.x&&ef(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let d=Math.abs(s-t.y)/(n-t.x);da(t,i)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&R0(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function R0(i,e){return cn(i.prev,i,e.prev)<0&&cn(e.next,i,i.next)<0}function A0(i,e,t,n){let s=i;do s.z===0&&(s.z=dh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,C0(s)}function C0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function dh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function P0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ef(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Xr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&ef(i,e,t,n,s,r,a,o)}function I0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!H0(i,e)&&(da(i,e)&&da(e,i)&&L0(i,e)&&(cn(i.prev,i,e.prev)||cn(i,e.prev,e))||dr(i,e)&&cn(i.prev,i,i.next)>0&&cn(e.prev,e,e.next)>0)}function cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function dr(i,e){return i.x===e.x&&i.y===e.y}function tf(i,e,t,n){let s=So(cn(i,e,t)),r=So(cn(i,e,n)),a=So(cn(t,n,i)),o=So(cn(t,n,e));return!!(s!==r&&a!==o||s===0&&To(i,t,e)||r===0&&To(i,n,e)||a===0&&To(t,i,n)||o===0&&To(t,e,n))}function To(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function So(i){return i>0?1:i<0?-1:0}function H0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&tf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function da(i,e){return cn(i.prev,i,i.next)<0?cn(i,e,i.next)>=0&&cn(i,i.prev,e)>=0:cn(i,e,i.prev)<0||cn(i,i.next,e)<0}function L0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function nf(i,e){let t=fh(i.i,i.x,i.y),n=fh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function sd(i,e,t,n){let s=fh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D0(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ph=class{static triangulate(e,t,n=2){return y0(e,t,n)}},Ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];rd(e),ad(n,e);let a=e.length;t.forEach(rd);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,ad(n,t[c]);let o=ph.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function rd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function ad(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var fi=class i extends jt{constructor(e=new di([new Fe(.5,.5),new Fe(-.5,.5),new Fe(-.5,-.5),new Fe(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Tt(s,3)),this.setAttribute("uv",new Tt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:N0,_,M=!1,T,b,y,v;if(f){_=f.getSpacedPoints(h),M=!0,u=!1;let q=f.isCatmullRomCurve3?f.closed:!1;T=f.computeFrenetFrames(h,q),b=new V,y=new V,v=new V}u||(g=0,p=0,m=0,x=0);let H=o.extractPoints(l),S=H.shape,U=H.holes;!Ms.isClockWise(S)&&(S=S.reverse());for(let q=0,$=U.length;q<$;q++){let le=U[q];Ms.isClockWise(le)&&(U[q]=le.reverse())}function G(q){let le=10000000000000001e-36,ue=q[0];for(let te=1;te<=q.length;te++){let me=te%q.length,Te=q[me],Ze=Te.x-ue.x,at=Te.y-ue.y,xt=Ze*Ze+at*at,I=Math.max(Math.abs(Te.x),Math.abs(Te.y),Math.abs(ue.x),Math.abs(ue.y)),fe=le*I*I;if(xt<=fe){q.splice(me,1),te--;continue}ue=Te}}G(S),U.forEach(G);let Z=U.length,P=S;for(let q=0;q<Z;q++){let $=U[q];S=S.concat($)}function O(q,$,le){return $||bt("ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector($,le)}let W=S.length;function k(q,$,le){let ue,te,me,Te=q.x-$.x,Ze=q.y-$.y,at=le.x-q.x,xt=le.y-q.y,I=Te*Te+Ze*Ze,fe=Te*xt-Ze*at;if(Math.abs(fe)>Number.EPSILON){let Re=Math.sqrt(I),ve=Math.sqrt(at*at+xt*xt),xe=$.x-Ze/Re,Rt=$.y+Te/Re,ot=le.x-xt/ve,yt=le.y+at/ve,D=((ot-xe)*xt-(yt-Rt)*at)/(Te*xt-Ze*at);ue=xe+Te*D-q.x,te=Rt+Ze*D-q.y;let R=ue*ue+te*te;if(R<=2)return new Fe(ue,te);me=Math.sqrt(R/2)}else{let Re=!1;Te>Number.EPSILON?at>Number.EPSILON&&(Re=!0):Te<-Number.EPSILON?at<-Number.EPSILON&&(Re=!0):Math.sign(Ze)===Math.sign(xt)&&(Re=!0),Re?(ue=-Ze,te=Te,me=Math.sqrt(I)):(ue=Te,te=Ze,me=Math.sqrt(I/2))}return new Fe(ue/me,te/me)}let Y=[];for(let q=0,$=P.length,le=$-1,ue=q+1;q<$;q++,le++,ue++)le===$&&(le=0),ue===$&&(ue=0),Y[q]=k(P[q],P[le],P[ue]);let Q=[],de,_e=Y.concat();for(let q=0,$=Z;q<$;q++){let le=U[q];de=[];for(let ue=0,te=le.length,me=te-1,Te=ue+1;ue<te;ue++,me++,Te++)me===te&&(me=0),Te===te&&(Te=0),de[ue]=k(le[ue],le[me],le[Te]);Q.push(de),_e=_e.concat(de)}let Ne;if(g===0)Ne=Ms.triangulateShape(P,U);else{let q=[],$=[];for(let le=0;le<g;le++){let ue=le/g,te=p*Math.cos(ue*Math.PI/2),me=m*Math.sin(ue*Math.PI/2)+x;for(let Te=0,Ze=P.length;Te<Ze;Te++){let at=O(P[Te],Y[Te],me);ke(at.x,at.y,-te),ue===0&&q.push(at)}for(let Te=0,Ze=Z;Te<Ze;Te++){let at=U[Te];de=Q[Te];let xt=[];for(let I=0,fe=at.length;I<fe;I++){let Re=O(at[I],de[I],me);ke(Re.x,Re.y,-te),ue===0&&xt.push(Re)}ue===0&&$.push(xt)}}Ne=Ms.triangulateShape(q,$)}let re=Ne.length,ce=m+x;for(let q=0;q<W;q++){let $=u?O(S[q],_e[q],ce):S[q];M?(y.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),v.copy(_[0]).add(y).add(b),ke(v.x,v.y,v.z)):ke($.x,$.y,0)}for(let q=1;q<=h;q++)for(let $=0;$<W;$++){let le=u?O(S[$],_e[$],ce):S[$];M?(y.copy(T.normals[q]).multiplyScalar(le.x),b.copy(T.binormals[q]).multiplyScalar(le.y),v.copy(_[q]).add(y).add(b),ke(v.x,v.y,v.z)):ke(le.x,le.y,d/h*q)}for(let q=g-1;q>=0;q--){let $=q/g,le=p*Math.cos($*Math.PI/2),ue=m*Math.sin($*Math.PI/2)+x;for(let te=0,me=P.length;te<me;te++){let Te=O(P[te],Y[te],ue);ke(Te.x,Te.y,d+le)}for(let te=0,me=U.length;te<me;te++){let Te=U[te];de=Q[te];for(let Ze=0,at=Te.length;Ze<at;Ze++){let xt=O(Te[Ze],de[Ze],ue);M?ke(xt.x,xt.y+_[h-1].y,_[h-1].x+le):ke(xt.x,xt.y,d+le)}}}Ce(),Pe();function Ce(){let q=s.length/3;if(u){let $=0,le=W*$;for(let ue=0;ue<re;ue++){let te=Ne[ue];ut(te[2]+le,te[1]+le,te[0]+le)}$=h+g*2,le=W*$;for(let ue=0;ue<re;ue++){let te=Ne[ue];ut(te[0]+le,te[1]+le,te[2]+le)}}else{for(let $=0;$<re;$++){let le=Ne[$];ut(le[2],le[1],le[0])}for(let $=0;$<re;$++){let le=Ne[$];ut(le[0]+W*h,le[1]+W*h,le[2]+W*h)}}n.addGroup(q,s.length/3-q,0)}function Pe(){let q=s.length/3,$=0;we(P,$),$+=P.length;for(let le=0,ue=U.length;le<ue;le++){let te=U[le];we(te,$),$+=te.length}n.addGroup(q,s.length/3-q,1)}function we(q,$){let le=q.length;for(;--le>=0;){let ue=le,te=le-1;te<0&&(te=q.length-1);for(let me=0,Te=h+g*2;me<Te;me++){let Ze=W*me,at=W*(me+1),xt=$+ue+Ze,I=$+te+Ze,fe=$+te+at,Re=$+ue+at;tt(xt,I,fe,Re)}}}function ke(q,$,le){c.push(q),c.push($),c.push(le)}function ut(q,$,le){pt(q),pt($),pt(le);let ue=s.length/3,te=E.generateTopUV(n,s,ue-3,ue-2,ue-1);Oe(te[0]),Oe(te[1]),Oe(te[2])}function tt(q,$,le,ue){pt(q),pt($),pt(ue),pt($),pt(le),pt(ue);let te=s.length/3,me=E.generateSideWallUV(n,s,te-6,te-3,te-2,te-1);Oe(me[0]),Oe(me[1]),Oe(me[3]),Oe(me[1]),Oe(me[2]),Oe(me[3])}function pt(q){s.push(c[q*3+0]),s.push(c[q*3+1]),s.push(c[q*3+2])}function Oe(q){r.push(q.x),r.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return B0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new jo[s.type]().fromJSON(s)),new i(n,e.options)}},N0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Fe(r,a),new Fe(o,c),new Fe(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],d=e[n*3+2],u=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Fe(a,1-c),new Fe(l,1-d),new Fe(u,1-m),new Fe(x,1-f)]:[new Fe(o,1-c),new Fe(h,1-d),new Fe(p,1-m),new Fe(g,1-f)]}};function B0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bs=class i extends hr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},pa=class i extends jt{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ft(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,d=new V,u=new Fe,p=new V,m=new V,x=new V,g=0,f=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,f=e[E+1].y-e[E].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),c.push(p.x,p.y,p.z),x.copy(m)}for(let E=0;E<=t;E++){let _=n+E*h*s,M=Math.sin(_),T=Math.cos(_);for(let b=0;b<=e.length-1;b++){d.x=e[b].x*M,d.y=e[b].y,d.z=e[b].x*T,a.push(d.x,d.y,d.z),u.x=E/t,u.y=b/(e.length-1),o.push(u.x,u.y);let y=c[3*b+0]*M,v=c[3*b+1],H=c[3*b+0]*T;l.push(y,v,H)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let M=_+E*e.length,T=M,b=M+e.length,y=M+e.length+1,v=M+1;r.push(T,b,v),r.push(y,v,b)}this.setIndex(r),this.setAttribute("position",new Tt(a,3)),this.setAttribute("uv",new Tt(o,2)),this.setAttribute("normal",new Tt(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},fr=class i extends hr{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},zt=class i extends jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){let E=f*u-a;for(let _=0;_<l;_++){let M=_*d-r;m.push(M,-E,0),x.push(0,0,1),g.push(_/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<o;E++){let _=E+l*f,M=E+l*(f+1),T=E+1+l*(f+1),b=E+1+l*f;p.push(_,M,b),p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},pi=class i extends jt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],d=e,u=(t-e)/s,p=new V,m=new Fe;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){let f=r+g/n*a;p.x=d*Math.cos(f),p.y=d*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}d+=u}for(let x=0;x<s;x++){let g=x*(n+1);for(let f=0;f<n;f++){let E=f+g,_=E,M=E+n+1,T=E+n+2,b=E+1;o.push(_,M,b),o.push(M,T,b)}}this.setIndex(o),this.setAttribute("position",new Tt(c,3)),this.setAttribute("normal",new Tt(l,3)),this.setAttribute("uv",new Tt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Me=class i extends jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],d=new V,u=new V,p=[],m=[],x=[],g=[];for(let f=0;f<=n;f++){let E=[],_=f/n,M=a+_*o,T=e*Math.cos(M),b=Math.sqrt(e*e-T*T),y=0;f===0&&a===0?y=.5/t:f===n&&c===Math.PI&&(y=-.5/t);for(let v=0;v<=t;v++){let H=v/t,S=s+H*r;d.x=-b*Math.cos(S),d.y=T,d.z=b*Math.sin(S),m.push(d.x,d.y,d.z),u.copy(d).normalize(),x.push(u.x,u.y,u.z),g.push(H+y,1-_),E.push(l++)}h.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){let _=h[f][E+1],M=h[f][E],T=h[f+1][E],b=h[f+1][E+1];(f!==0||a>0)&&p.push(_,M,b),(f!==n-1||c<Math.PI)&&p.push(M,T,b)}this.setIndex(p),this.setAttribute("position",new Tt(m,3)),this.setAttribute("normal",new Tt(x,3)),this.setAttribute("uv",new Tt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Et=class i extends jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],d=[],u=new V,p=new V,m=new V;for(let x=0;x<=n;x++){let g=a+x/n*o;for(let f=0;f<=s;f++){let E=f/s*r;p.x=(e+t*Math.cos(g))*Math.cos(E),p.y=(e+t*Math.cos(g))*Math.sin(E),p.z=t*Math.sin(g),l.push(p.x,p.y,p.z),u.x=e*Math.cos(E),u.y=e*Math.sin(E),m.subVectors(p,u).normalize(),h.push(m.x,m.y,m.z),d.push(f/s),d.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let f=(s+1)*x+g-1,E=(s+1)*(x-1)+g-1,_=(s+1)*(x-1)+g,M=(s+1)*x+g;c.push(f,E,M),c.push(E,_,M)}this.setIndex(c),this.setAttribute("position",new Tt(l,3)),this.setAttribute("normal",new Tt(h,3)),this.setAttribute("uv",new Tt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var jn=class i extends jt{constructor(e=new Yi(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new V,c=new V,l=new Fe,h=new V,d=[],u=[],p=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Tt(d,3)),this.setAttribute("normal",new Tt(u,3)),this.setAttribute("uv",new Tt(p,2));function x(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),E(),f()}function g(_){h=e.getPointAt(_/t,h);let M=a.normals[_],T=a.binormals[_];for(let b=0;b<=s;b++){let y=b/s*Math.PI*2,v=Math.sin(y),H=-Math.cos(y);c.x=H*M.x+v*T.x,c.y=H*M.y+v*T.y,c.z=H*M.z+v*T.z,c.normalize(),u.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,d.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let M=1;M<=s;M++){let T=(s+1)*(_-1)+(M-1),b=(s+1)*_+(M-1),y=(s+1)*_+M,v=(s+1)*(_-1)+M;m.push(T,b,v),m.push(b,y,v)}}function E(){for(let _=0;_<=t;_++)for(let M=0;M<=s;M++)l.x=_/t,l.y=M/s,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new jo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(od(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(od(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Pn(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function od(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function F0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var sf={clone:Rs,merge:Pn},O0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends Ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=O0,this.fragmentShader=U0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=F0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Fe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new V().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},tl=class extends ei{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ne=class extends Ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jl,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var nl=class extends Ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ud,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},il=class extends Ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function wo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var as=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sl=class extends as{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lh,endingEnd:lh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ch:r=e,o=2*t-n;break;case hh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ch:a=e,c=2*n-t;break;case hh:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,f=-u*g+2*u*x-u*m,E=(1+u)*g+(-1.5-2*u)*x+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*x+.5*m,M=p*g-p*x;for(let T=0;T!==o;++T)r[T]=f*a[h+T]+E*a[l+T]+_*a[c+T]+M*a[d+T];return r}},rl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),d=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*d+a[c+u]*h;return r}},al=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends as{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==o;++g)r[g]=a[l+g]*x+a[c+g]*m;return r}let u=o*2,p=e-1;for(let m=0;m!==o;++m){let x=a[l+m],g=a[c+m],f=p*u+m*2,E=d[f],_=d[f+1],M=e*u+m*2,T=h[M],b=h[M+1],y=k0(n,t,E,T,s);r[m]=rf(y,x,_,b,g)}return r}};function rf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function G0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function k0(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=rf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=G0(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),wo(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Po:t=this.InterpolantFactoryMethodSmooth;break;case oh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return vt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Po;case this.InterpolantFactoryMethodBezier:return oh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;wo(this.settings)&&(ld(this.settings.inTangents,e),ld(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;wo(this.settings)&&(cd(this.settings.inTangents,e),cd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(bt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(bt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){bt("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){bt("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&kp(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){bt("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Po,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,u=d-n,p=d+n;for(let m=0;m!==n;++m){let x=t[d+m];if(x!==t[u+m]||x!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,u=a*n;for(let p=0;p!==n;++p)t[u+p]=t[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,wo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ld(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function cd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=ko;var os=class extends Jn{constructor(e,t,n){super(e,t,n)}};os.prototype.ValueTypeName="bool";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Zr;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ll.prototype.ValueTypeName="color";var cl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};cl.prototype.ValueTypeName="number";var hl=class extends as{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},ma=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new hl(this.times,this.values,this.getValueSize(),e)}};ma.prototype.ValueTypeName="quaternion";ma.prototype.InterpolantFactoryMethodSmooth=void 0;var ls=class extends Jn{constructor(e,t,n){super(e,t,n)}};ls.prototype.ValueTypeName="string";ls.prototype.ValueBufferType=Array;ls.prototype.DefaultInterpolation=Zr;ls.prototype.InterpolantFactoryMethodLinear=void 0;ls.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};ul.prototype.ValueTypeName="vector";var Ho={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(hd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!hd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function hd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var dl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},af=new dl,pr=class{constructor(e){this.manager=e!==void 0?e:af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=new WeakMap,fl=class extends pr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ho.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=Ys.get(a);d===void 0&&(d=[],Ys.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=Qs("img");function c(){h(),t&&t(this);let d=Ys.get(this)||[];for(let u=0;u<d.length;u++){let p=d[u];p.onLoad&&p.onLoad(this)}Ys.delete(this),r.manager.itemEnd(e)}function l(d){h(),s&&s(d),Ho.remove(`image:${e}`);let u=Ys.get(this)||[];for(let p=0;p<u.length;p++){let m=u[p];m.onError&&m.onError(d)}Ys.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ho.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var ga=class extends pr{constructor(e){super(e)}load(e,t,n,s){let r=new Cn,a=new fl(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},mr=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xa=class extends mr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ah=new kt,ud=new V,dd=new V,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ud.setFromMatrixPosition(e.matrixWorld),t.position.copy(ud),dd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ah,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Ks||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(ah)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ro=new V,Ao=new Nn,bi=new V,Ea=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ro,Ao,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Ao,bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ro,Ao,bi),bi.x===1&&bi.y===1&&bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ro,Ao,bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},is=new V,fd=new Fe,pd=new Fe,An=class extends Ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zo*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){is.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(is.x,is.y).multiplyScalar(-e/is.z),is.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(is.x,is.y).multiplyScalar(-e/is.z)}getViewSize(e,t){return this.getViewBounds(e,fd,pd),t.subVectors(pd,fd)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var mh=class extends ya{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0}},Pi=class extends mr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ma=class extends Ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gh=class extends ya{constructor(){super(new Ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},va=class extends mr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new gh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qs=-90,Zs=1,gr=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(qs,Zs,e,t);s.layers=this.layers,this.add(s);let r=new An(qs,Zs,e,t);r.layers=this.layers,this.add(r);let a=new An(qs,Zs,e,t);a.layers=this.layers,this.add(a);let o=new An(qs,Zs,e,t);o.layers=this.layers,this.add(o);let c=new An(qs,Zs,e,t);c.layers=this.layers,this.add(c);let l=new An(qs,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},pl=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var qh="\\[\\]\\.:\\/",z0=new RegExp("["+qh+"]","g"),Zh="[^"+qh+"]",V0="[^"+qh.replace("\\.","")+"]",W0=/((?:WC+[\/:])*)/.source.replace("WC",Zh),X0=/(WCOD+)?/.source.replace("WCOD",V0),Y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),q0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),Z0=new RegExp("^"+W0+X0+Y0+q0+"$"),$0=["material","materials","bones","map"],Co=["__proto__","constructor","prototype"],xh=class{constructor(e,t,n){let s=n||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},rn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z0,"")}static parseTrackName(e){let t=Z0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Co.includes(n)||Co.includes(t.objectIndex)||Co.includes(s)||Co.includes(r)){bt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){bt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){bt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){bt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){bt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){bt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){bt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;bt("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){bt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){bt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=xh;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mv=new Float32Array(1);var yh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function $h(i,e,t,n){let s=J0(n);switch(t){case Fh:return i*e;case El:return i*e/s.components*s.byteLength;case Ml:return i*e/s.components*s.byteLength;case us:return i*e*2/s.components*s.byteLength;case vl:return i*e*2/s.components*s.byteLength;case Oh:return i*e*3/s.components*s.byteLength;case xi:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case wa:case Ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Aa:case Ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Tl:case wl:return Math.max(i,16)*Math.max(e,8)/4;case _l:case Sl:return Math.max(i,8)*Math.max(e,8)/2;case Rl:case Al:case Pl:case Il:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Cl:case Pa:case Hl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ql:case Zl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jl:case Kl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ia:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function J0(i){switch(i){case Bn:case Lh:return{byteLength:1,components:1};case Er:case Dh:case gi:return{byteLength:2,components:1};case xl:case yl:return{byteLength:2,components:4};case mi:case gl:case Ln:return{byteLength:4,components:1};case Nh:case Bh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Af(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function sm(i){let e=new WeakMap;function t(c,l){let h=c.array,d=c.usage,u=h.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,h,d),c.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let d=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let p=0;for(let m=1;m<u.length;m++){let x=u[p],g=u[m];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++p,u[p]=g)}u.length=p+1;for(let m=0,x=u.length;m<x;m++){let g=u[m];i.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let d=e.get(c);(!d||d.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,am=`#ifdef USE_ALPHAHASH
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
#endif`,om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,um=`#ifdef USE_AOMAP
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
#endif`,dm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fm=`#ifdef USE_BATCHING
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
#endif`,pm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Am=`#define PI 3.141592653589793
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
} // validated`,Cm=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bm=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$m=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Jm=`#ifdef USE_ANISOTROPY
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tg=`PhysicalMaterial material;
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
#endif`,ng=`uniform sampler2D dfgLUT;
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
}`,ig=`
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
#endif`,sg=`#if defined( RE_IndirectDiffuse )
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ag=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,og=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ug=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pg=`#if defined( USE_POINTS_UV )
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
#endif`,mg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mg=`#ifdef USE_MORPHTARGETS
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
#endif`,vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rg=`#ifdef USE_NORMALMAP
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
#endif`,Ag=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ig=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vg=`float getShadowMask() {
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
}`,Wg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Kg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,rx=`uniform sampler2D t2D;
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
}`,ax=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ox=`uniform float backgroundBlurriness;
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
}`,lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hx=`#include <common>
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
}`,ux=`#if DEPTH_PACKING == 3200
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
}`,dx=`#define DISTANCE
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
}`,fx=`#define DISTANCE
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
}`,px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,mx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gx=`uniform float scale;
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
}`,xx=`uniform vec3 diffuse;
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
}`,yx=`#include <common>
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
}`,Ex=`uniform vec3 diffuse;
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
}`,Mx=`#define LAMBERT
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
}`,vx=`#define LAMBERT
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
}`,bx=`#define MATCAP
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
}`,_x=`#define MATCAP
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
}`,Tx=`#define NORMAL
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
}`,Sx=`#define NORMAL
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
}`,wx=`#define PHONG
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
}`,Rx=`#define PHONG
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
}`,Ax=`#define STANDARD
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
}`,Cx=`#define STANDARD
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
}`,Px=`#define TOON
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
}`,Ix=`#define TOON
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
}`,Hx=`uniform float size;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,Dx=`#include <common>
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
}`,Nx=`uniform vec3 color;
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
}`,Bx=`uniform float rotation;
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
}`,Fx=`uniform vec3 diffuse;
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
}`,Bt={alphahash_fragment:rm,alphahash_pars_fragment:am,alphamap_fragment:om,alphamap_pars_fragment:lm,alphatest_fragment:cm,alphatest_pars_fragment:hm,aomap_fragment:um,aomap_pars_fragment:dm,batching_pars_vertex:fm,batching_vertex:pm,begin_vertex:mm,beginnormal_vertex:gm,bsdfs:xm,iridescence_fragment:ym,bumpmap_pars_fragment:Em,clipping_planes_fragment:Mm,clipping_planes_pars_fragment:vm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:_m,color_fragment:Tm,color_pars_fragment:Sm,color_pars_vertex:wm,color_vertex:Rm,common:Am,defaultnormal_vertex:Cm,displacementmap_pars_vertex:Pm,displacementmap_vertex:Im,emissivemap_fragment:Hm,emissivemap_pars_fragment:Lm,colorspace_fragment:Dm,colorspace_pars_fragment:Nm,envmap_fragment:Bm,envmap_common_pars_fragment:Fm,envmap_pars_fragment:Om,envmap_pars_vertex:Um,envmap_physical_pars_fragment:Jm,envmap_vertex:Gm,fog_vertex:km,fog_pars_vertex:zm,fog_fragment:Vm,fog_pars_fragment:Wm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:Ym,lights_lambert_fragment:qm,lights_lambert_pars_fragment:Zm,lights_pars_begin:$m,lights_toon_fragment:Km,lights_toon_pars_fragment:Qm,lights_phong_fragment:jm,lights_phong_pars_fragment:eg,lights_physical_fragment:tg,lights_physical_pars_fragment:ng,lights_fragment_begin:ig,lights_fragment_maps:sg,lights_fragment_end:rg,lightprobes_pars_fragment:ag,logdepthbuf_fragment:og,logdepthbuf_pars_fragment:lg,logdepthbuf_pars_vertex:cg,logdepthbuf_vertex:hg,map_fragment:ug,map_pars_fragment:dg,map_particle_fragment:fg,map_particle_pars_fragment:pg,metalnessmap_fragment:mg,metalnessmap_pars_fragment:gg,morphinstance_vertex:xg,morphcolor_vertex:yg,morphnormal_vertex:Eg,morphtarget_pars_vertex:Mg,morphtarget_vertex:vg,normal_fragment_begin:bg,normal_fragment_maps:_g,normal_pars_fragment:Tg,normal_pars_vertex:Sg,normal_vertex:wg,normalmap_pars_fragment:Rg,clearcoat_normal_fragment_begin:Ag,clearcoat_normal_fragment_maps:Cg,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Ig,opaque_fragment:Hg,packing:Lg,premultiplied_alpha_fragment:Dg,project_vertex:Ng,dithering_fragment:Bg,dithering_pars_fragment:Fg,roughnessmap_fragment:Og,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:kg,shadowmap_vertex:zg,shadowmask_pars_fragment:Vg,skinbase_vertex:Wg,skinning_pars_vertex:Xg,skinning_vertex:Yg,skinnormal_vertex:qg,specularmap_fragment:Zg,specularmap_pars_fragment:$g,tonemapping_fragment:Jg,tonemapping_pars_fragment:Kg,transmission_fragment:Qg,transmission_pars_fragment:jg,uv_pars_fragment:ex,uv_pars_vertex:tx,uv_vertex:nx,worldpos_vertex:ix,background_vert:sx,background_frag:rx,backgroundCube_vert:ax,backgroundCube_frag:ox,cube_vert:lx,cube_frag:cx,depth_vert:hx,depth_frag:ux,distance_vert:dx,distance_frag:fx,equirect_vert:px,equirect_frag:mx,linedashed_vert:gx,linedashed_frag:xx,meshbasic_vert:yx,meshbasic_frag:Ex,meshlambert_vert:Mx,meshlambert_frag:vx,meshmatcap_vert:bx,meshmatcap_frag:_x,meshnormal_vert:Tx,meshnormal_frag:Sx,meshphong_vert:wx,meshphong_frag:Rx,meshphysical_vert:Ax,meshphysical_frag:Cx,meshtoon_vert:Px,meshtoon_frag:Ix,points_vert:Hx,points_frag:Lx,shadow_vert:Dx,shadow_frag:Nx,sprite_vert:Bx,sprite_frag:Fx},Da=class extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:_s});r.uniforms.tEquirect.value=t;let a=new A(s,r),o=t.minFilter;return t.minFilter===Ss&&(t.minFilter=In),new gr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},sc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new gr(1,10,null),this._boxMesh=new A(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===qi||e.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=lf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rc(i,e,t){return new Da(i,{minFilter:Ss,generateMipmaps:e,type:gi,colorSpace:$r,depthBuffer:t})}function _r(i,e,t){return new ei({name:i,uniforms:e,vertexShader:Bt.cube_vert,fragmentShader:t,side:Hn,blending:_s,depthTest:!1,depthWrite:!1})}function of(i){return _r(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function lf(i){return _r(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ox=256,cf=256,Ux=512,Qh=class{constructor(e){this._cubeMapGenerator=new sc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(tc(6/r),16),Ox),o=Math.min(2*a,cf),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=rc(a,!1,!1),n.texture.minFilter=In);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gx());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===qi||e.mapping===hs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tc(s),cf),Ux);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gx(){return _r("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var nt={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Di={basic:{uniforms:Pn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Bt.meshbasic_vert,fragmentShader:Bt.meshbasic_frag},lambert:{uniforms:Pn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Je(0)},envMapIntensity:{value:1}}]),vertexShader:Bt.meshlambert_vert,fragmentShader:Bt.meshlambert_frag},phong:{uniforms:Pn([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphong_vert,fragmentShader:Bt.meshphong_frag},standard:{uniforms:Pn([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag},toon:{uniforms:Pn([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Je(0)}}]),vertexShader:Bt.meshtoon_vert,fragmentShader:Bt.meshtoon_frag},matcap:{uniforms:Pn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Bt.meshmatcap_vert,fragmentShader:Bt.meshmatcap_frag},points:{uniforms:Pn([nt.points,nt.fog]),vertexShader:Bt.points_vert,fragmentShader:Bt.points_frag},dashed:{uniforms:Pn([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Bt.linedashed_vert,fragmentShader:Bt.linedashed_frag},depth:{uniforms:Pn([nt.common,nt.displacementmap]),vertexShader:Bt.depth_vert,fragmentShader:Bt.depth_frag},normal:{uniforms:Pn([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Bt.meshnormal_vert,fragmentShader:Bt.meshnormal_frag},sprite:{uniforms:Pn([nt.sprite,nt.fog]),vertexShader:Bt.sprite_vert,fragmentShader:Bt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Bt.background_vert,fragmentShader:Bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Bt.backgroundCube_vert,fragmentShader:Bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Bt.cube_vert,fragmentShader:Bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Bt.equirect_vert,fragmentShader:Bt.equirect_frag},distance:{uniforms:Pn([nt.common,nt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Bt.distance_vert,fragmentShader:Bt.distance_frag},shadow:{uniforms:Pn([nt.lights,nt.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:Bt.shadow_vert,fragmentShader:Bt.shadow_frag}};Di.physical={uniforms:Pn([Di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Bt.meshphysical_vert,fragmentShader:Bt.meshphysical_frag};var nc={r:0,b:0,g:0},kx=new kt,Cf=new St;Cf.set(-1,0,0,0,1,0,0,0,1);function zx(i,e,t,n,s,r){let a=new Je(0),o=s===!0?0:1,c,l,h=null,d=0,u=null,p=new WeakMap,m=null;function x(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let y=b.mapping;(y===qi||y===hs||y===Ta||y===Sa)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(T):b=e.get(b)}return b}function g(T){let b=T.background,y=p.get(T);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(T,y));let v=T.backgroundBlurriness;if(y.texture!==b||y.version!==b.pmremVersion||y.blurriness!==v){let H=b.image;if(!(H&&(b.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;m===null&&(m=new Qh(i)),y.renderTarget=m.fromTexture(b,v,y.renderTarget),y.texture!==b&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),b.addEventListener("dispose",y.onTextureDispose),y.texture=b),y.version=b.pmremVersion,y.blurriness=v}return y.renderTarget.texture}function f(T){let b=!1,y=x(T);y===null?_(a,o):y&&y.isColor&&(_(y,1),b=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(T,b){let y=x(b);y&&y.isCubeTexture?(l===void 0&&(l=new A(new Be(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Rs(Di.backgroundCube.uniforms),vertexShader:Di.backgroundCube.vertexShader,fragmentShader:Di.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,H,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(kx.makeRotationFromEuler(b.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cf),l.material.toneMapped=Ut.getTransfer(y.colorSpace)!==Zt,(h!==y||d!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new A(new zt(2,2),new ei({name:"BackgroundMaterial",uniforms:Rs(Di.background.uniforms),vertexShader:Di.background.vertexShader,fragmentShader:Di.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(y.colorSpace)!==Zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,u=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function _(T,b){T.getRGB(nc,Yh(i)),t.buffers.color.setClear(nc.r,nc.g,nc.b,b,r)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,_(a,o)},render:f,addToRenderList:E,dispose:M}}function Vx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,F,G,Z,P){let O=!1,W=d(U,Z,G,F);r!==W&&(r=W,l(r.object)),O=p(U,Z,G,P),O&&m(U,Z,G,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(U,F,G,Z),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function d(U,F,G,Z){let P=Z.wireframe===!0,O=n[F.id];O===void 0&&(O={},n[F.id]=O);let W=U.isInstancedMesh===!0?U.id:0,k=O[W];k===void 0&&(k={},O[W]=k);let Y=k[G.id];Y===void 0&&(Y={},k[G.id]=Y);let Q=Y[P];return Q===void 0&&(Q=u(c()),Y[P]=Q),Q}function u(U){let F=[],G=[],Z=[];for(let P=0;P<t;P++)F[P]=0,G[P]=0,Z[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:Z,object:U,attributes:{},index:null}}function p(U,F,G,Z){let P=r.attributes,O=F.attributes,W=0,k=G.getAttributes();for(let Y in k)if(k[Y].location>=0){let de=P[Y],_e=O[Y];if(_e===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(_e=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(_e=U.instanceColor)),de===void 0||de.attribute!==_e||_e&&de.data!==_e.data)return!0;W++}return r.attributesNum!==W||r.index!==Z}function m(U,F,G,Z){let P={},O=F.attributes,W=0,k=G.getAttributes();for(let Y in k)if(k[Y].location>=0){let de=O[Y];de===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(de=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(de=U.instanceColor));let _e={};_e.attribute=de,de&&de.data&&(_e.data=de.data),P[Y]=_e,W++}r.attributes=P,r.attributesNum=W,r.index=Z}function x(){let U=r.newAttributes;for(let F=0,G=U.length;F<G;F++)U[F]=0}function g(U){f(U,0)}function f(U,F){let G=r.newAttributes,Z=r.enabledAttributes,P=r.attributeDivisors;G[U]=1,Z[U]===0&&(i.enableVertexAttribArray(U),Z[U]=1),P[U]!==F&&(i.vertexAttribDivisor(U,F),P[U]=F)}function E(){let U=r.newAttributes,F=r.enabledAttributes;for(let G=0,Z=F.length;G<Z;G++)F[G]!==U[G]&&(i.disableVertexAttribArray(G),F[G]=0)}function _(U,F,G,Z,P,O,W){W===!0?i.vertexAttribIPointer(U,F,G,P,O):i.vertexAttribPointer(U,F,G,Z,P,O)}function M(U,F,G,Z){x();let P=Z.attributes,O=G.getAttributes(),W=F.defaultAttributeValues;for(let k in O){let Y=O[k];if(Y.location>=0){let Q=P[k];if(Q===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(Q=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(Q=U.instanceColor)),Q!==void 0){let de=Q.normalized,_e=Q.itemSize,Ne=e.get(Q);if(Ne===void 0)continue;let re=Ne.buffer,ce=Ne.type,Ce=Ne.bytesPerElement,Pe=ce===i.INT||ce===i.UNSIGNED_INT||Q.gpuType===gl;if(Q.isInterleavedBufferAttribute){let we=Q.data,ke=we.isInterleavedBuffer===!0?we.stride:we.itemSize,ut=Q.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let tt=0;tt<Y.locationSize;tt++)f(Y.location+tt,we.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let tt=0;tt<Y.locationSize;tt++)g(Y.location+tt);i.bindBuffer(i.ARRAY_BUFFER,re);for(let tt=0;tt<Y.locationSize;tt++)_(Y.location+tt,_e/Y.locationSize,ce,de,ke*Ce,(ut+_e/Y.locationSize*tt)*Ce,Pe)}else{if(Q.isInstancedBufferAttribute){for(let we=0;we<Y.locationSize;we++)f(Y.location+we,Q.meshPerAttribute);U.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let we=0;we<Y.locationSize;we++)g(Y.location+we);i.bindBuffer(i.ARRAY_BUFFER,re);for(let we=0;we<Y.locationSize;we++)_(Y.location+we,_e/Y.locationSize,ce,de,_e*Ce,_e/Y.locationSize*we*Ce,Pe)}}else if(W!==void 0){let de=W[k];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(Y.location,de);break;case 3:i.vertexAttrib3fv(Y.location,de);break;case 4:i.vertexAttrib4fv(Y.location,de);break;default:i.vertexAttrib1fv(Y.location,de)}}}}E()}function T(){H();for(let U in n){let F=n[U];for(let G in F){let Z=F[G];for(let P in Z){let O=Z[P];for(let W in O)h(O[W].object),delete O[W];delete Z[P]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let F=n[U.id];for(let G in F){let Z=F[G];for(let P in Z){let O=Z[P];for(let W in O)h(O[W].object),delete O[W];delete Z[P]}}delete n[U.id]}function y(U){for(let F in n){let G=n[F];for(let Z in G){let P=G[Z];if(P[U.id]===void 0)continue;let O=P[U.id];for(let W in O)h(O[W].object),delete O[W];delete P[U.id]}}}function v(U){for(let F in n){let G=n[F],Z=U.isInstancedMesh===!0?U.id:0,P=G[Z];if(P!==void 0){for(let O in P){let W=P[O];for(let k in W)h(W[k].object),delete W[k];delete P[O]}delete G[Z],Object.keys(G).length===0&&delete n[F]}}}function H(){S(),a=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function Wx(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let p=0;p<h;p++)u+=l[p];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==xi&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let v=y===gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Bn&&y!==Ln&&!v&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(vt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:M,maxSamples:T,samples:b}}function Yx(i){let e=this,t=null,n=0,s=!1,r=!1,a=new hi,o=new St,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||n!==0||s;return s=u,n=d.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,p){let m=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,f=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let E=r?0:n,_=E*4,M=f.clippingState||null;c.value=M,M=h(m,u,_,p);for(let T=0;T!==_;++T)M[T]=t[T];f.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,u,p,m){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let f=p+x*4,E=u.matrixWorldInverse;o.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let _=0,M=p;_!==x;++_,M+=4)a.copy(d[_]).applyMatrix4(E,o),a.normal.toArray(g,M),g[M+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var hf=256,qx=3,Zx=20,Pf=256,If=16,$x=3,Jx=new V,Kx=new Je,br=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,u=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,x=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(e.background=c.getClearColor(Kx));let g=new gr(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=p,c.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hf,tc(e))}_fromTexture(e,t){e.mapping===qi||e.mapping===hs?this._setSize(e.image.length===0?hf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rc(e,!1,!1),n=Math.log2(e)-qx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qx(),this._integrationMaterial=jx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/If);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-$x)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Pf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ey());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Qx(){return _r("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pf}u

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
	`)}function jx(){return _r("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:If}},`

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
	`)}function ey(){return _r("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zx}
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
	`)}function ty(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Ta||p===Sa)if(e.has(u)){let m=e.get(u).texture;return o(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let x=new Da(m.height);return x.fromEquirectangularTexture(i,u),e.set(u,x),u.addEventListener("dispose",l),o(x.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,m=p===Ta||p===Sa,x=p===qi||p===hs;if(m||x){let g=t.get(u),f=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==f)return n===null&&(n=new br(i)),g=m?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let E=u.image;return m&&E&&E.height>0||x&&E&&c(E)?(n===null&&(n=new br(i)),g=m?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,p){return p===Ta?u.mapping=qi:p===Sa&&(u.mapping=hs),u}function c(u){let p=0,m=6;for(let x=0;x<m;x++)u[x]!==void 0&&p++;return p===m}function l(u){let p=u.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(u){let p=u.target;p.removeEventListener("dispose",h);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ny(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function iy(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function d(m){let x=m.index,g=m.attributes.position,f=0;if(g===void 0)return;let E=x!==null?x.count:g.count-1,_=g.count>=65535?sr:ir,M=new _(Math.ceil(E/3)*6,1),T=M.array;if(x!==null){let y=x.array;f=x.version;for(let v=0,H=0;v<E;v+=3){let S=y[v+0],U=y[v+1],F=y[v+2];T[H++]=S,T[H++]=U,T[H++]=U,T[H++]=F,T[H++]=F,T[H++]=S}}else{f=g.version;for(let y=0,v=0;y<E;y+=3){let H=y+0,S=y+1,U=y+2;T[v++]=H,T[v++]=S,T[v++]=S,T[v++]=U,T[v++]=U,T[v++]=H}}M.version=f;let b=r.get(m);b&&e.remove(b),r.set(m,M)}function u(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&d(m)}else d(m);return r.get(m)}function p(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:u,dispose:p}}function sy(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){i.drawElements(n,u,r,d*a),t.update(u,n,1)}function l(d,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,d*a,p),t.update(u,n,p))}function h(d,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,p);let x=0;for(let g=0;g<p;g++)x+=u[g];t.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ry(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:bt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,e,t){let n=new WeakMap,s=new Qt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let H=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",H)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let M=o.attributes.position.count*_,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*T*4*d),y=new Kr(b,M,T,d);y.type=Ln,y.needsUpdate=!0;let v=_*4;for(let S=0;S<d;S++){let U=g[S],F=f[S],G=E[S],Z=M*T*4*S;for(let P=0;P<U.count;P++){let O=P*v;p===!0&&(s.fromBufferAttribute(U,P),b[Z+O+0]=s.x,b[Z+O+1]=s.y,b[Z+O+2]=s.z,b[Z+O+3]=0),m===!0&&(s.fromBufferAttribute(F,P),b[Z+O+4]=s.x,b[Z+O+5]=s.y,b[Z+O+6]=s.z,b[Z+O+7]=0),x===!0&&(s.fromBufferAttribute(G,P),b[Z+O+8]=s.x,b[Z+O+9]=s.y,b[Z+O+10]=s.z,b[Z+O+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Fe(M,T)},n.set(o,u),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<l.length;x++)p+=l[x];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function oy(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var ly={[Sh]:"LINEAR_TONE_MAPPING",[wh]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[_a]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function cy(i,e,t,n,s,r){let a=new Yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new jt;h.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Tt([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new A(h,d),p=new Ma(-1,1,1,-1,0,1),m=null,x=null,g=!1,f,E=null,_=[],M=!1,T=performance.now();this.setSize=function(b,y){a.setSize(b,y),o!==null&&o.setSize(b,y),c!==null&&c.setSize(b,y);for(let v=0;v<_.length;v++){let H=_[v];H.setSize&&H.setSize(b,y)}},this.setEffects=function(b){_=b,M=_.length>0&&_[0].isRenderPass===!0;let y=a.width,v=a.height;_.length>0&&o===null&&(o=new Yn(y,v,{type:gi,depthBuffer:!1,stencilBuffer:!1}),c=new Yn(y,v,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&_.some(S=>S.needsDepthTexture===!0);H!==(a.depthTexture!==null)&&(H===!0&&l===null&&(l=new Xi(y,v),r===!0&&(l.format=Hi,l.type=ws)),a.dispose(),a.depthTexture=H?l:null,a.resolveDepthBuffer=H,a.storeMultisampledDepthBuffer=H);for(let S=0;S<_.length;S++){let U=_[S];U.setSize&&U.setSize(y,v),H&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(b,y){if(g||b.toneMapping===Ii&&_.length===0)return!1;if(E=y,y!==null){let v=y.width,H=y.height;(a.width!==v||a.height!==H)&&this.setSize(v,H)}return M===!1&&b.setRenderTarget(a),f=b.toneMapping,b.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=f,g=!0;let y=performance.now(),v=(y-T)/1e3;T=y;let H=a,S=o;for(let U=0;U<_.length;U++){let F=_[U];F.enabled!==!1&&(F.render(b,S,H,v),F.needsSwap!==!1&&(H=S,S=S===o?c:o))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,d.defines={},Ut.getTransfer(m)===Zt&&(d.defines.SRGB_TRANSFER="");let U=ly[x];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=H.texture,b.setRenderTarget(E),b.render(u,p),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}var Hf=new Cn,Lf=new Xi(1,1),Df=new sa(1),Nf=new Kr,Bf=new Xo,Ff=new ia,uf=[],df=[],ff=new Float32Array(16),pf=new Float32Array(9),mf=new Float32Array(4);function Tr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=uf[s];if(r===void 0&&(r=new Float32Array(s),uf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oc(i,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),bn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),bn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),bn(t,e)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,n))return;mf.set(n),i.uniformMatrix2fv(this.addr,!1,mf),bn(t,n)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,n))return;pf.set(n),i.uniformMatrix3fv(this.addr,!1,pf),bn(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bn(t,e)}else{if(vn(t,n))return;ff.set(n),i.uniformMatrix4fv(this.addr,!1,ff),bn(t,n)}}function xy(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),bn(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),bn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),bn(t,e)}}function vy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),bn(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),bn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),bn(t,e)}}function lc(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(Lf):r=Hf,t.setTexture2D(e||r,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bf,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(Df):r=Ff,t.setTextureCube(e||r,s)}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Nf,s)}function Cy(i){switch(i){case 5126:return hy;case 35664:return uy;case 35665:return dy;case 35666:return fy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return yy;case 35668:case 35672:return Ey;case 35669:case 35673:return My;case 5125:return vy;case 36294:return by;case 36295:return _y;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return wy;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Ay}}function Py(i,e){i.uniform1fv(this.addr,e)}function Iy(i,e){let t=Tr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hy(i,e){let t=Tr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ly(i,e){let t=Tr(e,this.size,4);i.uniform4fv(this.addr,t)}function Dy(i,e){let t=Tr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ny(i,e){let t=Tr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function By(i,e){let t=Tr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Fy(i,e){i.uniform1iv(this.addr,e)}function Oy(i,e){i.uniform2iv(this.addr,e)}function Uy(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function ky(i,e){i.uniform1uiv(this.addr,e)}function zy(i,e){i.uniform2uiv(this.addr,e)}function Vy(i,e){i.uniform3uiv(this.addr,e)}function Wy(i,e){i.uniform4uiv(this.addr,e)}function Xy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(Lf):a=Hf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Yy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Bf,r[a])}function qy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(Df):a=Ff;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Zy(i,e,t){let n=this.cache,s=e.length,r=oc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Nf,r[a])}function $y(i){switch(i){case 5126:return Py;case 35664:return Iy;case 35665:return Hy;case 35666:return Ly;case 35674:return Dy;case 35675:return Ny;case 35676:return By;case 5124:case 35670:return Fy;case 35667:case 35671:return Oy;case 35668:case 35672:return Uy;case 35669:case 35673:return Gy;case 5125:return ky;case 36294:return zy;case 36295:return Vy;case 36296:return Wy;case 35678:case 36198:case 36298:case 36306:case 35682:return Xy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return qy;case 36289:case 36303:case 36311:case 36292:return Zy}}var jh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Cy(t.type)}},eu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$y(t.type)}},tu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Jh=/(\w+)(\])?(\[|\.)?/g;function gf(i,e){i.seq.push(e),i.map[e.id]=e}function Jy(i,e,t){let n=i.name,s=n.length;for(Jh.lastIndex=0;;){let r=Jh.exec(n),a=Jh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){gf(t,l===void 0?new jh(o,i,e):new eu(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new tu(o),gf(t,d)),t=d}}}var vr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);Jy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function xf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ky=37297,Qy=0;function jy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yf=new St;function eE(i){Ut._getMatrix(yf,Ut.workingColorSpace,i);let e=`mat3( ${yf.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case Jr:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ef(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+jy(i.getShaderSource(e),o)}else return r}function tE(i,e){let t=eE(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var nE={[Sh]:"Linear",[wh]:"Reinhard",[Rh]:"Cineon",[_a]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Ah]:"Custom"};function iE(i,e){let t=nE[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ic=new V;function sE(){Ut.getLuminanceCoefficients(ic);let i=ic.x.toFixed(4),e=ic.y.toFixed(4),t=ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function aE(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oE(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function La(i){return i!==""}function Mf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var lE=/^[ \t]*#include +<([\w\d./]+)>/gm;function nu(i){return i.replace(lE,cE)}function cE(i,e){let t=Bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nu(t)}var hE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(i){return i.replace(hE,uE)}function uE(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dE={[ba]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function fE(i){return dE[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pE={[hs]:"ENVMAP_MODE_REFRACTION"};function mE(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pE[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var gE={[Th]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[Fd]:"ENVMAP_BLENDING_ADD"};function xE(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":gE[i.combine]||"ENVMAP_BLENDING_NONE"}function yE(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=fE(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=mE(t),d=xE(t),u=rE(t),p=aE(r),m=s.createProgram(),x,g,f=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(La).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(La).join(`
`),g.length>0&&(g+=`
`)):(x=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),g=[_f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ii?"#define TONE_MAPPING":"",t.toneMapping!==Ii?Bt.tonemapping_pars_fragment:"",t.toneMapping!==Ii?iE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Bt.colorspace_pars_fragment,tE("linearToOutputTexel",t.outputColorSpace),sE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(La).join(`
`)),a=nu(a),a=Mf(a,t),a=vf(a,t),o=nu(o),o=Mf(o,t),o=vf(o,t),a=bf(a),o=bf(o),t.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,x=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=f+x+a,_=f+g+o,M=xf(s,s.VERTEX_SHADER,E),T=xf(s,s.FRAGMENT_SHADER,_);s.attachShader(m,M),s.attachShader(m,T),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(S){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(M)||"",G=s.getShaderInfoLog(T)||"",Z=U.trim(),P=F.trim(),O=G.trim(),W=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,T);else{let Y=Ef(s,M,"vertex"),Q=Ef(s,T,"fragment");bt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+Z+`
`+Y+`
`+Q)}else Z!==""?vt("WebGLProgram: Program Info Log:",Z):(P===""||O==="")&&(k=!1);k&&(S.diagnostics={runnable:W,programLog:Z,vertexShader:{log:P,prefix:x},fragmentShader:{log:O,prefix:g}})}s.deleteShader(M),s.deleteShader(T),y=new vr(s,m),v=oE(s,m)}let y;this.getUniforms=function(){return y===void 0&&b(this),y};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let H=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(m,Ky)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=T,this}var EE=0,iu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new su(e),t.set(e,n)),n}},su=class{constructor(e){this.id=EE++,this.code=e,this.usedTimes=0}};function ME(i){return i===us||i===Pa||i===Ia}function vE(i,e,t,n,s,r){let a=new Qr,o=new iu,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,H,S,U,F){let G=S.fog,Z=U.geometry,P=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?S.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,W=e.get(y.envMap||P,O),k=u[y.type],Y=n.precision;y.precision!==null&&(Y=n.getMaxPrecision(y.precision),Y!==y.precision&&vt("WebGLProgram.getParameters:",y.precision,"not supported, using",Y,"instead."));let Q=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,de=Q!==void 0?Q.length:0,_e=0;Z.morphAttributes.position!==void 0&&(_e=1),Z.morphAttributes.normal!==void 0&&(_e=2),Z.morphAttributes.color!==void 0&&(_e=3);let Ne,re,ce,Ce;if(k){let et=Di[k];Ne=et.vertexShader,re=et.fragmentShader}else{Ne=y.vertexShader,re=y.fragmentShader;let et=o.getVertexShaderStage(y),At=o.getFragmentShaderStage(y);o.update(y,et,At),ce=et.id,Ce=At.id}let Pe=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),ke=U.isInstancedMesh===!0,ut=U.isBatchedMesh===!0,tt=!!y.map,pt=!!y.matcap,Oe=!!W,q=Oe&&W.isPMREMTexture===!0,$=!!y.aoMap,le=!!y.lightMap,ue=!!y.bumpMap&&y.wireframe===!1,te=!!y.normalMap,me=!!y.displacementMap,Te=!!y.emissiveMap,Ze=!!y.metalnessMap,at=!!y.roughnessMap,xt=y.anisotropy>0,I=y.clearcoat>0,fe=y.diffuseRoughness>0,Re=y.dispersion>0,ve=y.retroreflectivity>0,xe=y.iridescence>0,Rt=y.sheen>0,ot=y.transmission>0,yt=xt&&!!y.anisotropyMap,D=I&&!!y.clearcoatMap,R=I&&!!y.clearcoatNormalMap,ie=I&&!!y.clearcoatRoughnessMap,He=fe&&!!y.diffuseRoughnessMap,be=xe&&!!y.iridescenceMap,Xe=xe&&!!y.iridescenceThicknessMap,$e=Rt&&!!y.sheenColorMap,ye=Rt&&!!y.sheenRoughnessMap,Ee=!!y.specularMap,Ye=!!y.specularColorMap,lt=!!y.specularIntensityMap,X=ot&&!!y.transmissionMap,ge=ot&&!!y.thicknessMap,Le=!!y.gradientMap,Ve=!!y.alphaMap,Ke=y.alphaTest>0,je=!!y.alphaHash,Mt=!!y.extensions,De=Ii;y.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(De=i.toneMapping);let It=q?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,mt={shaderID:k,shaderType:y.type,shaderName:y.name,vertexShader:Ne,fragmentShader:re,defines:y.defines,customVertexShaderID:ce,customFragmentShaderID:Ce,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:Y,batching:ut,batchingColor:ut&&U._colorsTexture!==null,instancing:ke,instancingColor:ke&&U.instanceColor!==null,instancingMorph:ke&&U.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:tt,matcap:pt,envMap:Oe,envMapMode:Oe&&W.mapping,envMapPMREM:q,envMapMaxLod:q?It.length-1:null,envMapSize:q?It[0].width:null,aoMap:$,lightMap:le,bumpMap:ue,normalMap:te,displacementMap:me,emissiveMap:Te,normalMapObjectSpace:te&&y.normalMapType===Gd,normalMapTangentSpace:te&&y.normalMapType===jl,packedNormalMap:te&&y.normalMapType===jl&&ME(y.normalMap.format),metalnessMap:Ze,roughnessMap:at,anisotropy:xt,anisotropyMap:yt,clearcoat:I,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:ie,diffuseRoughness:fe,diffuseRoughnessMap:He,dispersion:Re,retroreflection:ve,iridescence:xe,iridescenceMap:be,iridescenceThicknessMap:Xe,sheen:Rt,sheenColorMap:$e,sheenRoughnessMap:ye,specularMap:Ee,specularColorMap:Ye,specularIntensityMap:lt,transmission:ot,transmissionMap:X,thicknessMap:ge,gradientMap:Le,opaque:y.transparent===!1&&y.blending===yr&&y.alphaToCoverage===!1,alphaMap:Ve,alphaTest:Ke,alphaHash:je,combine:y.combine,mapUv:tt&&p(y.map.channel),aoMapUv:$&&p(y.aoMap.channel),lightMapUv:le&&p(y.lightMap.channel),bumpMapUv:ue&&p(y.bumpMap.channel),normalMapUv:te&&p(y.normalMap.channel),displacementMapUv:me&&p(y.displacementMap.channel),emissiveMapUv:Te&&p(y.emissiveMap.channel),metalnessMapUv:Ze&&p(y.metalnessMap.channel),roughnessMapUv:at&&p(y.roughnessMap.channel),anisotropyMapUv:yt&&p(y.anisotropyMap.channel),clearcoatMapUv:D&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:R&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:He&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Xe&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:$e&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ye&&p(y.sheenRoughnessMap.channel),specularMapUv:Ee&&p(y.specularMap.channel),specularColorMapUv:Ye&&p(y.specularColorMap.channel),specularIntensityMapUv:lt&&p(y.specularIntensityMap.channel),transmissionMapUv:X&&p(y.transmissionMap.channel),thicknessMapUv:ge&&p(y.thicknessMap.channel),alphaMapUv:Ve&&p(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(te||xt),vertexNormals:!!Z.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&(tt||Ve),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||Z.attributes.normal===void 0&&te===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:_e,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(et=>et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:De,decodeVideoTexture:tt&&y.map.isVideoTexture===!0&&Ut.getTransfer(y.map.colorSpace)===Zt,decodeVideoTextureEmissive:Te&&y.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(y.emissiveMap.colorSpace)===Zt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Nt,flipSided:y.side===Hn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Mt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Mt&&y.extensions.multiDraw===!0||ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function x(y){let v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(let H in y.defines)v.push(H),v.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(g(v,y),f(v,y)),v.push(y.customProgramCacheKey),v.join()}function g(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapPMREM),y.push(v.envMapMaxLod),y.push(v.envMapSize),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.diffuseRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.numSunLights),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numSunLightShadows),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbeGrids),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function f(y,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let v=u[y.type],H;if(v){let S=Di[v];H=sf.clone(S.uniforms)}else H=y.uniforms;return H}function _(y,v){let H=h.get(v);return H!==void 0?++H.usedTimes:(H=new yE(i,v,y,s),l.push(H),h.set(v,H)),H}function M(y){if(--y.usedTimes===0){let v=l.indexOf(y);l[v]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function T(y){o.remove(y)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:E,acquireProgram:_,releaseProgram:M,releaseShaderCache:T,programs:l,dispose:b}}function bE(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function _E(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,m,x,g,f){let E=i[e];return E===void 0?(E={id:u.id,object:u,geometry:p,material:m,materialVariant:a(u),groupOrder:x,renderOrder:u.renderOrder,z:g,group:f},i[e]=E):(E.id=u.id,E.object=u,E.geometry=p,E.material=m,E.materialVariant=a(u),E.groupOrder=x,E.renderOrder=u.renderOrder,E.z=g,E.group=f),e++,E}function c(u,p,m,x,g,f,E){E.reversedDepth===!0&&(g=-g);let _=o(u,p,m,x,g,f);m.transmission>0?n.push(_):m.transparent===!0?s.push(_):t.push(_)}function l(u,p,m,x,g,f){let E=o(u,p,m,x,g,f);m.transmission>0?n.unshift(E):m.transparent===!0?s.unshift(E):t.unshift(E)}function h(u,p){t.length>1&&t.sort(u||_E),n.length>1&&n.sort(p||Tf),s.length>1&&s.sort(p||Tf)}function d(){for(let u=e,p=i.length;u<p;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function TE(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Sf,i.set(n,[a])):s>=r.length?(a=new Sf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function SE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new V,color:new Je};break;case"SpotLight":t={position:new V,direction:new V,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function wE(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var RE=0;function AE(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CE(i){let e=new SE,t=wE(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new kt,a=new kt;function o(l){let h=0,d=0,u=0,p=0,m=0,x=0,g=0,f=0,E=0,_=0,M=0,T=0,b=0,y=0,v=0,H=0;l.sort(AE);for(let U=0,F=l.length;U<F;U++){let G=l[U],Z=G.color,P=G.intensity,O=G.distance,W=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===us?W=G.shadow.map.texture:W=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=Z.r*P,d+=Z.g*P,u+=Z.b*P;else if(G.isSunLight){let k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Y=G.shadow,Q=t.get(G);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=W;let de=Y.getViewportCount();for(let _e=0;_e<de;_e++)n.sunShadowMatrix[x+_e]=Y.getMatrix(_e),n.sunShadowCascade[x+_e]=Y._cascadeData[_e];x+=de,m++}n.sun[p]=k,p++}else if(G.isDirectionalLight){let k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let Y=G.shadow,Q=t.get(G);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[g]=Q,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=G.shadow.matrix,T++}n.directional[g]=k,g++}else if(G.isSpotLight){let k=e.get(G);k.position.setFromMatrixPosition(G.matrixWorld),k.color.copy(Z).multiplyScalar(P),k.distance=O,k.coneCos=Math.cos(G.angle),k.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),k.decay=G.decay,n.spot[E]=k;let Y=G.shadow;if(G.map&&(n.spotLightMap[v]=G.map,v++,Y.updateMatrices(G),G.castShadow&&H++),n.spotLightMatrix[E]=Y.matrix,G.castShadow){let Q=t.get(G);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[E]=Q,n.spotShadowMap[E]=W,y++}E++}else if(G.isRectAreaLight){let k=e.get(G);k.color.copy(Z).multiplyScalar(P),k.halfWidth.set(G.width*.5,0,0),k.halfHeight.set(0,G.height*.5,0),n.rectArea[_]=k,_++}else if(G.isPointLight){let k=e.get(G);if(k.color.copy(G.color).multiplyScalar(G.intensity),k.distance=G.distance,k.decay=G.decay,G.castShadow){let Y=G.shadow,Q=t.get(G);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[f]=Q,n.pointShadowMap[f]=W,n.pointShadowMatrix[f]=G.shadow.matrix,b++}n.point[f]=k,f++}else if(G.isHemisphereLight){let k=e.get(G);k.skyColor.copy(G.color).multiplyScalar(P),k.groundColor.copy(G.groundColor).multiplyScalar(P),n.hemi[M]=k,M++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let S=n.hash;(S.sunLength!==p||S.directionalLength!==g||S.pointLength!==f||S.spotLength!==E||S.rectAreaLength!==_||S.hemiLength!==M||S.numSunShadows!==m||S.numDirectionalShadows!==T||S.numPointShadows!==b||S.numSpotShadows!==y||S.numSpotMaps!==v)&&(n.sun.length=p,n.directional.length=g,n.spot.length=E,n.rectArea.length=_,n.point.length=f,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+v-H,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=H,S.sunLength=p,S.directionalLength=g,S.pointLength=f,S.spotLength=E,S.rectAreaLength=_,S.hemiLength=M,S.numSunShadows=m,S.numDirectionalShadows=T,S.numPointShadows=b,S.numSpotShadows=y,S.numSpotMaps=v,n.version=RE++)}function c(l,h){let d=0,u=0,p=0,m=0,x=0,g=0,f=h.matrixWorldInverse;for(let E=0,_=l.length;E<_;E++){let M=l[E];if(M.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),d++}else if(M.isDirectionalLight){let T=n.directional[u];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),u++}else if(M.isSpotLight){let T=n.spot[m];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),m++}else if(M.isRectAreaLight){let T=n.rectArea[x];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(M.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),x++}else if(M.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(f),p++}else if(M.isHemisphereLight){let T=n.hemi[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(f),g++}}}return{setup:o,setupView:c,state:n}}function wf(i){let e=new CE(i),t=[],n=[],s=[];function r(d){h.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function PE(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new wf(i),e.set(s,[o])):r>=a.length?(o=new wf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var IE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,HE=`uniform sampler2D shadow_pass;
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
}`,LE=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],DE=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Rf=new kt,Ha=new V,Kh=new V;function NE(i,e,t){let n=new ss,s=new Fe,r=new Fe,a=new Qt,o=new nl,c=new il,l={},h=t.maxTextureSize,d={[cs]:Hn,[Hn]:cs,[Nt]:Nt},u=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:IE,fragmentShader:HE}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new jt;m.setAttribute("position",new xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new A(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ba;let f=this.type;this.render=function(b,y,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===xd&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ba);let H=i.getRenderTarget(),S=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),F=i.state;F.setBlending(_s),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=f!==this.type;G&&y.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(P=>P.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,P=b.length;Z<P;Z++){let O=b[Z],W=O.shadow;if(W===void 0){vt("WebGLShadowMap:",O,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let k=W.getFrameExtents();s.multiply(k),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,W.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Y,W.map===null||G===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===xr){if(O.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Yn(s.x,s.y,{format:us,type:gi,minFilter:In,magFilter:In,generateMipmaps:!1}),W.map.texture.name=O.name+".shadowMap",W.map.depthTexture=new Xi(s.x,s.y,Ln),W.map.depthTexture.name=O.name+".shadowMapDepth",W.map.depthTexture.format=Ti,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn}else O.isPointLight?(W.map=new Da(s.x),W.map.depthTexture=new sa(s.x,mi)):(W.map=new Yn(s.x,s.y),W.map.depthTexture=new Xi(s.x,s.y,mi)),W.map.depthTexture.name=O.name+".shadowMap",W.map.depthTexture.format=Ti,this.type===ba?(W.map.depthTexture.compareFunction=Y?Gh:Uh,W.map.depthTexture.minFilter=In,W.map.depthTexture.magFilter=In):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=hn,W.map.depthTexture.magFilter=hn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();O.isPointLight!==!0&&W.updateMatrices(O,v);let de=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:v.layers;for(let _e=0;_e<Q;_e++){let Ne=W.getCamera(_e);if(O.isPointLight){let re=W.camera,ce=W.matrix,Ce=O.distance||re.far;Ce!==re.far&&(re.far=Ce,re.updateProjectionMatrix()),Ha.setFromMatrixPosition(O.matrixWorld),re.position.copy(Ha),Kh.copy(re.position),Kh.add(LE[_e]),re.up.copy(DE[_e]),re.lookAt(Kh),re.updateMatrixWorld(),ce.makeTranslation(-Ha.x,-Ha.y,-Ha.z),Rf.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Rf,re.coordinateSystem,re.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,_e),i.clear();else{_e===0&&(i.setRenderTarget(W.map),i.clear());let re=W.getViewport(_e);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),F.viewport(a)}n=W.getFrustum(_e),M(y,v,Ne,O,de,this.type)}W.isPointLightShadow!==!0&&this.type===xr&&E(W,v),W.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(H,S,U)};function E(b,y){let v=e.update(x);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Yn(s.x,s.y,{format:us,type:gi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(y,null,v,u,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(y,null,v,p,x,null)}function _(b,y,v,H){let S=null,U=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)S=U;else if(S=v.isPointLight===!0?c:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=S.uuid,G=y.uuid,Z=l[F];Z===void 0&&(Z={},l[F]=Z);let P=Z[G];P===void 0&&(P=S.clone(),Z[G]=P,y.addEventListener("dispose",T)),S=P}if(S.visible=y.visible,S.wireframe=y.wireframe,H===xr?S.side=y.shadowSide!==null?y.shadowSide:y.side:S.side=y.shadowSide!==null?y.shadowSide:d[y.side],S.alphaMap=y.alphaMap,S.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,S.map=y.map,S.clipShadows=y.clipShadows,S.clippingPlanes=y.clippingPlanes,S.clipIntersection=y.clipIntersection,S.displacementMap=y.displacementMap,S.displacementScale=y.displacementScale,S.displacementBias=y.displacementBias,S.wireframeLinewidth=y.wireframeLinewidth,S.linewidth=y.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let F=i.properties.get(S);F.light=v}return S}function M(b,y,v,H,S,U){if(b.visible===!1)return;if(b.layers.test(S)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===xr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let Z=e.update(b),P=b.material;if(Array.isArray(P)){let O=Z.groups;for(let W=0,k=O.length;W<k;W++){let Y=O[W],Q=P[Y.materialIndex];if(Q&&Q.visible){let de=_(b,Q,H,U);b.onBeforeShadow(i,b,y,v,Z,de,Y),i.renderBufferDirect(v,null,Z,de,b,Y),b.onAfterShadow(i,b,y,v,Z,de,Y)}}}else if(P.visible){let O=_(b,P,H,U);b.onBeforeShadow(i,b,y,v,Z,O,null),i.renderBufferDirect(v,null,Z,O,b,null),b.onAfterShadow(i,b,y,v,Z,O,null)}}let G=b.children;for(let Z=0,P=G.length;Z<P;Z++)M(G[Z],y,v,H,S,U)}function T(b){b.target.removeEventListener("dispose",T);for(let v in l){let H=l[v],S=b.target.uuid;S in H&&(H[S].dispose(),delete H[S])}}}function BE(i,e){function t(){let X=!1,ge=new Qt,Le=null,Ve=new Qt(0,0,0,0);return{setMask:function(Ke){Le!==Ke&&!X&&(i.colorMask(Ke,Ke,Ke,Ke),Le=Ke)},setLocked:function(Ke){X=Ke},setClear:function(Ke,je,Mt,De,It){It===!0&&(Ke*=De,je*=De,Mt*=De),ge.set(Ke,je,Mt,De),Ve.equals(ge)===!1&&(i.clearColor(Ke,je,Mt,De),Ve.copy(ge))},reset:function(){X=!1,Le=null,Ve.set(-1,0,0,0)}}}function n(){let X=!1,ge=!1,Le=null,Ve=null,Ke=null;return{setReversed:function(je){if(ge!==je){let Mt=e.get("EXT_clip_control");je?Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.ZERO_TO_ONE_EXT):Mt.clipControlEXT(Mt.LOWER_LEFT_EXT,Mt.NEGATIVE_ONE_TO_ONE_EXT),ge=je;let De=Ke;Ke=null,this.setClear(De)}},getReversed:function(){return ge},setTest:function(je){je?we(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(je){Le!==je&&!X&&(i.depthMask(je),Le=je)},setFunc:function(je){if(ge&&(je=Kd[je]),Ve!==je){switch(je){case Lo:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case No:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case Fo:i.depthFunc(i.GEQUAL);break;case Oo:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ve=je}},setLocked:function(je){X=je},setClear:function(je){Ke!==je&&(Ke=je,ge&&(je=1-je),i.clearDepth(je))},reset:function(){X=!1,Le=null,Ve=null,Ke=null,ge=!1}}}function s(){let X=!1,ge=null,Le=null,Ve=null,Ke=null,je=null,Mt=null,De=null,It=null;return{setTest:function(mt){X||(mt?we(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(mt){ge!==mt&&!X&&(i.stencilMask(mt),ge=mt)},setFunc:function(mt,et,At){(Le!==mt||Ve!==et||Ke!==At)&&(i.stencilFunc(mt,et,At),Le=mt,Ve=et,Ke=At)},setOp:function(mt,et,At){(je!==mt||Mt!==et||De!==At)&&(i.stencilOp(mt,et,At),je=mt,Mt=et,De=At)},setLocked:function(mt){X=mt},setClear:function(mt){It!==mt&&(i.clearStencil(mt),It=mt)},reset:function(){X=!1,ge=null,Le=null,Ve=null,Ke=null,je=null,Mt=null,De=null,It=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},d={},u={},p=new WeakMap,m=[],x=null,g=!1,f=null,E=null,_=null,M=null,T=null,b=null,y=null,v=new Je(0,0,0),H=0,S=!1,U=null,F=null,G=null,Z=null,P=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,k=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Y)[1]),W=k>=1):Y.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),W=k>=2);let Q=null,de={},_e=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),re=new Qt().fromArray(_e),ce=new Qt().fromArray(Ne);function Ce(X,ge,Le,Ve){let Ke=new Uint8Array(4),je=i.createTexture();i.bindTexture(X,je),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<Le;Mt++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(ge,0,i.RGBA,1,1,Ve,0,i.RGBA,i.UNSIGNED_BYTE,Ke):i.texImage2D(ge+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ke);return je}let Pe={};Pe[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(i.DEPTH_TEST),a.setFunc(Js),te(!1),me(Eh),we(i.CULL_FACE),le(_s);function we(X){h[X]!==!0&&(i.enable(X),h[X]=!0)}function ke(X){h[X]!==!1&&(i.disable(X),h[X]=!1)}function ut(X,ge){return X===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===ge&&u[i.READ_FRAMEBUFFER]===ge?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ge),u[i.DRAW_FRAMEBUFFER]=ge,u[i.READ_FRAMEBUFFER]=ge,!0):u[X]===ge?!1:(i.bindFramebuffer(X,ge),u[X]=ge,!0)}function tt(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),u[X]||null}function pt(X,ge){let Le=m,Ve=!1;if(X){Le=p.get(ge),Le===void 0&&(Le=[],p.set(ge,Le));let Ke=X.textures;if(Le.length!==Ke.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let je=0,Mt=Ke.length;je<Mt;je++)Le[je]=i.COLOR_ATTACHMENT0+je;Le.length=Ke.length,Ve=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,Ve=!0);Ve&&i.drawBuffers(Le)}function Oe(X){return x!==X?(i.useProgram(X),x=X,!0):!1}let q={[Ts]:i.FUNC_ADD,[Ed]:i.FUNC_SUBTRACT,[Md]:i.FUNC_REVERSE_SUBTRACT};q[vd]=i.MIN,q[bd]=i.MAX;let $={[_d]:i.ZERO,[Td]:i.ONE,[Sd]:i.SRC_COLOR,[bh]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Cd]:i.DST_COLOR,[Rd]:i.DST_ALPHA,[wd]:i.ONE_MINUS_SRC_COLOR,[_h]:i.ONE_MINUS_SRC_ALPHA,[Pd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Hd]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Nd]:i.ONE_MINUS_CONSTANT_ALPHA};function le(X,ge,Le,Ve,Ke,je,Mt,De,It,mt){if(X===_s){g===!0&&(ke(i.BLEND),g=!1);return}if(g===!1&&(we(i.BLEND),g=!0),X!==yd){if(X!==f||mt!==S){if((E!==Ts||T!==Ts)&&(i.blendEquation(i.FUNC_ADD),E=Ts,T=Ts),mt)switch(X){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wt:i.blendFunc(i.ONE,i.ONE);break;case Mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:bt("WebGLState: Invalid blending: ",X);break}else switch(X){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wt:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mh:bt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vh:bt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:bt("WebGLState: Invalid blending: ",X);break}_=null,M=null,b=null,y=null,v.set(0,0,0),H=0,f=X,S=mt}return}Ke=Ke||ge,je=je||Le,Mt=Mt||Ve,(ge!==E||Ke!==T)&&(i.blendEquationSeparate(q[ge],q[Ke]),E=ge,T=Ke),(Le!==_||Ve!==M||je!==b||Mt!==y)&&(i.blendFuncSeparate($[Le],$[Ve],$[je],$[Mt]),_=Le,M=Ve,b=je,y=Mt),(De.equals(v)===!1||It!==H)&&(i.blendColor(De.r,De.g,De.b,It),v.copy(De),H=It),f=X,S=!1}function ue(X,ge){X.side===Nt?ke(i.CULL_FACE):we(i.CULL_FACE);let Le=X.side===Hn;ge&&(Le=!Le),te(Le),X.blending===yr&&X.transparent===!1?le(_s):le(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),r.setMask(X.colorWrite);let Ve=X.stencilWrite;o.setTest(Ve),Ve&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ze(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(X){U!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),U=X)}function me(X){X!==md?(we(i.CULL_FACE),X!==F&&(X===Eh?i.cullFace(i.BACK):X===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),F=X}function Te(X){X!==G&&(W&&i.lineWidth(X),G=X)}function Ze(X,ge,Le){X?(we(i.POLYGON_OFFSET_FILL),(Z!==ge||P!==Le)&&(Z=ge,P=Le,a.getReversed()&&(ge=-ge,Le=-Le),i.polygonOffset(ge,Le))):ke(i.POLYGON_OFFSET_FILL)}function at(X){X?we(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function xt(X){X===void 0&&(X=i.TEXTURE0+O-1),Q!==X&&(i.activeTexture(X),Q=X)}function I(X,ge,Le){Le===void 0&&(Q===null?Le=i.TEXTURE0+O-1:Le=Q);let Ve=de[Le];Ve===void 0&&(Ve={type:void 0,texture:void 0},de[Le]=Ve),(Ve.type!==X||Ve.texture!==ge)&&(Q!==Le&&(i.activeTexture(Le),Q=Le),i.bindTexture(X,ge||Pe[X]),Ve.type=X,Ve.texture=ge)}function fe(){let X=de[Q];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Re(){try{i.compressedTexImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function ve(){try{i.compressedTexImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function xe(){try{i.texSubImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function ot(){try{i.compressedTexSubImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function yt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function D(){try{i.texStorage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function R(){try{i.texStorage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function ie(){try{i.texImage2D(...arguments)}catch(X){bt("WebGLState:",X)}}function He(){try{i.texImage3D(...arguments)}catch(X){bt("WebGLState:",X)}}function be(X){return d[X]!==void 0?d[X]:i.getParameter(X)}function Xe(X,ge){d[X]!==ge&&(i.pixelStorei(X,ge),d[X]=ge)}function $e(X){re.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),re.copy(X))}function ye(X){ce.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ce.copy(X))}function Ee(X,ge){let Le=l.get(ge);Le===void 0&&(Le=new WeakMap,l.set(ge,Le));let Ve=Le.get(X);Ve===void 0&&(Ve=i.getUniformBlockIndex(ge,X.name),i.uniformBlockBinding(ge,Ve,Ve),Le.set(X,Ve))}function Ye(X,ge,Le){let Ke=l.get(ge).get(X);c[Ke]!==Le&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ke,Le),c[Ke]=Le)}function lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},Q=null,de={},u={},c={},p=new WeakMap,m=[],x=null,g=!1,f=null,E=null,_=null,M=null,T=null,b=null,y=null,v=new Je(0,0,0),H=0,S=!1,U=null,F=null,G=null,Z=null,P=null,re.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:ke,bindFramebuffer:ut,getBoundFramebuffer:tt,drawBuffers:pt,useProgram:Oe,setBlending:le,setMaterial:ue,setFlipSided:te,setCullFace:me,setLineWidth:Te,setPolygonOffset:Ze,setScissorTest:at,activeTexture:xt,bindTexture:I,unbindTexture:fe,compressedTexImage2D:Re,compressedTexImage3D:ve,texImage2D:ie,texImage3D:He,pixelStorei:Xe,getParameter:be,updateUBOMapping:Ee,uniformBlockBinding:Ye,texStorage2D:D,texStorage3D:R,texSubImage2D:xe,texSubImage3D:Rt,compressedTexSubImage2D:ot,compressedTexSubImage3D:yt,scissor:$e,viewport:ye,reset:lt}}function FE(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Fe,h=new WeakMap,d=new Set,u,p=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(D,R){return g?new OffscreenCanvas(D,R):Qs("canvas")}function E(D,R,ie){let He=1,be=yt(D);if((be.width>ie||be.height>ie)&&(He=ie/Math.max(be.width,be.height)),He<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Xe=Math.floor(He*be.width),$e=Math.floor(He*be.height);u===void 0&&(u=f(Xe,$e));let ye=R?f(Xe,$e):u;return ye.width=Xe,ye.height=$e,ye.getContext("2d").drawImage(D,0,0,Xe,$e),vt("WebGLRenderer: Texture has been resized from ("+be.width+"x"+be.height+") to ("+Xe+"x"+$e+")."),ye}else return"data"in D&&vt("WebGLRenderer: Image in DataTexture is too big ("+be.width+"x"+be.height+")."),D;return D}function _(D){return D.type===Ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function M(D){i.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(D,R,ie,He,be,Xe=!1){if(D!==null){if(i[D]!==void 0)return i[D];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let $e;He&&($e=e.get("EXT_texture_norm16"),$e||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ye=R;if(R===i.RED&&(ie===i.FLOAT&&(ye=i.R32F),ie===i.HALF_FLOAT&&(ye=i.R16F),ie===i.UNSIGNED_BYTE&&(ye=i.R8),ie===i.UNSIGNED_SHORT&&$e&&(ye=$e.R16_EXT),ie===i.SHORT&&$e&&(ye=$e.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.R8UI),ie===i.UNSIGNED_SHORT&&(ye=i.R16UI),ie===i.UNSIGNED_INT&&(ye=i.R32UI),ie===i.BYTE&&(ye=i.R8I),ie===i.SHORT&&(ye=i.R16I),ie===i.INT&&(ye=i.R32I)),R===i.RG&&(ie===i.FLOAT&&(ye=i.RG32F),ie===i.HALF_FLOAT&&(ye=i.RG16F),ie===i.UNSIGNED_BYTE&&(ye=i.RG8),ie===i.UNSIGNED_SHORT&&$e&&(ye=$e.RG16_EXT),ie===i.SHORT&&$e&&(ye=$e.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.RG8UI),ie===i.UNSIGNED_SHORT&&(ye=i.RG16UI),ie===i.UNSIGNED_INT&&(ye=i.RG32UI),ie===i.BYTE&&(ye=i.RG8I),ie===i.SHORT&&(ye=i.RG16I),ie===i.INT&&(ye=i.RG32I)),R===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(ye=i.RGB16UI),ie===i.UNSIGNED_INT&&(ye=i.RGB32UI),ie===i.BYTE&&(ye=i.RGB8I),ie===i.SHORT&&(ye=i.RGB16I),ie===i.INT&&(ye=i.RGB32I)),R===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(ye=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(ye=i.RGBA16UI),ie===i.UNSIGNED_INT&&(ye=i.RGBA32UI),ie===i.BYTE&&(ye=i.RGBA8I),ie===i.SHORT&&(ye=i.RGBA16I),ie===i.INT&&(ye=i.RGBA32I)),R===i.RGB&&(ie===i.UNSIGNED_SHORT&&$e&&(ye=$e.RGB16_EXT),ie===i.SHORT&&$e&&(ye=$e.RGB16_SNORM_EXT),ie===i.UNSIGNED_INT_5_9_9_9_REV&&(ye=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(ye=i.R11F_G11F_B10F)),R===i.RGBA){let Ee=Xe?Jr:Ut.getTransfer(be);ie===i.FLOAT&&(ye=i.RGBA32F),ie===i.HALF_FLOAT&&(ye=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(ye=Ee===Zt?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT&&$e&&(ye=$e.RGBA16_EXT),ie===i.SHORT&&$e&&(ye=$e.RGBA16_SNORM_EXT),ie===i.UNSIGNED_SHORT_4_4_4_4&&(ye=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(ye=i.RGB5_A1)}return(ye===i.R16F||ye===i.R32F||ye===i.RG16F||ye===i.RG32F||ye===i.RGBA16F||ye===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ye}function y(D,R){let ie;return D?R===null||R===mi||R===ws?ie=i.DEPTH24_STENCIL8:R===Ln?ie=i.DEPTH32F_STENCIL8:R===Er&&(ie=i.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===mi||R===ws?ie=i.DEPTH_COMPONENT24:R===Ln?ie=i.DEPTH_COMPONENT32F:R===Er&&(ie=i.DEPTH_COMPONENT16),ie}function v(D,R){return _(D)===!0||D.isFramebufferTexture&&D.minFilter!==hn&&D.minFilter!==In?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function H(D){let R=new WeakRef(D);n.get(D).__ref=R,m.add(R),x.register(D,R,R)}function S(D){let R=n.get(D).__ref;R!==void 0&&(m.delete(R),x.unregister(R))}function U(D){G(D.target)}function F(D){Z(D.target)}function G(D){D.removeEventListener("dispose",U),S(D),O(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function Z(D){D.removeEventListener("dispose",F),S(D),k(D)}function P(){for(let D of m){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?Z(R):G(R))}m.clear(),d.clear()}function O(D){let R=n.get(D);if(R.__webglInit===void 0)return;let ie=D.source,He=p.get(ie);if(He){let be=He[R.__cacheKey];be.usedTimes--,be.usedTimes===0&&W(D),Object.keys(He).length===0&&p.delete(ie)}n.remove(D)}function W(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let ie=D.source,He=p.get(ie);delete He[R.__cacheKey],a.memory.textures--}function k(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ie=D.depthTexture;if(ie&&ie.renderTarget===D&&G(ie),D.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(R.__webglFramebuffer[be]))for(let Xe=0;Xe<R.__webglFramebuffer[be].length;Xe++)i.deleteFramebuffer(R.__webglFramebuffer[be][Xe]);else i.deleteFramebuffer(R.__webglFramebuffer[be]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[be])}else{if(Array.isArray(R.__webglFramebuffer))for(let be=0;be<R.__webglFramebuffer.length;be++)i.deleteFramebuffer(R.__webglFramebuffer[be]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let be=0;be<R.__webglColorRenderbuffer.length;be++)R.__webglColorRenderbuffer[be]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[be]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let He=D.textures;for(let be=0,Xe=He.length;be<Xe;be++){let $e=n.get(He[be]);$e.__webglTexture&&(i.deleteTexture($e.__webglTexture),a.memory.textures--),n.remove(He[be])}n.remove(D)}let Y=0;function Q(){Y=0}function de(){return Y}function _e(D){Y=D}function Ne(){let D=Y;return D>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,D}function re(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function ce(D,R){let ie=n.get(D);if(D.isVideoTexture&&Rt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ie.__version!==D.version){let He=D.image;if(He===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(He.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(ie,D,R);return}}else D.isExternalTexture&&(ie.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+R)}function Ce(D,R){let ie=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){le(ie,D,R);return}else D.isExternalTexture&&(ie.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+R)}function Pe(D,R){let ie=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ie.__version!==D.version){le(ie,D,R);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+R)}function we(D,R){let ie=n.get(D);if(D.version>0&&ie.__version!==D.version){ue(ie,D,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+R)}let ke={[Xn]:i.REPEAT,[Wn]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},ut={[hn]:i.NEAREST,[ml]:i.NEAREST_MIPMAP_NEAREST,[Hh]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Od]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},tt={[zd]:i.NEVER,[kh]:i.ALWAYS,[Vd]:i.LESS,[Uh]:i.LEQUAL,[Wd]:i.EQUAL,[Gh]:i.GEQUAL,[Xd]:i.GREATER,[Yd]:i.NOTEQUAL};function pt(D,R){let ie=R.magFilter,He=R.minFilter;if(R.type===Ln&&R.format!==Ti&&R.format!==Hi&&e.has("OES_texture_float_linear")===!1&&((ie!==hn||He!==hn&&He!==ml)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ie=hn,He=He!==hn&&He!==In&&R.mipmaps.length>0?ml:hn),i.texParameteri(D,i.TEXTURE_WRAP_S,ke[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,ke[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,ke[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,ut[ie]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,ut[He]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,tt[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===hn||R.minFilter!==Hh&&R.minFilter!==Ss||R.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let be=e.get("EXT_texture_filter_anisotropic");i.texParameterf(D,be.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Oe(D,R){let ie=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",U),H(R));let He=R.source,be=p.get(He);be===void 0&&(be={},p.set(He,be));let Xe=re(R);if(Xe!==D.__cacheKey){be[Xe]===void 0&&(be[Xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),be[Xe].usedTimes++;let $e=be[D.__cacheKey];$e!==void 0&&(be[D.__cacheKey].usedTimes--,$e.usedTimes===0&&W(R)),D.__cacheKey=Xe,D.__webglTexture=be[Xe].texture}return ie}function q(D,R,ie){return Math.floor(Math.floor(D/ie)/R)}function $(D,R,ie,He){let Xe=D.updateRanges;if(Xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ie,He,R.data);else{Xe.sort((lt,X)=>lt.start-X.start);let $e=0;for(let lt=1;lt<Xe.length;lt++){let X=Xe[$e],ge=Xe[lt],Le=X.start+X.count,Ve=q(ge.start,R.width,4),Ke=q(X.start,R.width,4);ge.start<=Le+1&&Ve===Ke&&q(ge.start+ge.count-1,R.width,4)===Ve?X.count=Math.max(X.count,ge.start+ge.count-X.start):(++$e,Xe[$e]=ge)}Xe.length=$e+1;let ye=t.getParameter(i.UNPACK_ROW_LENGTH),Ee=t.getParameter(i.UNPACK_SKIP_PIXELS),Ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let lt=0,X=Xe.length;lt<X;lt++){let ge=Xe[lt],Le=Math.floor(ge.start/4),Ve=Math.ceil(ge.count/4),Ke=Le%R.width,je=Math.floor(Le/R.width),Mt=Ve,De=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ke),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,Ke,je,Mt,De,ie,He,R.data)}D.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ye),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ye)}}function le(D,R,ie){let He=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(He=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(He=i.TEXTURE_3D);let be=Oe(D,R),Xe=R.source;t.bindTexture(He,D.__webglTexture,i.TEXTURE0+ie);let $e=n.get(Xe);if(Xe.version!==$e.__version||be===!0){if(t.activeTexture(i.TEXTURE0+ie),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let De=Ut.getPrimaries(Ut.workingColorSpace),It=R.colorSpace===Zi?null:Ut.getPrimaries(R.colorSpace),mt=R.colorSpace===Zi||De===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Ee=E(R.image,!1,s.maxTextureSize);Ee=ot(R,Ee);let Ye=r.convert(R.format,R.colorSpace),lt=r.convert(R.type),X=b(R.internalFormat,Ye,lt,R.normalized,R.colorSpace,R.isVideoTexture);pt(He,R);let ge,Le=R.mipmaps,Ve=R.isVideoTexture!==!0,Ke=$e.__version===void 0||be===!0,je=Xe.dataReady,Mt=v(R,Ee);if(R.isDepthTexture)X=y(R.format===Hi,R.type),Ke&&(Ve?t.texStorage2D(i.TEXTURE_2D,1,X,Ee.width,Ee.height):t.texImage2D(i.TEXTURE_2D,0,X,Ee.width,Ee.height,0,Ye,lt,null));else if(R.isDataTexture)if(Le.length>0){Ve&&Ke&&t.texStorage2D(i.TEXTURE_2D,Mt,X,Le[0].width,Le[0].height);for(let De=0,It=Le.length;De<It;De++)ge=Le[De],Ve?je&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ge.width,ge.height,Ye,lt,ge.data):t.texImage2D(i.TEXTURE_2D,De,X,ge.width,ge.height,0,Ye,lt,ge.data);R.generateMipmaps=!1}else Ve?(Ke&&t.texStorage2D(i.TEXTURE_2D,Mt,X,Ee.width,Ee.height),je&&$(R,Ee,Ye,lt)):t.texImage2D(i.TEXTURE_2D,0,X,Ee.width,Ee.height,0,Ye,lt,Ee.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ve&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,X,Le[0].width,Le[0].height,Ee.depth);for(let De=0,It=Le.length;De<It;De++)if(ge=Le[De],R.format!==xi)if(Ye!==null)if(Ve){if(je)if(R.layerUpdates.size>0){let mt=$h(ge.width,ge.height,R.format,R.type);for(let et of R.layerUpdates){let At=ge.data.subarray(et*mt/ge.data.BYTES_PER_ELEMENT,(et+1)*mt/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,et,ge.width,ge.height,1,Ye,At)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ge.width,ge.height,Ee.depth,Ye,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,De,X,ge.width,ge.height,Ee.depth,0,ge.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,De,0,0,0,ge.width,ge.height,Ee.depth,Ye,lt,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,De,X,ge.width,ge.height,Ee.depth,0,Ye,lt,ge.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ve&&Ke&&t.texStorage2D(i.TEXTURE_2D,Mt,X,Le[0].width,Le[0].height);for(let De=0,It=Le.length;De<It;De++)ge=Le[De],R.format!==xi?Ye!==null?Ve?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,De,0,0,ge.width,ge.height,Ye,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,De,X,ge.width,ge.height,0,ge.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?je&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,ge.width,ge.height,Ye,lt,ge.data):t.texImage2D(i.TEXTURE_2D,De,X,ge.width,ge.height,0,Ye,lt,ge.data)}else if(R.isDataArrayTexture)if(Ve){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,X,Ee.width,Ee.height,Ee.depth),je)if(R.layerUpdates.size>0){let De=$h(Ee.width,Ee.height,R.format,R.type);for(let It of R.layerUpdates){let mt=Ee.data.subarray(It*De/Ee.data.BYTES_PER_ELEMENT,(It+1)*De/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,It,Ee.width,Ee.height,1,Ye,lt,mt)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ye,lt,Ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,X,Ee.width,Ee.height,Ee.depth,0,Ye,lt,Ee.data);else if(R.isData3DTexture)Ve?(Ke&&t.texStorage3D(i.TEXTURE_3D,Mt,X,Ee.width,Ee.height,Ee.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,Ye,lt,Ee.data)):t.texImage3D(i.TEXTURE_3D,0,X,Ee.width,Ee.height,Ee.depth,0,Ye,lt,Ee.data);else if(R.isFramebufferTexture){if(Ke)if(Ve)t.texStorage2D(i.TEXTURE_2D,Mt,X,Ee.width,Ee.height);else{let De=Ee.width,It=Ee.height;for(let mt=0;mt<Mt;mt++)t.texImage2D(i.TEXTURE_2D,mt,X,De,It,0,Ye,lt,null),De>>=1,It>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let De=i.canvas;if(De.getAttribute("content")!=="drawable"&&De.setAttribute("content","drawable"),Ee.hasAttribute("drawable")||Ee.setAttribute("drawable",""),Ee.parentNode!==De){De.appendChild(Ee),d.add(R),De.onpaint=At=>{let an=At.changedElements;for(let On of d)an.includes(On.image)&&(On.needsUpdate=!0)},De.requestPaint();return}let It;try{It=De.getElementImageDefaultSize(Ee)}catch(At){if(At.name!=="InvalidStateError")throw At;De.requestPaint();return}let mt=Math.ceil(It.width),et=Math.ceil(It.height);if(mt===0||et===0)return;(Ke||D.__width!==mt||D.__height!==et)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,mt,et,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=mt,D.__height=et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Ee,{width:mt,height:et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ve&&Ke){let De=yt(Le[0]);t.texStorage2D(i.TEXTURE_2D,Mt,X,De.width,De.height)}for(let De=0,It=Le.length;De<It;De++)ge=Le[De],Ve?je&&t.texSubImage2D(i.TEXTURE_2D,De,0,0,Ye,lt,ge):t.texImage2D(i.TEXTURE_2D,De,X,Ye,lt,ge);R.generateMipmaps=!1}else if(Ve){if(Ke){let De=yt(Ee);t.texStorage2D(i.TEXTURE_2D,Mt,X,De.width,De.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ye,lt,Ee)}else t.texImage2D(i.TEXTURE_2D,0,X,Ye,lt,Ee);_(R)&&R.mipmapsAutoUpdate===!0&&M(He),$e.__version=Xe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function ue(D,R,ie){if(R.image.length!==6)return;let He=Oe(D,R),be=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ie);let Xe=n.get(be);if(be.version!==Xe.__version||He===!0){t.activeTexture(i.TEXTURE0+ie);let $e=Ut.getPrimaries(Ut.workingColorSpace),ye=R.colorSpace===Zi?null:Ut.getPrimaries(R.colorSpace),Ee=R.colorSpace===Zi||$e===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let Ye=R.isCompressedTexture||R.image[0].isCompressedTexture,lt=R.image[0]&&R.image[0].isDataTexture,X=[];for(let et=0;et<6;et++)!Ye&&!lt?X[et]=E(R.image[et],!0,s.maxCubemapSize):X[et]=lt?R.image[et].image:R.image[et],X[et]=ot(R,X[et]);let ge=X[0],Le=r.convert(R.format,R.colorSpace),Ve=r.convert(R.type),Ke=b(R.internalFormat,Le,Ve,R.normalized,R.colorSpace),je=R.isVideoTexture!==!0,Mt=Xe.__version===void 0||He===!0,De=be.dataReady,It=v(R,ge);pt(i.TEXTURE_CUBE_MAP,R);let mt;if(R.isDepthTexture){if(Ke=y(R.format===Hi,R.type),Mt)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ke,ge.width,ge.height);else for(let et=0;et<6;et++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ke,ge.width,ge.height,0,Le,Ve,null)}else if(Ye){je&&Mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,It,Ke,ge.width,ge.height);for(let et=0;et<6;et++){mt=X[et].mipmaps;for(let At=0;At<mt.length;At++){let an=mt[At];R.format!==xi?Le!==null?je?De&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,an.width,an.height,Le,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,Ke,an.width,an.height,0,an.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,0,0,an.width,an.height,Le,Ve,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At,Ke,an.width,an.height,0,Le,Ve,an.data)}}}else{if(mt=R.mipmaps,je&&Mt){mt.length>0&&It++;let et=yt(X[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,It,Ke,et.width,et.height)}for(let et=0;et<6;et++)if(lt){je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,X[et].width,X[et].height,Le,Ve,X[et].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ke,X[et].width,X[et].height,0,Le,Ve,X[et].data);for(let At=0;At<mt.length;At++){let On=mt[At].image[et].image;je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,On.width,On.height,Le,Ve,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,Ke,On.width,On.height,0,Le,Ve,On.data)}}else{je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Le,Ve,X[et]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Ke,Le,Ve,X[et]);for(let At=0;At<mt.length;At++){let an=mt[At];je?De&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,0,0,Le,Ve,an.image[et]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,At+1,Ke,Le,Ve,an.image[et])}}}_(R)&&R.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Xe.__version=be.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function te(D,R,ie,He,be,Xe){let $e=r.convert(ie.format,ie.colorSpace),ye=r.convert(ie.type),Ee=b(ie.internalFormat,$e,ye,ie.normalized,ie.colorSpace),Ye=n.get(R),lt=n.get(ie);if(lt.__renderTarget=R,!Ye.__hasExternalTextures){let X=Math.max(1,R.width>>Xe),ge=Math.max(1,R.height>>Xe);be===i.TEXTURE_3D||be===i.TEXTURE_2D_ARRAY?t.texImage3D(be,Xe,Ee,X,ge,R.depth,0,$e,ye,null):t.texImage2D(be,Xe,Ee,X,ge,0,$e,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,D),xe(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,He,be,lt.__webglTexture,0,ve(R)):(be===i.TEXTURE_2D||be>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&be<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,He,be,lt.__webglTexture,Xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(D,R,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let He=R.depthTexture,be=He&&He.isDepthTexture?He.type:null,Xe=y(R.stencilBuffer,be),$e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;xe(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(R),Xe,R.width,R.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(R),Xe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Xe,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$e,i.RENDERBUFFER,D)}else{let He=R.textures;for(let be=0;be<He.length;be++){let Xe=He[be],$e=r.convert(Xe.format,Xe.colorSpace),ye=r.convert(Xe.type),Ee=b(Xe.internalFormat,$e,ye,Xe.normalized,Xe.colorSpace);xe(R)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ve(R),Ee,R.width,R.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,ve(R),Ee,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Te(D,R,ie){let He=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let be=n.get(R.depthTexture);be.__renderTarget=R;let Xe=He?R.depthTexture.image[0]:R.depthTexture.image;(!be.__webglTexture||Xe.width!==R.width||Xe.height!==R.height)&&(Xe.width=R.width,Xe.height=R.height,R.depthTexture.needsUpdate=!0),He?we(R.depthTexture,0):ce(R.depthTexture,0);let $e=be.__webglTexture,ye=ve(R),Ee=He?i.TEXTURE_CUBE_MAP_POSITIVE_X+ie:i.TEXTURE_2D,Ye=R.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ti)xe(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ye,Ee,$e,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Ye,Ee,$e,0);else if(R.depthTexture.format===Hi)xe(R)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ye,Ee,$e,0,ye):i.framebufferTexture2D(i.FRAMEBUFFER,Ye,Ee,$e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(D){let R=n.get(D),ie=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let He=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),He){let be=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,He.removeEventListener("dispose",be)};He.addEventListener("dispose",be),R.__depthDisposeCallback=be}R.__boundDepthTexture=He}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(ie)for(let He=0;He<6;He++)Te(R.__webglFramebuffer[He],D,He);else D.texture.mipmaps.length>0?Te(R.__webglFramebuffer[0],D,0):Te(R.__webglFramebuffer,D,0);else if(ie){R.__webglDepthbuffer=[];for(let He=0;He<6;He++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[He]),R.__webglDepthbuffer[He]===void 0)R.__webglDepthbuffer[He]=i.createRenderbuffer(),me(R.__webglDepthbuffer[He],D,!1);else{let be=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=R.__webglDepthbuffer[He];i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Xe)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),me(R.__webglDepthbuffer,D,!1);else{let be=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Xe=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,Xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(D,R,ie){let He=n.get(D);R!==void 0&&te(He.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Ze(D)}function xt(D){let R=D.texture,ie=n.get(D),He=n.get(R);D.addEventListener("dispose",F),H(D);let be=D.textures,Xe=D.isWebGLCubeRenderTarget===!0,$e=be.length>1;if($e||(He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture()),He.__version=R.version,a.memory.textures++),Xe){ie.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(R.mipmaps.length>0){ie.__webglFramebuffer[ye]=[];for(let Ee=0;Ee<R.mipmaps.length;Ee++)ie.__webglFramebuffer[ye][Ee]=i.createFramebuffer()}else ie.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ie.__webglFramebuffer=[];for(let ye=0;ye<R.mipmaps.length;ye++)ie.__webglFramebuffer[ye]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if($e)for(let ye=0,Ee=be.length;ye<Ee;ye++){let Ye=n.get(be[ye]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&xe(D)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let ye=0;ye<be.length;ye++){let Ee=be[ye];ie.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[ye]);let Ye=r.convert(Ee.format,Ee.colorSpace),lt=r.convert(Ee.type),X=b(Ee.internalFormat,Ye,lt,Ee.normalized,Ee.colorSpace,D.isXRRenderTarget===!0),ge=ve(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,ge,X,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,ie.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),me(ie.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Xe){t.bindTexture(i.TEXTURE_CUBE_MAP,He.__webglTexture),pt(i.TEXTURE_CUBE_MAP,R);for(let ye=0;ye<6;ye++)if(R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)te(ie.__webglFramebuffer[ye][Ee],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ee);else te(ie.__webglFramebuffer[ye],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);_(R)?M(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if($e){for(let ye=0,Ee=be.length;ye<Ee;ye++){let Ye=be[ye],lt=n.get(Ye),X=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,lt.__webglTexture),pt(X,Ye),te(ie.__webglFramebuffer,D,Ye,i.COLOR_ATTACHMENT0+ye,X,0),_(Ye)&&M(X)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ye=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,He.__webglTexture),pt(ye,R),R.mipmaps.length>0)for(let Ee=0;Ee<R.mipmaps.length;Ee++)te(ie.__webglFramebuffer[Ee],D,R,i.COLOR_ATTACHMENT0,ye,Ee);else te(ie.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,ye,0);_(R)?M(ye):R.mipmaps.length>0&&i.texParameteri(ye,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Ze(D)}function I(D){let R=D.textures;for(let ie=0,He=R.length;ie<He;ie++){let be=R[ie];if(_(be)&&be.mipmapsAutoUpdate===!0){let Xe=T(D),$e=n.get(be).__webglTexture;t.bindTexture(Xe,$e),M(Xe),t.unbindTexture()}}}let fe=[];function Re(D){if(D.samples>0){if(xe(D)===!1){let R=D.textures,ie=D.width,He=D.height,be=i.COLOR_BUFFER_BIT,Xe=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$e=n.get(D),ye=R.length>1;if(ye)for(let Ye=0;Ye<R.length;Ye++)t.bindFramebuffer(i.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,$e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,$e.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let Ye=0;Ye<R.length;Ye++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(be|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(be|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$e.__webglColorRenderbuffer[Ye]);let lt=n.get(R[Ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,ie,He,0,0,ie,He,be,i.NEAREST),c===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ye),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&fe.push(Xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Ye=0;Ye<R.length;Ye++){t.bindFramebuffer(i.FRAMEBUFFER,$e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.RENDERBUFFER,$e.__webglColorRenderbuffer[Ye]);let lt=n.get(R[Ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,$e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ye,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,$e.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ve(D){return Math.min(s.maxSamples,D.samples)}function xe(D){let R=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Rt(D){let R=a.render.frame;h.get(D)!==R&&(h.set(D,R),D.update())}function ot(D,R){let ie=D.colorSpace,He=D.format,be=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ie!==$r&&ie!==Zi&&(Ut.getTransfer(ie)===Zt?(He!==xi||be!==Bn)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):bt("WebGLTextures: Unsupported texture color space:",ie)),R}function yt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=Ne,this.resetTextureUnits=Q,this.getTextureUnits=de,this.setTextureUnits=_e,this.setTexture2D=ce,this.setTexture2DArray=Ce,this.setTexture3D=Pe,this.setTextureCube=we,this.rebindTextures=at,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=te,this.useMultisampledRTT=xe,this.dispose=P}function OE(i,e){function t(n,s=Zi){let r,a=Ut.getTransfer(s);if(n===Bn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Lh)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Fh)return i.ALPHA;if(n===Oh)return i.RGB;if(n===xi)return i.RGBA;if(n===Ti)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===Ml)return i.RED_INTEGER;if(n===us)return i.RG;if(n===vl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===wa||n===Ra||n===Aa||n===Ca)if(a===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Tl||n===Sl||n===wl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rl||n===Al||n===Cl||n===Pl||n===Il||n===Pa||n===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Rl||n===Al)return a===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Cl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Il)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pa)return r.COMPRESSED_RG11_EAC;if(n===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ll||n===Dl||n===Nl||n===Bl||n===Fl||n===Ol||n===Ul||n===Gl||n===kl||n===zl||n===Vl||n===Wl||n===Xl||n===Yl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ll)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Dl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ol)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return a===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ql||n===Zl||n===$l)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ql)return a===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jl||n===Kl||n===Ia||n===Ql)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Jl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var UE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,GE=`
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

}`,ru=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ei({vertexShader:UE,fragmentShader:GE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new A(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,p=null,m=null,x=typeof XRWebGLBinding<"u",g=new ru,f={},E=t.getContextAttributes(),_=null,M=null,T=[],b=[],y=new Fe,v=null,H=null,S=new An;S.viewport=new Qt;let U=new An;U.viewport=new Qt;let F=[S,U],G=new pl,Z=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=T[re];return ce===void 0&&(ce=new tr,T[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=T[re];return ce===void 0&&(ce=new tr,T[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=T[re];return ce===void 0&&(ce=new tr,T[re]=ce),ce.getHandSpace()};function O(re){let ce=b.indexOf(re.inputSource);if(ce===-1)return;let Ce=T[ce];Ce!==void 0&&(Ce.update(re.inputSource,re.frame,l||a),Ce.dispatchEvent({type:re.type,data:re.inputSource}))}function W(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",k);for(let re=0;re<T.length;re++){let ce=b[re];ce!==null&&(b[re]=null,T[re].disconnect(ce))}Z=null,P=null,g.reset();for(let re in f)delete f[re];if(e.setRenderTarget(_),p=null,u=null,d=null,s=null,M=null,Ne.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(y.width,y.height,!1),H!==null){let re=H.camera;re.fov=H.fov,re.zoom=H.zoom,re.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",W),s.addEventListener("inputsourceschange",k),E.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Pe=null,we=null;E.depth&&(we=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=E.stencil?Hi:Ti,Pe=E.stencil?ws:mi);let ke={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new Yn(u.textureWidth,u.textureHeight,{format:xi,type:Bn,depthTexture:new Xi(u.textureWidth,u.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ce={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Yn(p.framebufferWidth,p.framebufferHeight,{format:xi,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ne.setContext(s),Ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(re){for(let ce=0;ce<re.removed.length;ce++){let Ce=re.removed[ce],Pe=b.indexOf(Ce);Pe>=0&&(b[Pe]=null,T[Pe].disconnect(Ce))}for(let ce=0;ce<re.added.length;ce++){let Ce=re.added[ce],Pe=b.indexOf(Ce);if(Pe===-1){for(let ke=0;ke<T.length;ke++)if(ke>=b.length){b.push(Ce),Pe=ke;break}else if(b[ke]===null){b[ke]=Ce,Pe=ke;break}if(Pe===-1)break}let we=T[Pe];we&&we.connect(Ce)}}function Y(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let ce=re.near,Ce=re.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(Ce=g.depthFar)),G.near=U.near=S.near=ce,G.far=U.far=S.far=Ce,(Z!==G.near||P!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Z=G.near,P=G.far),G.layers.mask=re.layers.mask|6,S.layers.mask=G.layers.mask&-5,U.layers.mask=G.layers.mask&-3;let Pe=re.parent,we=G.cameras;Y(G,Pe);for(let ke=0;ke<we.length;ke++)Y(we[ke],Pe);G.projectionMatrix.copy(S.projectionMatrix),G.projectionMatrixInverse.copy(S.projectionMatrixInverse),H===null&&re.isPerspectiveCamera&&(H={camera:re,fov:re.fov,zoom:re.zoom}),Q(re,G,Pe)};function Q(re,ce,Ce){Ce===null?re.matrix.copy(ce.matrixWorld):(re.matrix.copy(Ce.matrixWorld),re.matrix.invert(),re.matrix.multiply(ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=zo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(re){c=re,u!==null&&(u.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(re){return f[re]};let de=null;function _e(re,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){let Ce=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let Pe=!1;Ce.length!==G.cameras.length&&(G.cameras.length=0,Pe=!0);for(let tt=0;tt<Ce.length;tt++){let pt=Ce[tt],Oe=null;if(p!==null)Oe=p.getViewport(pt);else{let $=d.getViewSubImage(u,pt);Oe=$.viewport,tt===0&&(e.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(M))}let q=F[tt];q===void 0&&(q=new An,q.layers.enable(tt),q.viewport=new Qt,F[tt]=q),q.matrix.fromArray(pt.transform.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale),q.projectionMatrix.fromArray(pt.projectionMatrix),q.projectionMatrixInverse.copy(q.projectionMatrix).invert(),q.viewport.set(Oe.x,Oe.y,Oe.width,Oe.height),tt===0&&(G.matrix.copy(q.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pe===!0&&G.cameras.push(q)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let tt=d.getDepthInformation(Ce[0]);tt&&tt.isValid&&tt.texture&&g.init(tt,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),d=n.getBinding();for(let tt=0;tt<Ce.length;tt++){let pt=Ce[tt].camera;if(pt){let Oe=f[pt];Oe||(Oe=new ra,f[pt]=Oe);let q=d.getCameraImage(pt);Oe.sourceTexture=q}}}}for(let Ce=0;Ce<T.length;Ce++){let Pe=b[Ce],we=T[Ce];Pe!==null&&we!==void 0&&we.update(Pe,ce,l||a)}de&&de(re,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let Ne=new Af;Ne.setAnimationLoop(_e),this.setAnimationLoop=function(re){de=re},this.dispose=function(){}}},kE=new kt,Of=new St;Of.set(-1,0,0,0,1,0,0,0,1);function zE(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,Yh(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,_,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,M)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,E,_):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Hn&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Hn&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let E=e.get(f),_=E.envMap,M=E.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(kE.makeRotationFromEuler(M)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Of),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,E,_){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=_*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,t(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Hn&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){let E=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function VE(i,e,t,n){let s={},r={};function a(E,_){let M=_.program;n.uniformBlockBinding(E,M,s[E.id])}function o(E,_){let M=s[E.id];M===void 0&&(m(E),M=c(E),s[E.id]=M,E.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(E,T);let b=e.render.frame;r[E.id]!==b&&(l(E),r[E.id]=b)}function c(E){let _=i.createBuffer(),M=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function l(E){let _=s[E.id],M=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let b=0,y=M.length;b<y;b++){let v=M[b];if(Array.isArray(v))for(let H=0,S=v.length;H<S;H++)h(v[H],b,H,T);else h(v,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,_,M,T){if(u(E,_,M,T)===!0){let b=E.__offset,y=E.value;if(Array.isArray(y)){let v=0;for(let H=0;H<y.length;H++){let S=y[H],U=x(S,!0);d(S,E.__data,v),v+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,E.__data)}}function d(E,_,M){typeof E=="number"||typeof E=="boolean"?_[M]=E:E.isMatrix3?(_[M]=E.elements[0],_[M+1]=E.elements[1],_[M+2]=E.elements[2],_[M+3]=0,_[M+4]=E.elements[3],_[M+5]=E.elements[4],_[M+6]=E.elements[5],_[M+7]=0,_[M+8]=E.elements[6],_[M+9]=E.elements[7],_[M+10]=E.elements[8],_[M+11]=0):ArrayBuffer.isView(E)?_.set(E.subarray(0,_.length-M),M):E.toArray(_,M)}function u(E,_,M,T){let b=E.value,y=_+"_"+M;if(Array.isArray(b)){T[y]===void 0&&(T[y]=[]);let v=T[y],H=!1;for(let S=0;S<b.length;S++)p(b[S],v,S)===!0&&(H=!0);return H}return p(b,T,y)}function p(E,_,M){if(_[M]===void 0)return typeof E=="number"||typeof E=="boolean"?_[M]=E:ArrayBuffer.isView(E)?_[M]=E.slice():_[M]=E.clone(),!0;{let T=_[M];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return _[M]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(T.equals(E)===!1)return T.copy(E),!0}}return!1}function m(E){let _=E.uniforms,M=0,T=16;for(let y=0,v=_.length;y<v;y++){let H=Array.isArray(_[y])?_[y]:[_[y]];for(let S=0,U=H.length;S<U;S++){let F=H[S],G=Array.isArray(F.value)?F.value:[F.value],Z=Array.isArray(_[y])||Array.isArray(F.value),P=M;for(let W=0,k=G.length;W<k;W++){let Y=G[W],Q=x(Y,Z),de=M%T,_e=de%Q.boundary,Ne=de+_e;M+=_e,Ne!==0&&T-Ne<Q.storage&&(M+=T-Ne),W===0&&(P=M),M+=Q.storage}let O=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new O((M-P)/Float32Array.BYTES_PER_ELEMENT),F.__offset=P}}let b=M%T;return b>0&&(M+=T-b),E.__size=M,E.__cache={},this}function x(E,_){let M={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(M.boundary=4,M.storage=4):E.isVector2?(M.boundary=8,M.storage=8):E.isVector3||E.isColor?(M.boundary=16,M.storage=12):E.isVector4?(M.boundary=16,M.storage=16):E.isMatrix3?(M.boundary=16,M.storage=48):E.isMatrix4?(M.boundary=16,M.storage=64):E.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(M.boundary=16,M.storage=E.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",E),_===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(E){let _=E.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function f(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:f}}var WE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function XE(){return Li===null&&(Li=new ta(WE,16,16,us,gi),Li.name="DFG_LUT",Li.minFilter=In,Li.magFilter=In,Li.wrapS=Wn,Li.wrapT=Wn,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var ac=class{constructor(e={}){let{canvas:t=Zd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Bn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let x=p,g=new Set([bl,vl,Ml]),f=new Set([Bn,mi,Er,ws,xl,yl]),E=new Uint32Array(4),_=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,y=[],v=[],H=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let S=this,U=!1,F=null,G=null,Z=null,P=null;this._outputColorSpace=ln;let O=0,W=0,k=null,Y=-1,Q=null,de=new Qt,_e=new Qt,Ne=null,re=new Je(0),ce=0,Ce=t.width,Pe=t.height,we=1,ke=null,ut=null,tt=new Qt(0,0,Ce,Pe),pt=new Qt(0,0,Ce,Pe),Oe=!1,q=new ss,$=new Yo,le=!1,ue=!1,te=new kt,me=new V,Te=new Qt,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function xt(){return k===null?we:1}let I=n;function fe(w,z){return t.getContext(w,z)}let Re,ve,xe,Rt,ot,yt,D,R,ie,He,be,Xe,$e,ye,Ee,Ye,lt,X,ge,Le,Ve,Ke,je;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",It,!1),t.addEventListener("webglcontextrestored",mt,!1),t.addEventListener("webglcontextcreationerror",et,!1),I===null){let z="webgl2";if(I=fe(z,w),I===null)throw fe(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Mt()}catch(w){throw t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",et,!1),bt("WebGLRenderer: "+w.message),w}function Mt(){Re=new ny(I),Re.init(),Ve=new OE(I,Re),ve=new Xx(I,Re,e,Ve),xe=new BE(I,Re),ve.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),G=I.createFramebuffer(),Z=I.createFramebuffer(),P=I.createFramebuffer(),Rt=new ry(I),ot=new bE,yt=new FE(I,Re,xe,ot,ve,Ve,Rt),D=new ty(S),R=new sm(I),Ke=new Vx(I,R),ie=new iy(I,R,Rt,Ke),He=new oy(I,ie,R,Ke,Rt),X=new ay(I,ve,yt),Ee=new Yx(ot),be=new vE(S,D,Re,ve,Ke,Ee),Xe=new zE(S,ot),$e=new TE,ye=new PE(Re),lt=new zx(S,D,xe,He,m,c),Ye=new NE(S,He,ve),je=new VE(I,Rt,ve,xe),ge=new Wx(I,Re,Rt),Le=new sy(I,Re,Rt),Rt.programs=be.programs,S.capabilities=ve,S.extensions=Re,S.properties=ot,S.renderLists=$e,S.shadowMap=Ye,S.state=xe,S.info=Rt}x!==Bn&&(H=new cy(x,t.width,t.height,o,s,r));let De=new au(S,I);this.xr=De,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Re.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Re.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w===void 0||w===we||(we=w,this.setSize(Ce,Pe,!1))},this.getSize=function(w){return w.set(Ce,Pe)},this.setSize=function(w,z,se=!0){if(De.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=w,Pe=z,t.width=Math.floor(w*we),t.height=Math.floor(z*we),se===!0&&(t.style.width=w+"px",t.style.height=z+"px"),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Ce*we,Pe*we).floor()},this.setDrawingBufferSize=function(w,z,se){Ce=w,Pe=z,we=se,t.width=Math.floor(w*se),t.height=Math.floor(z*se),H!==null&&H.setSize(t.width,t.height),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(x===Bn){bt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(de)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,z,se,j){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,z,se,j),xe.viewport(de.copy(tt).multiplyScalar(xt()).round())},this.getScissor=function(w){return w.copy(pt)},this.setScissor=function(w,z,se,j){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,z,se,j),xe.scissor(_e.copy(pt).multiplyScalar(xt()).round())},this.getScissorTest=function(){return Oe},this.setScissorTest=function(w){xe.setScissorTest(Oe=w)},this.setOpaqueSort=function(w){ke=w},this.setTransparentSort=function(w){ut=w},this.getClearColor=function(w){return w.copy(lt.getClearColor())},this.setClearColor=function(){lt.setClearColor(...arguments)},this.getClearAlpha=function(){return lt.getClearAlpha()},this.setClearAlpha=function(){lt.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,se=!0){let j=0;if(w){let J=!1;if(k!==null){let Ue=k.texture.format;J=g.has(Ue)}if(J){let Ue=k.texture.type,it=f.has(Ue),qe=lt.getClearColor(),Qe=lt.getClearAlpha(),ct=qe.r,gt=qe.g,Ht=qe.b;it?(E[0]=ct,E[1]=gt,E[2]=Ht,E[3]=Qe,I.clearBufferuiv(I.COLOR,0,E)):(_[0]=ct,_[1]=gt,_[2]=Ht,_[3]=Qe,I.clearBufferiv(I.COLOR,0,_))}else j|=I.COLOR_BUFFER_BIT}z&&(j|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(j|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&I.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",It,!1),t.removeEventListener("webglcontextrestored",mt,!1),t.removeEventListener("webglcontextcreationerror",et,!1),H!==null&&H.dispose(),lt.dispose(),$e.dispose(),ye.dispose(),yt.dispose(),ot.dispose(),D.dispose(),He.dispose(),ie.dispose(),Ke.dispose(),je.dispose(),be.dispose(),De.dispose(),De.removeEventListener("sessionstart",C),De.removeEventListener("sessionend",ee),he.stop()};function It(w){w.preventDefault(),Vh("WebGLRenderer: Context Lost."),U=!0}function mt(){Vh("WebGLRenderer: Context Restored."),U=!1;let w=Rt.autoReset,z=Ye.enabled,se=Ye.autoUpdate,j=Ye.needsUpdate,J=Ye.type;Mt(),Rt.autoReset=w,Ye.enabled=z,Ye.autoUpdate=se,Ye.needsUpdate=j,Ye.type=J}function et(w){bt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function At(w){let z=w.target;z.removeEventListener("dispose",At),an(z)}function an(w){On(w),ot.remove(w)}function On(w){let z=ot.get(w).programs;z!==void 0&&(z.forEach(function(se){be.releaseProgram(se)}),(w.isShaderMaterial||w.isNodeMaterial)&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,se,j,J,Ue){z===null&&(z=Ze);let it=J.isMesh&&J.matrixWorld.determinantAffine()<0,qe=ae(w,z,se,j,J);xe.setMaterial(j,it);let Qe=se.index,ct=1;if(j.wireframe===!0){if(Qe=ie.getWireframeAttribute(se),Qe===void 0)return;ct=2}let gt=se.drawRange,Ht=se.attributes.position,st=gt.start*ct,Dt=(gt.start+gt.count)*ct;Ue!==null&&(st=Math.max(st,Ue.start*ct),Dt=Math.min(Dt,(Ue.start+Ue.count)*ct)),Qe!==null?(st=Math.max(st,0),Dt=Math.min(Dt,Qe.count)):Ht!=null&&(st=Math.max(st,0),Dt=Math.min(Dt,Ht.count));let on=Dt-st;if(on<0||on===1/0)return;Ke.setup(J,j,qe,se,Qe);let Jt,$t=ge;if(Qe!==null&&(Jt=R.get(Qe),$t=Le,$t.setIndex(Jt)),J.isMesh)j.wireframe===!0?(xe.setLineWidth(j.wireframeLinewidth*xt()),$t.setMode(I.LINES)):$t.setMode(I.TRIANGLES);else if(J.isLine){let mn=j.linewidth;mn===void 0&&(mn=1),xe.setLineWidth(mn*xt()),J.isLineSegments?$t.setMode(I.LINES):J.isLineLoop?$t.setMode(I.LINE_LOOP):$t.setMode(I.LINE_STRIP)}else J.isPoints?$t.setMode(I.POINTS):J.isSprite&&$t.setMode(I.TRIANGLES);if(J.isBatchedMesh)if(Re.get("WEBGL_multi_draw"))$t.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let mn=J._multiDrawStarts,ht=J._multiDrawCounts,dn=J._multiDrawCount,Ot=Qe?R.get(Qe).bytesPerElement:1,si=ot.get(j).currentProgram.getUniforms();for(let Sn=0;Sn<dn;Sn++)si.setValue(I,"_gl_DrawID",Sn),$t.render(mn[Sn]/Ot,ht[Sn])}else if(J.isInstancedMesh)$t.renderInstances(st,on,J.count);else if(se.isInstancedBufferGeometry){let mn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,ht=Math.min(se.instanceCount,mn);$t.renderInstances(st,on,ht)}else $t.render(st,on)};function Wa(w,z,se,j){F!==null&&w.isNodeMaterial&&F.setObject(j,w),le===!0&&Ee.setState(w,se,!1),w.transparent===!0&&w.side===Nt&&w.forceSinglePass===!1?(w.side=Hn,w.needsUpdate=!0,qt(w,z,j),w.side=cs,w.needsUpdate=!0,qt(w,z,j),w.side=Nt):qt(w,z,j)}this.compile=function(w,z,se=null){se===null&&(se=w),F!==null&&F.renderStart(w,z,se),b=ye.get(se),b.init(z),v.push(b),se.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),w!==se&&w.traverseVisible(function(J){J.isLight&&J.layers.test(z.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),ue=this.localClippingEnabled,le=Ee.init(this.clippingPlanes,ue),le===!0&&Ee.setGlobalState(this.clippingPlanes,z),F!==null&&Ye.render(b.state.shadowsArray,se,z);let j=new Set;return w.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ue=J.material;if(Ue)if(Array.isArray(Ue))for(let it=0;it<Ue.length;it++){let qe=Ue[it];Wa(qe,se,z,J),j.add(qe)}else Wa(Ue,se,z,J),j.add(Ue)}),b=v.pop(),F!==null&&F.renderEnd(),j},this.compileAsync=function(w,z,se=null){let j=this.compile(w,z,se);return new Promise(J=>{function Ue(){if(j.forEach(function(it){let Qe=ot.get(it).currentProgram;(Qe===void 0||Qe.isReady())&&j.delete(it)}),j.size===0){J(w);return}setTimeout(Ue,10)}Re.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Ls=null;function N(w){Ls&&Ls(w)}function C(){he.stop()}function ee(){he.start()}let he=new Af;he.setAnimationLoop(N),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(w){Ls=w,De.setAnimationLoop(w),w===null?he.stop():he.start()},De.addEventListener("sessionstart",C),De.addEventListener("sessionend",ee),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){bt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(w,z);let se=De.enabled===!0&&De.isPresenting===!0,j=H!==null&&(k===null||se)&&H.begin(S,k);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(De.cameraAutoUpdate===!0&&De.updateCamera(z),z=De.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,z,k),b=ye.get(w,v.length),b.init(z),b.state.textureUnits=yt.getTextureUnits(),v.push(b),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?$.setFromArrayCamera(z):q.setFromProjectionMatrix(te,Qn,z.reversedDepth),ue=this.localClippingEnabled,le=Ee.init(this.clippingPlanes,ue),T=$e.get(w,y.length),T.init(),y.push(T),this.info.render.frame++,De.enabled===!0&&De.isPresenting===!0){let it=S.xr.getDepthSensingMesh();it!==null&&Ie(it,z,-1/0,S.sortObjects)}Ie(w,z,0,S.sortObjects),T.finish(),F!==null&&F.updateLights(b.state.lightsArray),S.sortObjects===!0&&T.sort(ke,ut),at=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,at&&lt.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),le===!0&&Ee.beginShadows();let J=b.state.shadowsArray;if(Ye.render(J,w,z),le===!0&&Ee.endShadows(),(j&&H.hasRenderPass())===!1){let it=T.opaque,qe=T.transmissive;if(b.setupLights(),z.isArrayCamera){let Qe=z.cameras;if(qe.length>0)for(let ct=0,gt=Qe.length;ct<gt;ct++){let Ht=Qe[ct];oe(it,qe,w,Ht)}at&&lt.render(w);for(let ct=0,gt=Qe.length;ct<gt;ct++){let Ht=Qe[ct];dt(T,w,Ht,Ht.viewport)}}else qe.length>0&&oe(it,qe,w,z),at&&lt.render(w),dt(T,w,z)}k!==null&&W===0&&(yt.updateMultisampleRenderTarget(k),yt.updateRenderTargetMipmap(k)),j&&H.end(S),w.isScene===!0&&w.onAfterRender(S,w,z),Ke.resetDefaultState(),Y=-1,Q=null,v.pop(),v.length>0?(b=v[v.length-1],yt.setTextureUnits(b.state.textureUnits),le===!0&&Ee.setGlobalState(S.clippingPlanes,b.state.camera)):b=null,y.pop(),y.length>0?T=y[y.length-1]:T=null,F!==null&&F.renderEnd()};function Ie(w,z,se,j){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)se=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)b.pushLight(w),w.castShadow&&b.pushShadow(w);else if(w.isSprite){let it=z.isArrayCamera?$:q;if(!w.frustumCulled||w.intersectsFrustum(it)){j&&Te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(te);let qe=He.update(w),Qe=w.material;Qe.visible&&T.push(w,qe,Qe,se,Te.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let it=z.isArrayCamera?$:q;if(!w.frustumCulled||w.intersectsFrustum(it)){let qe=He.update(w),Qe=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Te.copy(w.boundingSphere.center)):(qe.boundingSphere===null&&qe.computeBoundingSphere(),Te.copy(qe.boundingSphere.center)),Te.applyMatrix4(w.matrixWorld).applyMatrix4(te)),Array.isArray(Qe)){let ct=qe.groups;for(let gt=0,Ht=ct.length;gt<Ht;gt++){let st=ct[gt],Dt=Qe[st.materialIndex];Dt&&Dt.visible&&T.push(w,qe,Dt,se,Te.z,st,z)}}else Qe.visible&&T.push(w,qe,Qe,se,Te.z,null,z)}}}let Ue=w.children;for(let it=0,qe=Ue.length;it<qe;it++)Ie(Ue[it],z,se,j)}function dt(w,z,se,j){let{opaque:J,transmissive:Ue,transparent:it}=w;b.setupLightsView(se),le===!0&&Ee.setGlobalState(S.clippingPlanes,se),j&&xe.viewport(de.copy(j)),J.length>0&&Ct(J,z,se),Ue.length>0&&Ct(Ue,z,se),it.length>0&&Ct(it,z,se),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function oe(w,z,se,j){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){let st=Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Yn(1,1,{generateMipmaps:!0,type:st?gi:Bn,minFilter:Ss,samples:Math.max(4,ve.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let Ue=b.state.transmissionRenderTarget[j.id],it=j.viewport||de;Ue.setSize(it.z*S.transmissionResolutionScale,it.w*S.transmissionResolutionScale);let qe=S.getRenderTarget(),Qe=S.getActiveCubeFace(),ct=S.getActiveMipmapLevel();S.setRenderTarget(Ue),S.getClearColor(re),ce=S.getClearAlpha(),ce<1&&S.setClearColor(16777215,.5),S.clear(),at&&lt.render(se);let gt=S.toneMapping;S.toneMapping=Ii;let Ht=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),le===!0&&Ee.setGlobalState(S.clippingPlanes,j),Ct(w,se,j),yt.updateMultisampleRenderTarget(Ue),yt.updateRenderTargetMipmap(Ue),Re.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Dt=0,on=z.length;Dt<on;Dt++){let Jt=z[Dt],{object:$t,geometry:mn,material:ht,group:dn}=Jt;if(ht.side===Nt&&$t.layers.test(j.layers)){let Ot=ht.side;ht.side=Hn,ht.needsUpdate=!0,Vt($t,se,j,mn,ht,dn),ht.side=Ot,ht.needsUpdate=!0,st=!0}}st===!0&&(yt.updateMultisampleRenderTarget(Ue),yt.updateRenderTargetMipmap(Ue))}S.setRenderTarget(qe,Qe,ct),S.setClearColor(re,ce),Ht!==void 0&&(j.viewport=Ht),S.toneMapping=gt}function Ct(w,z,se){let j=z.isScene===!0?z.overrideMaterial:null;for(let J=0,Ue=w.length;J<Ue;J++){let it=w[J],{object:qe,geometry:Qe,group:ct}=it,gt=it.material;gt.allowOverride===!0&&j!==null&&(gt=j),qe.layers.test(se.layers)&&Vt(qe,z,se,Qe,gt,ct)}}function Vt(w,z,se,j,J,Ue){F!==null&&J.isNodeMaterial&&F.setObject(w,J),w.onBeforeRender(S,z,se,j,J,Ue),w.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),J.onBeforeRender(S,z,se,j,w,Ue),J.transparent===!0&&J.side===Nt&&J.forceSinglePass===!1?(J.side=Hn,J.needsUpdate=!0,S.renderBufferDirect(se,z,j,J,w,Ue),J.side=cs,J.needsUpdate=!0,S.renderBufferDirect(se,z,j,J,w,Ue),J.side=Nt):S.renderBufferDirect(se,z,j,J,w,Ue),w.onAfterRender(S,z,se,j,J,Ue)}function Yt(w){let z=0;for(let se of w)se.texture!==null&&z++;return z}function qt(w,z,se){z.isScene!==!0&&(z=Ze);let j=ot.get(w),J=b.state.lights,Ue=b.state.shadowsArray,it=J.state.version,qe=be.getParameters(w,J.state,Ue,z,se,b.state.lightProbeGridArray),Qe=be.getProgramCacheKey(qe),ct=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,j.fog=z.fog;let gt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=D.get(w.envMap||j.environment,gt),j.envMapRotation=j.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,ct===void 0&&(w.addEventListener("dispose",At),ct=new Map,j.programs=ct,j.programVariants=new Map);let Ht=ct.get(Qe);if(Ht!==void 0){if(j.currentProgram===Ht&&j.lightsStateVersion===it)return Ae(w,qe),Ht}else qe.uniforms=be.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,se,qe),w.onBeforeCompile(qe,S),Ht=be.acquireProgram(qe,Qe),ct.set(Qe,Ht),j.uniforms=qe.uniforms;let st=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(st.clippingPlanes=Ee.uniform),Ae(w,qe),j.needsLights=ze(w),j.lightsStateVersion=it,j.needsLights&&(st.ambientLightColor.value=J.state.ambient,st.sunLights.value=J.state.sun,st.sunLightShadows.value=J.state.sunShadow,st.directionalLights.value=J.state.directional,st.directionalLightShadows.value=J.state.directionalShadow,st.spotLights.value=J.state.spot,st.spotLightShadows.value=J.state.spotShadow,st.rectAreaLights.value=J.state.rectArea,st.ltc_1.value=J.state.rectAreaLTC1,st.ltc_2.value=J.state.rectAreaLTC2,st.pointLights.value=J.state.point,st.pointLightShadows.value=J.state.pointShadow,st.hemisphereLights.value=J.state.hemi,st.sunShadowMatrix.value=J.state.sunShadowMatrix,st.sunShadowCascade.value=J.state.sunShadowCascade,st.directionalShadowMatrix.value=J.state.directionalShadowMatrix,st.spotLightMatrix.value=J.state.spotLightMatrix,st.spotLightMap.value=J.state.spotLightMap,st.pointShadowMatrix.value=J.state.pointShadowMatrix),j.numLightProbeGrids=Yt(b.state.lightProbeGridArray),j.currentProgram=Ht,j.uniformsList=null,Ht}function B(w,z,se,j,J){let Ue=ot.get(w),it=Ue.currentProgram.id+","+j+","+J,qe=Ue.programVariants.get(it);return qe===void 0?(qe=qt(w,z,se),Ue.programVariants.set(it,qe)):(Ue.currentProgram=qe,Ue.uniformsList=null,Ue.outputColorSpace=j,Ue.toneMapping=J),qe}function L(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=vr.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Ae(w,z){let se=ot.get(w);se.outputColorSpace=z.outputColorSpace,se.batching=z.batching,se.batchingColor=z.batchingColor,se.instancing=z.instancing,se.instancingColor=z.instancingColor,se.instancingMorph=z.instancingMorph,se.skinning=z.skinning,se.morphTargets=z.morphTargets,se.morphNormals=z.morphNormals,se.morphColors=z.morphColors,se.morphTargetsCount=z.morphTargetsCount,se.numClippingPlanes=z.numClippingPlanes,se.numIntersection=z.numClipIntersection,se.vertexAlphas=z.vertexAlphas,se.vertexTangents=z.vertexTangents,se.toneMapping=z.toneMapping}function ae(w,z,se,j,J){z.isScene!==!0&&(z=Ze),yt.resetTextureUnits();let Ue=z.fog,it=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?z.environment:null,qe=k===null?S.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ut.workingColorSpace,Qe=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ct=D.get(j.envMap||it,Qe),gt=j.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Ht=!!se.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),st=!!se.morphAttributes.position,Dt=!!se.morphAttributes.normal,on=!!se.morphAttributes.color,Jt=Ii;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Jt=S.toneMapping);let $t=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,mn=$t!==void 0?$t.length:0,ht=ot.get(j),dn=b.state.lights;if(le===!0&&(ue===!0||w!==Q)){let sn=w===Q&&j.id===Y;Ee.setState(j,w,sn)}let Ot=!1,si=!1;j.version===ht.__version?ht.needsLights&&ht.lightsStateVersion!==dn.state.version||J.isBatchedMesh&&ht.batching===!1||!J.isBatchedMesh&&ht.batching===!0||J.isBatchedMesh&&ht.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ht.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ht.instancing===!1||!J.isInstancedMesh&&ht.instancing===!0||J.isSkinnedMesh&&ht.skinning===!1||!J.isSkinnedMesh&&ht.skinning===!0||J.isInstancedMesh&&ht.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ht.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ht.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ht.instancingMorph===!1&&J.morphTexture!==null||ht.envMap!==ct||j.fog===!0&&ht.fog!==Ue||ht.numClippingPlanes!==void 0&&(ht.numClippingPlanes!==Ee.numPlanes||ht.numIntersection!==Ee.numIntersection)||ht.vertexAlphas!==gt||ht.vertexTangents!==Ht||ht.morphTargets!==st||ht.morphNormals!==Dt||ht.morphColors!==on||ht.morphTargetsCount!==mn||ht.numLightProbeGrids!==Yt(b.state.lightProbeGridArray)?Ot=!0:(ht.outputColorSpace!==qe||ht.toneMapping!==Jt)&&(si=!0):(Ot=!0,ht.__version=j.version);let Sn=ht.currentProgram;(Ot===!0||si===!0)&&(Sn=si===!0?B(j,z,J,qe,Jt):qt(j,z,J),F&&j.isNodeMaterial&&F.onUpdateProgram(j,Sn,ht));let Xa=!1,Qi=!1,fs=!1,Wt=Sn.getUniforms(),_n=ht.uniforms;if(xe.useProgram(Sn.program)&&(Xa=!0,Qi=!0,fs=!0),j.id!==Y&&(Y=j.id,Qi=!0),Xa||Q!==w){xe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Wt.setValue(I,"projectionMatrix",w.projectionMatrix),Wt.setValue(I,"viewMatrix",w.matrixWorldInverse);let Mn=Wt.map.cameraPosition;Mn!==void 0&&Mn.setValue(I,me.setFromMatrixPosition(w.matrixWorld)),ve.logarithmicDepthBuffer&&Wt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Wt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),Q!==w&&(Q=w,Qi=!0,fs=!0)}if(ht.needsLights&&(dn.state.sunShadowMap.length>0&&Wt.setValue(I,"sunShadowMap",dn.state.sunShadowMap,yt),dn.state.directionalShadowMap.length>0&&Wt.setValue(I,"directionalShadowMap",dn.state.directionalShadowMap,yt),dn.state.spotShadowMap.length>0&&Wt.setValue(I,"spotShadowMap",dn.state.spotShadowMap,yt),dn.state.pointShadowMap.length>0&&Wt.setValue(I,"pointShadowMap",dn.state.pointShadowMap,yt)),J.isSkinnedMesh){Wt.setOptional(I,J,"bindMatrix"),Wt.setOptional(I,J,"bindMatrixInverse");let sn=J.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Wt.setValue(I,"boneTexture",sn.boneTexture,yt))}J.isBatchedMesh&&(Wt.setOptional(I,J,"batchingTexture"),Wt.setValue(I,"batchingTexture",J._matricesTexture,yt),Wt.setOptional(I,J,"batchingIdTexture"),Wt.setValue(I,"batchingIdTexture",J._indirectTexture,yt),Wt.setOptional(I,J,"batchingColorTexture"),J._colorsTexture!==null&&Wt.setValue(I,"batchingColorTexture",J._colorsTexture,yt));let ri=se.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&X.update(J,se,Sn),(Qi||ht.receiveShadow!==J.receiveShadow)&&(ht.receiveShadow=J.receiveShadow,Wt.setValue(I,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&z.environment!==null&&(_n.envMapIntensity.value=z.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=XE()),Qi){if(Wt.setValue(I,"toneMappingExposure",S.toneMappingExposure),ht.needsLights&&K(_n,fs),Ue&&j.fog===!0&&Xe.refreshFogUniforms(_n,Ue),Xe.refreshMaterialUniforms(_n,j,we,Pe,b.state.transmissionRenderTarget[w.id]),ht.needsLights&&ht.numLightProbeGrids>0){let sn=M,Mn=0;for(let Mi of b.state.lightProbeGridArray)Mi.texture!==null&&(sn.textures[Mn]=Mi.texture,sn.min[Mn]=Mi.boundingBox.min,sn.max[Mn]=Mi.boundingBox.max,sn.resolution[Mn]=Mi.resolution,sn.intensity[Mn]=Mi.intensity,Mn++);for(let Mi in sn)sn[Mi].length=Mn;_n.probesSH.value=sn.textures,_n.probesMin.value=sn.min,_n.probesMax.value=sn.max,_n.probesResolution.value=sn.resolution,_n.probesIntensity.value=sn.intensity}vr.upload(I,L(ht),_n,yt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(vr.upload(I,L(ht),_n,yt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Wt.setValue(I,"center",J.center),Wt.setValue(I,"modelViewMatrix",J.modelViewMatrix),Wt.setValue(I,"normalMatrix",J.normalMatrix),Wt.setValue(I,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let sn=j.uniformsGroups;for(let Mn=0,Mi=sn.length;Mn<Mi;Mn++){let vu=sn[Mn];je.update(vu,Sn),je.bind(vu,Sn)}}return Sn}function K(w,z){w.ambientLightColor.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function ze(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(w,z,se){let j=ot.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ot.get(w.texture).__webglTexture=z,ot.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:se,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let se=ot.get(w);se.__webglFramebuffer=z,se.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,se=0){k=w,O=z,W=se;let j=null,J=!1,Ue=!1;if(w){let qe=ot.get(w);if(qe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(I.FRAMEBUFFER,qe.__webglFramebuffer),de.copy(w.viewport),_e.copy(w.scissor),Ne=w.scissorTest,xe.viewport(de),xe.scissor(_e),xe.setScissorTest(Ne),Y=-1;return}else if(qe.__webglFramebuffer===void 0)yt.setupRenderTarget(w);else if(qe.__hasExternalTextures)yt.rebindTextures(w,ot.get(w.texture).__webglTexture,ot.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let gt=w.depthTexture;if(qe.__boundDepthTexture!==gt){if(gt!==null&&ot.has(gt)&&(w.width!==gt.image.width||w.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");yt.setupDepthRenderbuffer(w)}}let Qe=w.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Ue=!0);let ct=ot.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(ct[z])?j=ct[z][se]:j=ct[z],J=!0):w.samples>0&&yt.useMultisampledRTT(w)===!1?j=ot.get(w).__webglMultisampledFramebuffer:Array.isArray(ct)?j=ct[se]:j=ct,de.copy(w.viewport),_e.copy(w.scissor),Ne=w.scissorTest}else de.copy(tt).multiplyScalar(we).round(),_e.copy(pt).multiplyScalar(we).round(),Ne=Oe;if(se!==0&&(j=G),xe.bindFramebuffer(I.FRAMEBUFFER,j)&&xe.drawBuffers(w,j),xe.viewport(de),xe.scissor(_e),xe.setScissorTest(Ne),J){let qe=ot.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,qe.__webglTexture,se)}else if(Ue){let qe=z;for(let Qe=0;Qe<w.textures.length;Qe++){let ct=ot.get(w.textures[Qe]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Qe,ct.__webglTexture,se,qe)}}else if(w!==null&&se!==0){let qe=ot.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,qe.__webglTexture,se)}Y=-1};function Gt(w){let z=ot.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=ve.textureFormatReadable(w.format),z.__typeReadable=ve.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,se,j,J,Ue,it,qe=0){if(!(w&&w.isWebGLRenderTarget)){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qe=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&it!==void 0&&(Qe=Qe[it]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe){let ct=xe.getBoundFramebuffer(I.READ_FRAMEBUFFER);xe.bindFramebuffer(I.READ_FRAMEBUFFER,Qe);try{let gt=w.textures[qe],Ht=gt.format,st=gt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+qe);let Dt=Gt(gt);if(Dt.__formatReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){bt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-j&&se>=0&&se<=w.height-J&&I.readPixels(z,se,j,J,Ve.convert(Ht),Ve.convert(st),Ue)}finally{xe.bindFramebuffer(I.READ_FRAMEBUFFER,ct)}}},this.readRenderTargetPixelsAsync=async function(w,z,se,j,J,Ue,it,qe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qe=ot.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&it!==void 0&&(Qe=Qe[it]),Array.isArray(Qe)&&(Qe=Qe[0]),Qe)if(z>=0&&z<=w.width-j&&se>=0&&se<=w.height-J){let ct=xe.getBoundFramebuffer(I.READ_FRAMEBUFFER);xe.bindFramebuffer(I.READ_FRAMEBUFFER,Qe);let gt=w.textures[qe],Ht=gt.format,st=gt.type;w.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+qe);let Dt=Gt(gt);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let on=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,on),I.bufferData(I.PIXEL_PACK_BUFFER,Ue.byteLength,I.STREAM_READ),I.readPixels(z,se,j,J,Ve.convert(Ht),Ve.convert(st),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),xe.bindFramebuffer(I.READ_FRAMEBUFFER,ct);let Jt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Jd(I,Jt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,on),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ue),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(on),I.deleteSync(Jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,se=0){let j=Math.pow(2,-se),J=Math.floor(w.image.width*j),Ue=Math.floor(w.image.height*j),it=z!==null?z.x:0,qe=z!==null?z.y:0;yt.setTexture2D(w,0),xe.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,se,0,0,it,qe,J,Ue),xe.unbindTexture()},this.copyTextureToTexture=function(w,z,se=null,j=null,J=0,Ue=0){let it,qe,Qe,ct,gt,Ht,st,Dt,on,Jt=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(se!==null)it=se.max.x-se.min.x,qe=se.max.y-se.min.y,Qe=se.isBox3?se.max.z-se.min.z:1,ct=se.min.x,gt=se.min.y,Ht=se.isBox3?se.min.z:0;else{let Wt=Math.pow(2,-J);it=Math.floor(w.width*Wt),qe=Math.floor(w.height*Wt),w.isDataArrayTexture?Qe=Jt.depth:w.isData3DTexture?Qe=Math.floor(Jt.depth*Wt):Qe=1,ct=0,gt=0,Ht=0}j!==null?(st=j.x,Dt=j.y,on=j.z):(st=0,Dt=0,on=0);let $t=Ve.convert(z.format),mn=Ve.convert(z.type),ht;z.isData3DTexture?(yt.setTexture3D(z,0),ht=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(yt.setTexture2DArray(z,0),ht=I.TEXTURE_2D_ARRAY):(yt.setTexture2D(z,0),ht=I.TEXTURE_2D),xe.activeTexture(I.TEXTURE0),xe.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),xe.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),xe.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let dn=xe.getParameter(I.UNPACK_ROW_LENGTH),Ot=xe.getParameter(I.UNPACK_IMAGE_HEIGHT),si=xe.getParameter(I.UNPACK_SKIP_PIXELS),Sn=xe.getParameter(I.UNPACK_SKIP_ROWS),Xa=xe.getParameter(I.UNPACK_SKIP_IMAGES);xe.pixelStorei(I.UNPACK_ROW_LENGTH,Jt.width),xe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Jt.height),xe.pixelStorei(I.UNPACK_SKIP_PIXELS,ct),xe.pixelStorei(I.UNPACK_SKIP_ROWS,gt),xe.pixelStorei(I.UNPACK_SKIP_IMAGES,Ht);let Qi=w.isDataArrayTexture||w.isData3DTexture,fs=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Wt=ot.get(w),_n=ot.get(z),ri=ot.get(Wt.__renderTarget),sn=ot.get(_n.__renderTarget);xe.bindFramebuffer(I.READ_FRAMEBUFFER,ri.__webglFramebuffer),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Mn=0;Mn<Qe;Mn++)Qi&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(w).__webglTexture,J,Ht+Mn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ot.get(z).__webglTexture,Ue,on+Mn)),I.blitFramebuffer(ct,gt,ct+it,gt+qe,st,Dt,st+it,Dt+qe,I.DEPTH_BUFFER_BIT,I.NEAREST);xe.bindFramebuffer(I.READ_FRAMEBUFFER,null),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(J!==0||w.isRenderTargetTexture||ot.has(w)){let Wt=ot.get(w),_n=ot.get(z);xe.bindFramebuffer(I.READ_FRAMEBUFFER,Z),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,P);for(let ri=0;ri<Qe;ri++)Qi?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Wt.__webglTexture,J,Ht+ri):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,J),fs?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,_n.__webglTexture,Ue,on+ri):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_n.__webglTexture,Ue),J!==0?I.blitFramebuffer(ct,gt,ct+it,gt+qe,st,Dt,st+it,Dt+qe,I.COLOR_BUFFER_BIT,I.NEAREST):fs?I.copyTexSubImage3D(ht,Ue,st,Dt,on+ri,ct,gt,it,qe):I.copyTexSubImage2D(ht,Ue,st,Dt,ct,gt,it,qe);xe.bindFramebuffer(I.READ_FRAMEBUFFER,null),xe.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fs?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(ht,Ue,st,Dt,on,it,qe,Qe,$t,mn,Jt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(ht,Ue,st,Dt,on,Jt.width,Jt.height,Qe,$t,Jt.data):I.texSubImage3D(ht,Ue,st,Dt,on,it,qe,Qe,$t,mn,Jt):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ue,st,Dt,it,qe,$t,mn,Jt.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ue,st,Dt,Jt.width,Jt.height,$t,Jt.data):I.texSubImage2D(I.TEXTURE_2D,Ue,st,Dt,it,qe,$t,mn,Jt);xe.pixelStorei(I.UNPACK_ROW_LENGTH,dn),xe.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ot),xe.pixelStorei(I.UNPACK_SKIP_PIXELS,si),xe.pixelStorei(I.UNPACK_SKIP_ROWS,Sn),xe.pixelStorei(I.UNPACK_SKIP_IMAGES,Xa),Ue===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&I.generateMipmap(ht),xe.unbindTexture()},this.initRenderTarget=function(w){ot.get(w).__webglFramebuffer===void 0&&yt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?yt.setTextureCube(w,0):w.isData3DTexture?yt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?yt.setTexture2DArray(w,0):yt.setTexture2D(w,0),xe.unbindTexture()},this.resetState=function(){O=0,W=0,k=null,xe.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function ti(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new jt;c.morphTargetsRelative=o;let l=0;for(let h=0;h<i.length;++h){let d=i[h],u=0,p=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,h),l+=m}}if(t){let h=0,d=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let m=0;m<p.count;++m)d.push(p.getX(m)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(let h in r){let d=Uf(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){let p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][u]);let m=Uf(p);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}}return c}function Uf(i){let e,t,n,s=-1,r=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new xn(a,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/t;for(let u=0,p=h.count;u<p;u++)for(let m=0;m<t;m++){let x=h.getComponent(u,m);o.setComponent(u+d,m,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var YE=new Float64Array(1),aT=new Int32Array(YE.buffer);var qf=.05,wr=i=>(i-420*.5)*qf,Rr=i=>(i-3200*.5)*qf,yi={x:197,y:2703.4},ou=30,lu=1.45,Zf=8,Cs=[{name:"HADES",x:197,y:2944},{name:"POSEIDON",x:197,y:2796.8},{name:"HOT GATES",x:197,y:2163.2},{name:"APOLLO",x:197,y:1756.2},{name:"ARTEMIS",x:197,y:1523.2},{name:"HERCULES",x:197,y:1116.2},{name:"TROY",x:197,y:896},{name:"ITHACA",x:262,y:834.6},{name:"OLYMPUS",x:150,y:250.9}],As={x:80,y:916.5},$i={x:322,y:911.4},Na={x:300,y:640},Ba={x:62,y:1533.4};function Ar(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new ui(s);return a.colorSpace=ln,n&&(a.wrapS=Xn,a.wrapT=Xn),a}function $f(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}var Gf=new V,kf=new Nn,zf=new qn,Vf=new V,Wf=new kt;function Se(i,e,t,n,s=0,r=0,a=0,o=1,c=1,l=1){let h=i.index?i.toNonIndexed():i;return Gf.set(e,t,n),zf.set(s,r,a),kf.setFromEuler(zf),Vf.set(o,c,l),Wf.compose(Gf,kf,Vf),h.applyMatrix4(Wf),h}function Xf(i,e,t=9){return Ar(128,128,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);let a=$f(7);for(let o=0;o<160;o++)n.fillStyle=`rgba(60,35,15,${.05+a()*.12})`,n.fillRect(a()*s,a()*r,6+a()*30,1);n.strokeStyle=e,n.lineWidth=2;for(let o=1;o<t;o++){let c=r/t*o;n.beginPath(),n.moveTo(0,c),n.lineTo(s,c+(a()-.5)*2),n.stroke()}n.fillStyle="rgba(40,25,10,0.55)";for(let o=1;o<t;o++)for(let c=0;c<4;c++)n.beginPath(),n.arc(12+c*34,r/t*o+r/t/2,1.6,0,Math.PI*2),n.fill()})}function Yf(){return Ar(128,128,(i,e,t)=>{i.fillStyle="#b9ad95",i.fillRect(0,0,e,t);let n=$f(11),s=6,r=t/s;for(let a=0;a<s;a++){let o=a%2*16;for(let c=-1;c<5;c++){let l=c*32+o,h=.82+n()*.3;i.fillStyle=`rgb(${Math.floor(185*h)},${Math.floor(173*h)},${Math.floor(149*h)})`,i.fillRect(l+1.5,a*r+1.5,29,r-3)}}})}function qE(){return Ar(128,128,(i,e,t)=>{i.fillStyle="#f3ecdc",i.fillRect(0,0,e,t),i.fillStyle="#a8202a";for(let n=0;n<4;n++)i.fillRect(0,10+n*32,e,13);i.strokeStyle="rgba(90,70,40,0.35)",i.lineWidth=1;for(let n=0;n<8;n++)i.beginPath(),i.moveTo(n*16,0),i.lineTo(n*16,t),i.stroke()},!1)}function ZE(){return Ar(64,64,(i,e,t)=>{i.fillStyle="#1f7a45",i.fillRect(0,0,e,t);for(let n=0;n<8;n++)for(let s=0;s<8;s++){let r=s*8+n%2*4,a=n*8;i.fillStyle=(s+n)%3===0?"#123d24":"#2f9a58",i.beginPath(),i.arc(r+4,a+4,3.4,0,Math.PI),i.fill()}})}function $E(){return Ar(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,1,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.35,"rgba(255,255,255,0.45)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function JE(){return Ar(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.9)"),n.addColorStop(.6,"rgba(220,245,255,0.35)"),n.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}var cc=class{scene;mats={};glowTex;foamTex;horseRoot=new Ge;horseDoor;horseSoldiers;horseDoorOpen=0;achilles;hector;achArm;hecArm;duelSparks=[];duelSparkMat=[];duelSparkT=-1;duelPrevStrike=0;ship=new Ge;shipBob=new Ge;oars=[];sail;wake=[];wakeMat=[];rowPhase=0;deckGlow;deckGlowMat;beaconMat;beaconGlowMat;hercArm;hydraNecks=[];hydraJaws=[];constructor(e){this.scene=e,this.glowTex=$E(),this.foamTex=JE();let t=Xf("#8a5a2e","rgba(45,25,10,0.7)"),n=Xf("#5e3b1d","rgba(25,12,5,0.75)",7);this.mats={wood:new ne({map:t,color:16777215,roughness:.78}),woodDark:new ne({map:n,roughness:.82}),woodLight:new ne({map:t,color:14268810,roughness:.72}),stone:new ne({map:Yf(),roughness:.9}),stoneDark:new ne({map:Yf(),color:10129534,roughness:.92}),marble:new ne({color:15657178,roughness:.42}),bronze:new ne({color:12158268,roughness:.32,metalness:.9}),gold:new ne({color:15254106,roughness:.24,metalness:.95,emissive:5913608,emissiveIntensity:.35}),skin:new ne({color:13209962,roughness:.7}),skinDark:new ne({color:11565650,roughness:.7}),crimson:new ne({color:10688027,roughness:.8,side:Nt}),darkCloak:new ne({color:2301994,roughness:.85,side:Nt}),black:new ne({color:1315350,roughness:.6}),iron:new ne({color:7170662,roughness:.45,metalness:.7}),lion:new ne({color:14065738,roughness:.85}),lionDark:new ne({color:10119718,roughness:.9}),olive:new ne({color:8018482,roughness:.8}),leaf:new ne({color:6257978,roughness:.9,flatShading:!0}),cypress:new ne({color:3101235,roughness:.9,flatShading:!0}),terra:new ne({color:11883823,roughness:.8}),rock:new ne({color:11049080,roughness:.95,flatShading:!0}),sea:new ne({color:2064282,roughness:.35,metalness:.1,transparent:!0,opacity:.85}),sail:new ne({map:qE(),roughness:.9,side:Nt}),hydra:new ne({map:ZE(),color:16777215,roughness:.55}),hydraBelly:new ne({color:1711386,roughness:.6}),hydraEye:new ne({color:16769354,emissive:16756736,emissiveIntensity:2.2}),rope:new ne({color:13218954,roughness:.9})},this.buildTrojanHorse(),this.buildTroyDuel(),this.buildIthaca(),this.buildOdysseusShip(),this.buildHerculesHydra()}mesh(e,t,n,s,r,a){let o=new A(e,t);return o.position.set(n,s,r),a.add(o),o}merged(e,t,n){let s=ti(e,!1),r=new A(s,t);return n.add(r),r}warrior(e,t){let n=this.mats,s=new Ge,r=[];r.push(Se(new pe(.035,.03,.34,5),-.06,.17,0)),r.push(Se(new pe(.035,.03,.34,5),.06,.17,0)),r.push(Se(new pe(.1,.085,.3,7),0,.5,0)),r.push(Se(new Me(.105,7,5),0,.64,0,0,0,0,1,.7,.8)),r.push(Se(new pe(.03,.03,.26,5),-.13,.55,.02,0,0,.25)),this.merged(r,t.armor,s);let a=[];a.push(Se(new pe(.1,.13,.12,7),0,.33,0)),a.push(Se(new zt(.24,.55),0,.42,-.1,.1,0,0)),this.merged(a,t.cloak,s);let o=[];o.push(Se(new Me(.07,7,5),0,.76,.005)),this.merged(o,n.skin,s);let c=[];c.push(Se(new Me(.082,8,6,0,Math.PI*2,0,Math.PI*.62),0,.78,0)),c.push(Se(new pe(.08,.076,.1,8,1,!0),0,.745,.004)),c.push(Se(new Be(.018,.07,.02),0,.745,.075)),this.merged(c,t.armor,s);let l=[];l.push(Se(new Be(.03,.09,.2),0,.9,-.01)),l.push(Se(new Be(.034,.05,.1),0,.86,-.12,-.5,0,0)),this.merged(l,t.crest,s),t.crest2&&this.merged([Se(new Be(.034,.025,.2),0,.95,-.01)],t.crest2,s);let h=new Ge;return h.position.set(.13,.63,0),this.merged([Se(new pe(.028,.026,.26,5),0,-.12,0),Se(new Me(.032,6,4),0,-.26,0)],n.skin,h),s.add(h),s.scale.setScalar(t.scale??1),e.add(s),{g:s,arm:h}}shield(e,t,n,s,r,a){let o=this.mesh(new pe(n,n,.025,14),t,s,r,a,e);o.rotation.x=Math.PI/2;let c=this.mesh(new Me(n*.22,6,4),this.mats.gold,s,r,a+.02,e);return c.scale.z=.6,o}buildTrojanHorse(){let e=this.mats,t=this.horseRoot;t.name="v12-trojan-horse",t.position.set(wr(As.x),0,Rr(As.y)),t.rotation.y=.35,t.scale.setScalar(1.55),this.scene.add(t);let n=[],s=[];n.push(Se(new Be(1.9,.1,.78),-.05,.3,0));for(let[d,u]of[[-.7,.4],[.6,.4],[-.7,-.4],[.6,-.4]]){s.push(Se(new pe(.2,.2,.06,12),d,.2,u,Math.PI/2,0,0)),s.push(Se(new pe(.045,.045,.09,6),d,.2,u,Math.PI/2,0,0));for(let p=0;p<3;p++)s.push(Se(new Be(.36,.025,.065),d,.2,u,0,0,p*Math.PI/3))}s.push(Se(new pe(.03,.03,.9,6),-.05,.2,0,Math.PI/2,0,0)),n.push(Se(new pe(.33,.33,1.2,10),-.1,1.02,0,0,0,Math.PI/2,1,1,.86)),n.push(Se(new Me(.33,10,7),-.7,1.02,0,0,0,0,.6,1,.86)),n.push(Se(new Me(.33,10,7),.5,1.02,0,0,0,0,.55,1,.86));for(let[d,u]of[[-.52,.17],[-.52,-.17],[.34,.17],[.34,-.17]])n.push(Se(new Be(.13,.62,.12),d,.64,u)),s.push(Se(new Be(.16,.06,.15),d,.37,u));n.push(Se(new Be(.3,.78,.3),.66,1.5,0,0,0,-.38,1,1,.9)),n.push(Se(new Be(.52,.26,.26),.98,1.86,0,0,0,-.12)),n.push(Se(new Be(.2,.22,.24),1.2,1.8,0)),n.push(Se(new _t(.05,.18,4),.8,2.06,.08)),n.push(Se(new _t(.05,.18,4),.8,2.06,-.08)),s.push(Se(new Be(.08,.5,.08),-.92,.92,0,0,0,.35)),this.merged(n,e.wood,t),this.merged(s,e.woodDark,t);let r=[];for(let d=0;d<6;d++)r.push(Se(new Be(.07,.16,.1),.5+d*.065,1.32+d*.12,0,0,0,-.38));this.merged(r,e.woodLight,t);let a=[];a.push(Se(new Me(.03,6,4),1.02,1.9,.135)),a.push(Se(new Me(.03,6,4),1.02,1.9,-.135)),a.push(Se(new Et(.3,.018,4,12),.2,1.02,0,0,Math.PI/2,0,1,.88,1)),a.push(Se(new Et(.3,.018,4,12),-.42,1.02,0,0,Math.PI/2,0,1,.88,1)),this.merged(a,e.bronze,t);let o=new Ge;o.position.set(-.1,.74,.12);for(let d=0;d<3;d++){let u=this.warrior(o,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:.42});u.g.position.set(-.26+d*.26,0,0),this.merged([Se(new pe(.012,.012,1,4),.1,.45,.06,.25,0,0),Se(new _t(.03,.1,4),.1,.97,.19,.25,0,0)],e.woodLight,u.g)}let c=this.mesh(new Be(.86,.5,.04),e.black,-.1,1,.2,t);t.add(o),o.visible=!1,this.horseSoldiers=o;let l=new Ge;l.position.set(-.1,1.24,.285);let h=this.mesh(new Be(.86,.46,.035),e.woodLight,0,-.23,0,l);this.mesh(new Be(.8,.03,.04),e.iron,0,-.23,.005,l),t.add(l),this.horseDoor=l}buildTroyDuel(){let e=this.mats,t=new Ge;t.name="v12-troy",t.position.set(wr($i.x),0,Rr($i.y)),t.scale.setScalar(1.5),t.rotation.y=Math.PI/2,this.scene.add(t);let n=[],s=.42;n.push(Se(new Be(.34,1.05,4.6),s,.52,0));for(let u=0;u<9;u++){let p=-2.1+u*.52;Math.abs(p)<.3||n.push(Se(new Be(.36,.22,.26),s,1.15,p))}n.push(Se(new Be(.5,1.55,.5),s-.02,.78,-.62)),n.push(Se(new Be(.5,1.55,.5),s-.02,.78,.62));for(let u of[-.62,.62])for(let p of[-.16,.16])n.push(Se(new Be(.52,.18,.14),s-.02,1.64,u+p));this.merged(n,e.stone,t),this.mesh(new Be(.06,.95,.7),e.black,s-.18,.47,0,t);let r=[];r.push(Se(new Be(.05,.72,.3),s-.2,.36,-.17)),r.push(Se(new Be(.05,.72,.3),s-.2,.36,.17)),this.merged(r,e.woodDark,t);let a=[];for(let u of[.2,.52])a.push(Se(new Be(.055,.04,.66),s-.2,u,0));this.merged(a,e.bronze,t);let o=this.mesh(new Et(.35,.06,5,10,Math.PI),e.stoneDark,s-.19,.72,0,t);o.rotation.y=Math.PI/2;let c=this.mesh(new Tn(1.25,16),e.stoneDark,-.55,.012,0,t);c.rotation.x=-Math.PI/2,c.scale.set(.8,1.2,1);let l=this.warrior(t,{armor:e.gold,cloak:e.darkCloak,crest:e.black,crest2:e.gold,scale:1});l.g.position.set(-.5,0,-.62),l.g.rotation.y=0,this.shield(l.g,e.gold,.24,-.17,.5,.12),this.merged([Se(new pe(.014,.014,1.5,4),0,-.1,0,.35,0,0),Se(new _t(.035,.14,4),0,.62,.26,.35,0,0)],e.bronze,l.arm),this.achilles=l.g,this.achArm=l.arm;let h=this.warrior(t,{armor:e.bronze,cloak:e.crimson,crest:e.crimson,scale:1});h.g.position.set(-.5,0,.62),h.g.rotation.y=Math.PI,this.shield(h.g,e.bronze,.24,-.17,.5,.12);let d=[];d.push(Se(new Be(.035,.5,.012),0,-.5,.02,0,0,0)),d.push(Se(new Be(.035,.22,.012),.03,-.82,.02,0,0,-.45)),d.push(Se(new Be(.12,.025,.03),0,-.27,.02)),this.merged(d,e.iron,h.arm),this.hector=h.g,this.hecArm=h.arm;for(let u=0;u<7;u++){let p=new ft({map:this.glowTex,color:16765802,transparent:!0,opacity:0,depthWrite:!1,blending:wt}),m=new A(new zt(.16,.16),p);m.position.set(-.5,.75,0),m.visible=!1,t.add(m),this.duelSparks.push(m),this.duelSparkMat.push(p)}}buildIthaca(){let e=this.mats,t=new Ge;t.name="v12-ithaca",t.position.set(wr(Na.x),0,Rr(Na.y)),t.scale.setScalar(1.5),this.scene.add(t);let n=this.mesh(new Tn(1.25,18),e.sea,0,.012,0,t);n.rotation.x=-Math.PI/2,n.scale.set(.75,1,1);let s=[];s.push(Se(new pe(.78,.95,.34,9),0,.17,0,0,.3,0,.8,1,1)),s.push(Se(new Zn(.34,0),-.3,.36,-.35,.3,.5,0,1,.8,1)),s.push(Se(new Zn(.28,0),.32,.34,.42,.2,.9,.1,1,.7,1)),s.push(Se(new pe(.6,.72,.22,8),.02,.42,-.05,0,.1,0,.85,1,1)),this.merged(s,e.rock,t);let r=0,a=-.12,o=[];o.push(Se(new Be(.86,.08,.6),r,.57,a)),o.push(Se(new Be(.76,.06,.52),r,.64,a));for(let g=0;g<4;g++)o.push(Se(new pe(.04,.045,.5,7),r-.3+g*.2,.92,a+.2));for(let g=0;g<4;g++)o.push(Se(new pe(.04,.045,.5,7),r-.3+g*.2,.92,a-.2));o.push(Se(new Be(.84,.08,.58),r,1.21,a)),o.push(Se(new Be(.5,.46,.36),r,.9,a-.02)),this.merged(o,e.marble,t);let c=[];c.push(Se(new pe(0,.5,.26,4,1),r,1.38,a,0,Math.PI/4,0,1.25,1,.9)),this.merged(c,e.terra,t),this.mesh(new Be(.12,.26,.02),e.woodDark,r,.8,a+.17,t);let l=[],h=[],d=[],u=[[-.5,.3],[.5,.22],[-.42,-.42]];for(let[g,f]of u)l.push(Se(new pe(.025,.035,.26,5),g,.62,f)),h.push(Se(new bs(.15,0),g,.82,f,0,0,0,1.1,.8,1));for(let[g,f]of[[.46,-.4],[.3,.55]])d.push(Se(new _t(.09,.62,6),g,.8,f));this.merged(l,e.olive,t),this.merged(h,e.leaf,t),this.merged(d,e.cypress,t);let p=-.12,m=.52;this.merged([Se(new pe(.05,.08,.36,6),p,.66,m),Se(new pe(.13,.07,.1,8),p,.88,m)],e.bronze,t),this.beaconMat=new ne({color:16757051,emissive:16742928,emissiveIntensity:2.4});let x=this.mesh(new _t(.09,.28,6),this.beaconMat,p,1.05,m,t);this.beaconGlowMat=new ft({map:this.glowTex,color:16753978,transparent:!0,opacity:.7,depthWrite:!1,blending:wt}),this.mesh(new zt(.7,.7),this.beaconGlowMat,p,1.06,m+.02,t)}buildOdysseusShip(){let e=this.mats,t=this.ship;t.name="v12-odysseus-ship",t.position.set(wr(yi.x),0,Rr(yi.y)),this.scene.add(t),t.add(this.shipBob);let n=this.shipBob;n.scale.setScalar(1.3);let s=[];s.push(Se(new Me(.5,12,8),0,.2,0,0,0,0,2.3,.5,.72)),s.push(Se(new Be(1.7,.16,.62),0,.3,0)),s.push(Se(new Be(.12,.7,.1),-1.12,.55,0,0,0,.55)),s.push(Se(new Be(.5,.1,.34),1.05,.36,0,0,0,.25)),this.merged(s,e.wood,n);let r=[];r.push(Se(new Be(1.62,.03,.56),0,.39,0)),r.push(Se(new Be(1.9,.04,.05),-.02,.4,.34)),r.push(Se(new Be(1.9,.04,.05),-.02,.4,-.34)),this.merged(r,e.woodDark,n);let a=[];a.push(Se(new _t(.09,.42,6),1.38,.2,0,0,0,-Math.PI/2)),a.push(Se(new Me(.07,6,5),1.2,.42,0,0,0,0,1,.6,1.6)),this.merged(a,e.bronze,n),this.mesh(new Me(.05,6,5),e.marble,1.02,.33,.3,n).scale.set(1.4,.8,.3),this.mesh(new Me(.025,5,4),e.black,1.02,.33,.315,n),this.merged([Se(new pe(.025,.03,1.5,6),0,1.1,0)],e.woodDark,n),this.merged([Se(new pe(.018,.018,1.25,5),0,1.72,0,Math.PI/2,0,0)],e.woodDark,n),this.sail=this.mesh(new zt(1.15,.95,6,1),e.sail,0,1.22,.03,n);let c=new Ge;c.position.set(0,.4,-.1),n.add(c);let l=this.warrior(c,{armor:e.skin,cloak:e.crimson,crest:e.darkCloak,scale:.62});l.g.rotation.y=Math.PI,this.merged([Se(new Et(.1,.014,4,10),0,.36,-.02,Math.PI/2,0,0,1,.8,1),Se(new Et(.1,.014,4,10),0,.26,-.02,Math.PI/2,0,0,1,.8,1)],e.rope,c);let h=ti([Se(new pe(.012,.012,.7,4),0,0,.3,Math.PI/2,0,0),Se(new Be(.07,.012,.18),0,0,.66)],!1);for(let d of[1,-1])for(let u=0;u<4;u++){let p=new Ge;p.position.set(-.6+u*.38,.38,d*.33);let m=new A(h,e.woodLight);m.rotation.y=d>0?0:Math.PI,m.rotation.x=d>0?.55:-.55,p.add(m),n.add(p),this.oars.push(p)}for(let d=0;d<3;d++){let u=new ft({map:this.foamTex,color:15268863,transparent:!0,opacity:.25,depthWrite:!1}),p=new A(new zt(.5+d*.2,.5+d*.2),u);p.rotation.x=-Math.PI/2,p.position.set(-1.35-d*.35,.02,0),t.add(p),this.wake.push(p),this.wakeMat.push(u)}this.deckGlowMat=new ft({map:this.glowTex,color:16769162,transparent:!0,opacity:0,depthWrite:!1,blending:wt}),this.deckGlow=this.mesh(new zt(.9,.9),this.deckGlowMat,.35,.44,0,n),this.deckGlow.rotation.x=-Math.PI/2}buildHerculesHydra(){let e=this.mats,t=new Ge;t.name="v12-hercules",t.position.set(wr(Ba.x),0,Rr(Ba.y)),t.scale.setScalar(1.75),this.scene.add(t);let n=this.mesh(new Tn(.9,14),e.stoneDark,.1,.01,.3,t);n.rotation.x=-Math.PI/2,n.scale.set(.8,1.6,1);let s=new Ge;s.position.set(-.05,0,-.55),s.scale.setScalar(1.15),t.add(s);let r=[];r.push(Se(new pe(.055,.045,.42,6),-.08,.21,0)),r.push(Se(new pe(.055,.045,.42,6),.08,.21,.02)),r.push(Se(new pe(.13,.1,.36,7),0,.6,0,0,0,0,1.15,1,.85)),r.push(Se(new Me(.13,7,5),0,.76,0,0,0,0,1.25,.75,.85)),r.push(Se(new Me(.06,6,4),-.17,.78,0)),r.push(Se(new Me(.06,6,4),.17,.78,0)),r.push(Se(new pe(.045,.04,.3,5),-.19,.62,.02,0,0,.15)),this.merged(r,e.skinDark,s),this.merged([Se(new pe(.12,.13,.14,7),0,.42,0,0,0,0,1.1,1,.9)],e.crimson,s),this.merged([Se(new Me(.085,7,5),0,.92,.01),Se(new Me(.06,6,4),0,.87,.06,0,0,0,1,.8,.7)],e.skinDark,s);let a=[];a.push(Se(new Me(.105,7,5),0,.99,-.01,0,0,0,1,.8,1)),a.push(Se(new Me(.05,6,4),0,.965,.09,0,0,0,1.2,.7,.8)),a.push(Se(new Me(.025,5,4),-.07,1.06,.02)),a.push(Se(new Me(.025,5,4),.07,1.06,.02)),this.merged(a,e.lion,s);let o=[];for(let u=0;u<9;u++){let p=u/9*Math.PI*2;o.push(Se(new _t(.035,.12,4),Math.cos(p)*.12,.97+Math.sin(p)*.1,-.03,0,0,-p+Math.PI/2))}o.push(Se(new zt(.34,.62),0,.5,-.13,.08,0,0)),o.push(Se(new Me(.05,5,4),-.1,.2,-.15)),this.merged(o,e.lionDark,s),this.merged([Se(new pe(.025,.03,.22,5),-.06,.66,.11,.3,0,.5),Se(new pe(.025,.03,.22,5),.06,.66,.11,.3,0,-.5)],e.lion,s);let c=new Ge;c.position.set(.19,.78,0),this.merged([Se(new pe(.045,.038,.32,6),0,-.15,0),Se(new Me(.045,6,4),0,-.32,0)],e.skinDark,c);let l=[];l.push(Se(new pe(.03,.045,.4,6),0,-.5,.02)),l.push(Se(new pe(.085,.05,.42,7),0,-.88,.02));for(let u=0;u<4;u++)l.push(Se(new Me(.025,4,3),Math.cos(u*1.7)*.08,-.8-u*.06,Math.sin(u*1.7)*.08+.02));this.merged(l,e.olive,c),c.rotation.x=-2.2,s.add(c),this.hercArm=c;let h=new Ge;h.position.set(.08,0,.75),t.add(h);let d=[];d.push(Se(new Et(.34,.13,6,14),0,.13,0,Math.PI/2,0,0,1.1,1,1)),d.push(Se(new Et(.22,.11,6,12),.02,.32,0,Math.PI/2,0,0,1,1,1)),d.push(Se(new Me(.2,8,6),0,.42,0,0,0,0,1.2,.7,1)),this.merged(d,e.hydra,h);for(let u=0;u<5;u++){let p=new Ge,m=-.9+u/4*1.8;p.position.set(Math.sin(m)*.16,.42,-Math.cos(m)*.12),p.rotation.y=m;let x=[];x.push(Se(new pe(.045,.07,.62,6),0,.3,-.06,-.25,0,0)),x.push(Se(new Me(.05,6,4),0,.6,-.14)),p.add(new A(ti(x,!1),e.hydra));let g=new Ge;g.position.set(0,.62,-.16);let f=[];f.push(Se(new Me(.075,7,5),0,0,0,0,0,0,.9,.75,1.2)),f.push(Se(new _t(.05,.16,5),0,-.01,-.13,-Math.PI/2,0,0,.9,1,.6)),g.add(new A(ti(f,!1),e.hydra));let E=new Ge;E.position.set(0,-.03,-.02),E.add(new A(Se(new _t(.04,.15,5),0,-.01,-.1,-Math.PI/2+.35,0,0,.8,1,.4),e.hydraBelly)),g.add(E);let _=[];_.push(Se(new Me(.018,5,4),-.045,.035,-.04)),_.push(Se(new Me(.018,5,4),.045,.035,-.04)),g.add(new A(ti(_,!1),e.hydraEye)),p.add(g),h.add(p),this.hydraNecks.push(p),this.hydraJaws.push(E)}}update(e,t){let n=e.time,s=1e9,r=1e9;for(let a=0;a<e.balls.length;a++){let o=e.balls[a];if(!(o.dead||o.shooter)){s=o.x,r=o.y;break}}{let a=s-As.x,o=r-As.y,c=a*a+o*o<12100,l=n%7/7,h=l>.55&&l<.85?1:0,d=c?1:h;this.horseDoorOpen+=(d-this.horseDoorOpen)*Math.min(1,t*4),this.horseDoor.rotation.x=-this.horseDoorOpen*1.75,this.horseSoldiers.visible=this.horseDoorOpen>.25,this.horseRoot.rotation.z=Math.sin(n*1.3)*.012,this.horseRoot.position.y=Math.abs(Math.sin(n*1.3))*.006}{let a=s-$i.x,o=r-$i.y,c=a*a+o*o<14400,h=n*(c?1.7:1)*1.6,d=Math.sin(h),u=Math.max(0,Math.sin(h*2+.6));if(this.achilles.position.z=-.62+Math.max(0,d)*.22,this.hector.position.z=.62-Math.max(0,-d)*.22,this.achilles.rotation.x=Math.max(0,d)*.18,this.hector.rotation.x=Math.max(0,-d)*.18,this.achArm.rotation.x=-1.9+u*1.5,this.hecArm.rotation.x=-.6-u*1.2,this.achilles.rotation.z=Math.sin(h*2)*.05,this.hector.rotation.z=-Math.sin(h*2)*.05,u>.92&&this.duelPrevStrike<=.92&&(this.duelSparkT=0),this.duelPrevStrike=u,this.duelSparkT>=0){this.duelSparkT+=t;let p=this.duelSparkT/.35;for(let m=0;m<this.duelSparks.length;m++){let x=this.duelSparks[m];if(p>=1){x.visible=!1;continue}let g=m/this.duelSparks.length*Math.PI*2;x.visible=!0,x.position.set(-.5+Math.cos(g)*p*.35,.78+Math.sin(g)*p*.3-p*p*.1,Math.sin(g*1.3)*p*.12),this.duelSparkMat[m].opacity=(1-p)*(c?1:.8)}p>=1&&(this.duelSparkT=-1)}}this.beaconMat.emissiveIntensity=2.1+Math.sin(n*11)*.35+Math.sin(n*23.7)*.2,this.beaconGlowMat.opacity=.55+Math.sin(n*9)*.15;{let a=e.odyssey,o=a?a.x:yi.x+Math.sin(n*.5)*26,c=a?a.y:yi.y+Math.cos(n*.37)*10,l=a?a.heading:Math.cos(n*.5)>=0?0:Math.PI,h=a?a.phase:0,d=a?a.rowRate:1,u=a?a.carry:!1;this.ship.position.x=wr(o),this.ship.position.z=Rr(c);let p=Math.cos(l),m=Math.sin(l);this.ship.rotation.y=-l,this.shipBob.position.y=.02+Math.sin(n*2.1)*.025,this.shipBob.rotation.x=Math.sin(n*1.7)*.03,this.shipBob.rotation.z=Math.sin(n*1.3)*.035,this.rowPhase+=t*3.2*d;for(let g=0;g<this.oars.length;g++){let f=this.oars[g];f.rotation.z=Math.sin(this.rowPhase+g*.15)*.28,f.rotation.y=Math.cos(this.rowPhase+g*.15)*.22}this.sail.rotation.y=Math.sin(n*1.1)*.06;let x=h===1?1:h===2?.6:.25;for(let g=0;g<this.wake.length;g++)this.wakeMat[g].opacity=x*(.7-g*.18)*(.85+Math.sin(n*6+g)*.15),this.wake[g].rotation.y=-l;this.deckGlowMat.opacity=u?.75+Math.sin(n*10)*.2:0}{let a=Math.sin(n*2.4);this.hercArm.rotation.x=-2+a*.9,this.hercArm.rotation.z=-.3+Math.max(0,-a)*.3;for(let o=0;o<this.hydraNecks.length;o++){let c=this.hydraNecks[o],l=n*1.9+o*1.25;c.rotation.x=-.35+Math.sin(l)*.28-Math.max(0,a)*.12,c.rotation.z=Math.sin(l*.7+o)*.22,this.hydraJaws[o].rotation.x=.15+Math.max(0,Math.sin(l*1.6))*.5}}}};var cu=.05,Jf=i=>(i-420*.5)*cu,Kf=i=>(i-3200*.5)*cu,Fa=[{x:197,y:166.4},{x:150,y:250.9},{x:250,y:262.4},{x:197,y:407},{x:120,y:422.4},{x:276,y:422.4},{x:197,y:716.8},{x:80,y:883.2},{x:250,y:883.2},{x:197,y:972.8},{x:197,y:1356.8},{x:90,y:1555.2},{x:197,y:1559},{x:312,y:1356.8},{x:197,y:1740.8},{x:197,y:1996.8},{x:150,y:2176},{x:246,y:2176},{x:197,y:2304},{x:90,y:2406.4},{x:304,y:2406.4},{x:140,y:2636.8},{x:256,y:2675.2},{x:197,y:2703.4},{x:197,y:2816},{x:150,y:2867.2},{x:246,y:2867.2}];function Qf(){return{x:197,y:2703.4,heading:-Math.PI/2,tx:197,ty:1996.8,wpIdx:15,speed:40,cruise:70,curve:Math.random()*6.28,curveAmp:.5,retargetT:2,lastWp:23}}function KE(i,e){for(let t of Un)if(Math.hypot(i-t.px,e-t.py)<t.len+14)return!1;return!0}function hc(i,e){let t=-1;for(let n=0;n<12;n++){let s=Math.floor(Math.random()*Fa.length);if(s===i.wpIdx||s===i.lastWp)continue;let r=Fa[s];if(!(Math.hypot(r.x-i.x,r.y-i.y)<260)&&!(e!==void 0&&Math.abs(r.y-e)<120)){t=s;break}}t<0&&(t=(i.wpIdx+7+Math.floor(Math.random()*9))%Fa.length),i.lastWp=i.wpIdx,i.wpIdx=t,i.tx=Fa[t].x+(Math.random()-.5)*36,i.ty=Fa[t].y+(Math.random()-.5)*50,i.tx=Math.max(70,Math.min(324,i.tx)),i.cruise=48+Math.random()*62,i.curveAmp=.25+Math.random()*.75,i.retargetT=3.5+Math.random()*4}function jf(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function ep(i,e,t){i.retargetT-=e,(Math.hypot(i.tx-i.x,i.ty-i.y)<34||i.retargetT<=0)&&hc(i);let s=Math.atan2(i.ty-i.y,i.tx-i.x);i.curve+=e*(.9+.5*Math.sin(t*.23)),s+=Math.sin(i.curve)*i.curveAmp*.55,i.x<82&&(s=Oa(s,0,(82-i.x)/60)),i.x>312&&(s=Oa(s,Math.PI,(i.x-312)/60)),i.y<70&&(s=Oa(s,Math.PI/2,(70-i.y)/50)),i.y>2905.6&&(s=Oa(s,-Math.PI/2,(i.y-2905.6)/64));for(let c of Un){let l=i.x-c.px,h=i.y-c.py,d=Math.hypot(l,h);d<c.len+24&&(s=Oa(s,Math.atan2(h,l),Math.min(1,(c.len+24-d)/22)*.9))}let r=1.9,a=jf(s,i.heading);i.heading+=Math.max(-r*e,Math.min(r*e,a)),i.stuckT=(i.stuckT??0)+e,i.stuckT>2.5&&(Math.hypot(i.x-(i.sx??i.x),i.y-(i.sy??i.y))<25&&hc(i),i.stuckT=0,i.sx=i.x,i.sy=i.y);let o=i.cruise*(1-.45*Math.min(1,Math.abs(a)/1.6))*(.88+.12*Math.sin(t*1.7));if(i.speed+=(o-i.speed)*Math.min(1,e*1.6),i.x+=Math.cos(i.heading)*i.speed*e,i.y+=Math.sin(i.heading)*i.speed*e,i.x=Math.max(62,Math.min(332,i.x)),i.y=Math.max(50,Math.min(2280,i.y)),!KE(i.x,i.y)){for(let c of Un){let l=i.x-c.px,h=i.y-c.py,d=Math.hypot(l,h)||1;d<c.len+14&&(i.x=c.px+l/d*(c.len+15),i.y=c.py+h/d*(c.len+15))}i.x=Math.max(62,Math.min(332,i.x)),i.y=Math.max(50,Math.min(2280,i.y))}}function Oa(i,e,t){return t=Math.max(0,Math.min(1,t)),i+jf(e,i)*t}var Cr=[{id:"charybdis",name:"CHARYBDIS WHIRLPOOL",x:197,y:2640,r:112,pull:760,swirl:900,color:2087167,color2:679167},{id:"siren",name:"SIREN SONG REEF",x:84,y:1577,r:128,pull:330,swirl:120,color:16765802,color2:6288127},{id:"styx",name:"STYX UNDERTOW",x:118,y:2950,r:110,pull:520,swirl:260,color:2086576,color2:3811962},{id:"labyrinth",name:"LABYRINTH PULL",x:yn.x,y:yn.y,r:92,pull:300,swirl:160,color:14725184,color2:16747050},{id:"storm",name:"ZEUS STORM VORTEX",x:196,y:335.4,r:120,pull:420,swirl:640,color:10475775,color2:14202111}],Pr=class{states=Cr.map((e,t)=>({holdT:0,coolT:0,spinDir:t%2?-1:1,pulse:Math.random()*6,snagCd:0,trapped:!1}));stormPhase=0;events=[];stats={pulls:0,holds:0,releases:0,maxHold:0};stormPos(e){let t=Cr[4];return{x:t.x+Math.sin(e*.55)*62,y:t.y+Math.cos(e*.37)*34}}step(e,t,n,s,r){if(!(e.dead||e.shooter||e.pegasusCarry||e.odysseyCarry||e.rampId!==null))for(let a=0;a<Cr.length;a++){let o=Cr[a],c=this.states[a];if(c.coolT>0||s){c.trapped&&(c.trapped=!1,c.holdT=0);continue}let l=o.x,h=o.y;if(o.id==="storm"){let b=this.stormPos(n);l=b.x,h=b.y}if(o.id==="labyrinth"&&!r)continue;let d=l-e.x,u=h-e.y,p=Math.hypot(d,u);if(p>o.r){c.trapped&&o.id!=="charybdis"&&(c.trapped=!1);continue}let m=p>1e-4?d/p:0,x=p>1e-4?u/p:1,g=1-p/o.r;if(this.stats.pulls++,o.id==="charybdis"){if(c.holdT>0){c.holdT-=t,this.stats.maxHold=Math.max(this.stats.maxHold,1.15-c.holdT);let b=70;if(e.vx+=m*(p-14)*6*t-x*c.spinDir*b*6*t*.2,e.vy+=x*(p-14)*6*t+m*c.spinDir*b*6*t*.2,e.vx*=Math.pow(.2,t),e.vy*=Math.pow(.2,t),e.vx+=-x*c.spinDir*260*t,e.vy+=m*c.spinDir*260*t,c.holdT<=0){let y=Math.random()*Math.PI*2,v=520+Math.random()*220;e.vx=Math.cos(y)*v,e.vy=Math.sin(y)*v,c.trapped=!1,c.coolT=2.6,this.stats.releases++,this.events.push({id:o.id,kind:"release",x:e.x,y:e.y})}continue}if(p<20){c.holdT=.85+Math.random()*.3,c.trapped=!0,this.stats.holds++,this.events.push({id:o.id,kind:"snag",x:e.x,y:e.y});continue}}let f=1;o.id==="siren"&&(f=.45+.55*Math.max(0,Math.sin(n*2.2)));let E=o.id==="charybdis"?.35+.65*g:Math.sin(Math.min(1,g*1.25)*Math.PI*.5)*(.35+.65*Math.min(1,p/26)),_=o.pull*E*f,M=o.swirl*g*f;if(o.id==="styx"&&(e.vy+=260*g*t),e.vx*m+e.vy*x>620&&(_=0),e.vx+=(m*_-x*c.spinDir*M)*t,e.vy+=(x*_+m*c.spinDir*M)*t,o.id==="siren"&&p<34&&c.snagCd<=0&&(c.snagCd=5,this.events.push({id:o.id,kind:"snag",x:e.x,y:e.y})),o.id!=="charybdis"&&p<16&&!c.trapped&&(c.trapped=!0),o.id!=="charybdis"&&p<22){if(c.holdT+=t,c.holdT>.9){let b=Math.atan2(-x,-m)+(Math.random()-.5)*1.6;e.vx=Math.cos(b)*480,e.vy=Math.sin(b)*480+(o.id==="styx"?120:0),c.holdT=0,c.coolT=2.2,c.trapped=!1,this.stats.releases++,this.events.push({id:o.id,kind:"release",x:e.x,y:e.y})}}else o.id!=="charybdis"&&p>=22&&(c.holdT=Math.max(0,c.holdT-t*.5))}}tick(e){for(let t of this.states)t.coolT>0&&(t.coolT=Math.max(0,t.coolT-e)),t.snagCd>0&&(t.snagCd=Math.max(0,t.snagCd-e))}};function QE(i,e,t){let n=document.createElement("canvas");n.width=256,n.height=256;let s=n.getContext("2d");s.clearRect(0,0,256,256);let r=s.createRadialGradient(128,128,6,128,128,124);r.addColorStop(0,"rgba(0,0,0,0.92)"),r.addColorStop(.55,t),r.addColorStop(.9,t.replace(/[\d.]+\)$/,"0.25)")),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.beginPath(),s.arc(128,128,124,0,Math.PI*2),s.fill();for(let o=0;o<4;o++){s.beginPath();for(let l=0;l<=70;l++){let h=l/70,d=o*(Math.PI/2)+h*Math.PI*2.6,u=10+h*104,p=128+Math.cos(d)*u,m=128+Math.sin(d)*u;l===0?s.moveTo(p,m):s.lineTo(p,m)}let c=s.createRadialGradient(128,128,4,128,128,120);c.addColorStop(0,"#ffffff"),c.addColorStop(.25,i),c.addColorStop(1,e),s.strokeStyle=c,s.lineWidth=13,s.lineCap="round",s.globalAlpha=.95,s.stroke()}let a=new ui(n);return a.colorSpace=ln,a}var uc=class{visuals=[];field;constructor(e,t){this.field=t,Cr.forEach((n,s)=>{let r=new Ge;r.position.set(Jf(n.x),0,Kf(n.y));let a=new Ge;r.add(a);let o=n.r*cu,c=[],l=[],h=[],d=T=>"#"+T.toString(16).padStart(6,"0"),u={charybdis:"rgba(2,20,60,0.72)",siren:"rgba(40,26,4,0.62)",styx:"rgba(4,30,28,0.74)",labyrinth:"rgba(40,20,2,0.66)",storm:"rgba(16,10,50,0.66)"},p=QE(d(n.color),d(n.color2),u[n.id]),m=new ft({map:p,transparent:!0,opacity:.95,depthWrite:!1,toneMapped:!1}),x=new A(new zt(o*1.9,o*1.9),m);x.rotation.x=-Math.PI/2,x.position.y=.035,a.add(x),c.push(m),l.push(x);let g=n.id==="siren"?3:2;for(let T=0;T<g;T++){let b=new ft({color:T%2?n.color2:n.color,transparent:!0,opacity:.6,blending:wt,depthWrite:!1,toneMapped:!1}),y=new A(new pi(o*(.55+T*.22),o*(.6+T*.22),40),b);y.rotation.x=-Math.PI/2,y.position.y=.04+T*.004,r.add(y),h.push(y),c.push(b)}let f=new ft({color:n.id==="siren"?3811848:132620,transparent:!0,opacity:.85,depthWrite:!1}),E=new A(new Tn(o*.2,24),f);E.rotation.x=-Math.PI/2,E.position.y=.03,r.add(E);let _=new ft({color:n.color,transparent:!0,opacity:.7,blending:wt,depthWrite:!1,toneMapped:!1}),M=new A(new pi(o*.2,o*.3,28),_);M.rotation.x=-Math.PI/2,M.position.y=.045,r.add(M),c.push(_),r.traverse(T=>{T.renderOrder=6}),e.add(r),this.visuals.push({group:r,spin:a,arms:l,rings:h,mats:c,core:M,coreMat:_})})}update(e,t,n){Cr.forEach((s,r)=>{let a=this.visuals[r],o=this.field.states[r],c=o.spinDir,l=o.coolT>0||s.id==="labyrinth"&&!n;if(s.id==="storm"){let d=this.field.stormPos(e);a.group.position.set(Jf(d.x),0,Kf(d.y))}let h=o.holdT>0&&s.id==="charybdis"?2.2:1;a.spin.rotation.y+=t*c*(s.id==="siren"?.9:2)*h,a.rings.forEach((d,u)=>{if(d.rotation.z+=t*c*(u%2?-1.3:1.6),s.id==="siren"){let p=(e*.55+u/a.rings.length)%1;d.scale.setScalar(.55+p*.75),d.material.opacity=l?.12:.75*(1-p)}else d.material.opacity=l?.15:.45+.25*Math.sin(e*3+u)}),a.arms[0].material.opacity=l?.18:.7+.2*Math.sin(e*4+r),a.coreMat.opacity=l?.2:.55+.35*Math.sin(e*6+r),a.group.scale.setScalar(1+(o.holdT>0?.08*Math.sin(e*14):0))})}};var sp=.05,ni=i=>(i-420*.5)*sp,ii=i=>(i-3200*.5)*sp,dc=3208;function Ji(i,e,t,n=!0){let s=document.createElement("canvas");s.width=i,s.height=e;let r=s.getContext("2d");t(r,i,e);let a=new ui(s);return a.colorSpace=ln,n&&(a.wrapS=Xn,a.wrapT=Xn),a}function Ps(i){let e=i;return()=>(e=e*16807%2147483647,e/2147483647)}function tp(){return Ji(128,256,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#bff6ff"),n.addColorStop(.35,"#4fd3ee"),n.addColorStop(1,"#1f9fc4"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Ps(7);for(let r=0;r<70;r++){let a=s()*e,o=s()*t,c=30+s()*90,l=.25+s()*.6;i.strokeStyle="rgba(255,255,255,"+l.toFixed(2)+")",i.lineWidth=1+s()*3,i.beginPath(),i.moveTo(a,o),i.lineTo(a+(s()-.5)*4,o+c),i.stroke(),o+c>t&&(i.beginPath(),i.moveTo(a,o-t),i.lineTo(a,o+c-t),i.stroke())}for(let r=0;r<26;r++){let a=s()*e,o=s()*t;i.fillStyle="rgba(230,252,255,"+(.2+s()*.4).toFixed(2)+")",i.beginPath(),i.ellipse(a,o,2+s()*4,4+s()*8,0,0,Math.PI*2),i.fill()}})}function np(i,e,t){return Ji(128,128,(n,s,r)=>{let a=n.createRadialGradient(s/2,r/2,4,s/2,r/2,s/2);a.addColorStop(0,i),a.addColorStop(.6,e),a.addColorStop(1,t),n.fillStyle=a,n.fillRect(0,0,s,r);let o=Ps(11);n.lineWidth=1.4;for(let c=0;c<22;c++){let l=o()*s,h=o()*r,d=4+o()*14;n.strokeStyle="rgba(225,255,250,"+(.18+o()*.35).toFixed(2)+")",n.beginPath(),n.ellipse(l,h,d,d*.45,o()*3,0,Math.PI*1.3),n.stroke()}},!1)}function jE(){return Ji(256,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#1a0f2e"),n.addColorStop(.5,"#123a3a"),n.addColorStop(1,"#1a0f2e"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Ps(23);for(let r=0;r<40;r++){let a=s()*e,o=s()*t,c=s()<.5?"80,230,190":"170,120,255";i.strokeStyle="rgba("+c+","+(.25+s()*.45).toFixed(2)+")",i.lineWidth=1+s()*1.6;let l=14+s()*40;i.beginPath(),i.moveTo(a,o),i.quadraticCurveTo(a+l/2,o+(s()-.5)*6,a+l,o),i.stroke(),a+l>e&&(i.beginPath(),i.moveTo(a-e,o),i.lineTo(a+l-e,o),i.stroke())}})}function eM(){return Ji(64,64,(i,e,t)=>{let n=i.createRadialGradient(e/2,t/2,2,e/2,t/2,e/2);n.addColorStop(0,"rgba(255,255,255,0.95)"),n.addColorStop(.45,"rgba(215,248,255,0.55)"),n.addColorStop(1,"rgba(200,240,255,0)"),i.fillStyle=n,i.fillRect(0,0,e,t)},!1)}function ip(i){return Ji(64,64,(e,t,n)=>{let s=e.createRadialGradient(t/2,n/2,1,t/2,n/2,t/2);s.addColorStop(0,"rgba("+i+",0.9)"),s.addColorStop(.4,"rgba("+i+",0.35)"),s.addColorStop(1,"rgba("+i+",0)"),e.fillStyle=s,e.fillRect(0,0,t,n)},!1)}function tM(){return Ji(128,128,(i,e,t)=>{i.fillStyle="#3a2a24",i.fillRect(0,0,e,t);let n=Ps(5);for(let s=0;s<160;s++){let r=40+n()*40;i.fillStyle="rgba("+(r+20)+","+r+","+(r-8)+",0.5)",i.fillRect(n()*e,n()*t,2+n()*5,2+n()*5)}i.lineCap="round";for(let s=0;s<9;s++){let r=n()*e,a=n()*t;i.strokeStyle="rgba(255,110,30,0.95)",i.lineWidth=2.2,i.beginPath(),i.moveTo(r,a);for(let o=0;o<6;o++)r+=(n()-.5)*30,a+=8+n()*16,i.lineTo(r,a);i.stroke(),i.strokeStyle="rgba(255,220,120,0.8)",i.lineWidth=.9,i.stroke()}})}function nM(){return Ji(128,64,(i,e,t)=>{let n=i.createLinearGradient(0,0,0,t);n.addColorStop(0,"#0b1a4a"),n.addColorStop(.5,"#1d3f8f"),n.addColorStop(1,"#0b1a4a"),i.fillStyle=n,i.fillRect(0,0,e,t);let s=Ps(3);for(let r=0;r<90;r++){i.fillStyle="rgba(255,250,220,"+(.4+s()*.6).toFixed(2)+")";let a=s()<.15?2:1;i.fillRect(s()*e,s()*t,a,a)}i.strokeStyle="rgba(255,215,120,0.55)",i.lineWidth=1,i.beginPath();for(let r=0;r<=e;r+=4){let a=t/2+Math.sin(r*.1)*10;r===0?i.moveTo(r,a):i.lineTo(r,a)}i.stroke()})}function iM(){return Ji(128,64,(i,e,t)=>{i.fillStyle="#3b2a1e",i.fillRect(0,0,e,t);let n=Ps(31);for(let s=0;s<40;s++){let r=n()*t;i.strokeStyle="rgba("+(20+n()*40)+","+(14+n()*24)+",8,"+(.3+n()*.4).toFixed(2)+")",i.lineWidth=.8+n()*1.5,i.beginPath(),i.moveTo(0,r),i.bezierCurveTo(e*.3,r+(n()-.5)*5,e*.6,r+(n()-.5)*5,e,r),i.stroke()}})}var fc=class{scene;camera;anim=[];mist=[];foamTex;splash=0;splashCooldown=0;spartanSalute=0;prevFlash=0;fountainGlow;fountainPos={x:0,y:0};constructor(e,t){this.scene=e,this.camera=t,this.foamTex=eM(),this.buildPoseidonFountain(),this.buildCharonFerry(),this.buildTitans(),this.buildSpartans()}mesh(e,t,n,s,r,a){let o=new A(e,t);return o.position.set(n,s,r),a.add(o),o}addMist(e,t,n,s,r,a,o,c,l=.2){for(let h=0;h<s;h++){let d=new ft({map:this.foamTex,color:o,transparent:!0,opacity:c,depthWrite:!1,blending:wt}),u=new A(new zt(1,1),d);u.position.set(e,t,n),this.scene.add(u),this.mist.push({mesh:u,mat:d,base:new V(e+(h-(s-1)/2)*r*.45,t,n),phase:h/s,rise:a,size:r,drift:l})}}buildPoseidonFountain(){let e=new Ge,t=76,n=2711;e.scale.setScalar(1.2),e.position.set(ni(t),0,ii(n)),this.scene.add(e),this.fountainPos={x:t+30,y:n};let s=new ne({color:15328212,roughness:.42,metalness:.03}),r=new ne({color:13222576,roughness:.6,metalness:.03}),a=new ne({color:6121064,roughness:.95,metalness:.02,flatShading:!0}),o=new ne({color:4147017,roughness:.95,flatShading:!0}),c=new ne({color:12159548,roughness:.32,metalness:.9}),l=new ne({color:15122261,roughness:.25,metalness:.95}),h=new ne({color:14674404,roughness:.4,metalness:.03}),d=-1.55,u=new A(new Be(1.9,3.6,.7),a);u.position.set(.05,1.8,d),e.add(u);let p=Ps(17);for(let Oe=0;Oe<9;Oe++){let q=new A(new Zn(.28+p()*.22,0),Oe%2?o:a);q.position.set(-.8+p()*1.7,.3+p()*3.1,d+.3+p()*.12),q.rotation.set(p()*3,p()*3,p()*3),e.add(q)}let m=new A(new Be(2.05,.22,.85),r);m.position.set(.05,3.62,d),e.add(m);let x=tp();x.repeat.set(1,1.6);let g=new ft({map:x,transparent:!0,opacity:.9,depthWrite:!1}),f=new A(new zt(.95,2.75),g);f.position.set(.05,2.05,d+.37),e.add(f);let E=tp();E.repeat.set(.6,1.4);for(let Oe of[-.62,.72]){let q=new A(new zt(.26,2.2),new ft({map:E,transparent:!0,opacity:.72,depthWrite:!1}));q.position.set(Oe,1.8,d+.38),e.add(q)}this.anim.push(Oe=>{x.offset.y=Oe*.85%1,E.offset.y=Oe*.7%1});let _=np("#d8fffa","#3fd6d0","#0f7f96"),M=new ne({map:_,emissive:2086607,emissiveMap:_,emissiveIntensity:.55,roughness:.12,metalness:.1,transparent:!0,opacity:.94}),T=new A(new Tn(1,28),M);T.rotation.x=-Math.PI/2,T.scale.set(1,.62,1),T.position.set(.05,.035,d+.95),e.add(T);let b=new A(new Et(.98,.07,6,28),o);b.rotation.x=Math.PI/2,b.scale.set(1,.62,1),b.position.copy(T.position),e.add(b),this.anim.push(Oe=>{_.offset.x=Math.sin(Oe*.6)*.04,_.offset.y=Oe*.08%1,M.emissiveIntensity=.5+Math.sin(Oe*2.3)*.12+this.splash*.8}),this.addMist(ni(t)+.05,.25,ii(n)+d+.55,4,.55,.55,14679295,.55,.25),this.addMist(ni(t)+.05,.2,ii(n)+d+.9,3,.7,.9,12580095,.28,.3);let y=0,v=.55,H=new A(new pe(.92,.8,.3,24),s);H.position.set(y,.15,v),e.add(H);let S=new A(new Et(.9,.06,8,28),r);S.rotation.x=Math.PI/2,S.position.set(y,.3,v),e.add(S);let U=np("#e6fffb","#49d8e6","#1689b5"),F=new ne({map:U,emissive:2279648,emissiveMap:U,emissiveIntensity:.6,roughness:.1,metalness:.1}),G=new A(new Tn(.84,24),F);G.rotation.x=-Math.PI/2,G.position.set(y,.305,v),e.add(G),this.anim.push(Oe=>{U.rotation=Oe*.25,F.emissiveIntensity=.55+Math.sin(Oe*3.1)*.12+this.splash*.9}),this.fountainGlow=F;let Z=new A(new pe(.2,.28,.75,12),s);Z.position.set(y,.66,v),e.add(Z);let P=new A(new pe(.56,.34,.2,22),s);P.position.set(y,1.1,v),e.add(P);let O=new A(new Et(.55,.045,8,24),r);O.rotation.x=Math.PI/2,O.position.set(y,1.2,v),e.add(O);let W=new A(new Tn(.5,22),F);W.rotation.x=-Math.PI/2,W.position.set(y,1.205,v),e.add(W);let k=new A(new pe(.2,.24,.22,12),r);k.position.set(y,1.3,v),e.add(k);let Y=new ft({color:11071999,transparent:!0,opacity:.7,depthWrite:!1,blending:wt});for(let Oe=0;Oe<4;Oe++){let q=Oe/4*Math.PI*2+Math.PI/4,$=y+Math.cos(q)*.5,le=v+Math.sin(q)*.5,ue=y+Math.cos(q)*.78,te=v+Math.sin(q)*.78,me=new Yi(new V($,1.18,le),new V(($+ue)/2+Math.cos(q)*.12,1.05,(le+te)/2+Math.sin(q)*.12),new V(ue,.33,te)),Te=new A(new jn(me,10,.028,5,!1),Y);e.add(Te)}this.anim.push(Oe=>{Y.opacity=.6+Math.sin(Oe*7)*.12+this.splash*.25});for(let Oe=0;Oe<3;Oe++){let q=Math.PI*.5+(Oe-1)*.95,$=y+Math.cos(q)*.9,le=v+Math.sin(q)*.9,ue=new A(new Me(.1,8,6),c);ue.scale.set(1,.85,1.25),ue.position.set($,.4,le),e.add(ue);let te=new A(new _t(.06,.14,6),c);te.position.set($+Math.cos(q)*.1,.37,le+Math.sin(q)*.1),te.rotation.z=-Math.cos(q)*Math.PI/2,te.rotation.x=Math.sin(q)*Math.PI/2,e.add(te);let me=new Yi(new V($+Math.cos(q)*.15,.37,le+Math.sin(q)*.15),new V($+Math.cos(q)*.34,.42,le+Math.sin(q)*.34),new V($+Math.cos(q)*.42,.02,le+Math.sin(q)*.42));e.add(new A(new jn(me,8,.022,5,!1),Y))}let Q=new Ge;Q.position.set(y,1.41,v),Q.rotation.y=.35,e.add(Q);for(let Oe of[-1,1]){let q=new A(new un(.065,.34,3,8),h);q.position.set(Oe*.075,.24,Oe*.02),Q.add(q)}let de=new A(new pe(.13,.2,.42,10),h);de.position.y=.5,Q.add(de);let _e=new A(new pe(.16,.13,.36,10),h);_e.position.y=.86,Q.add(_e);let Ne=new A(new Et(.15,.045,6,14,Math.PI*1.2),r);Ne.position.set(0,.98,0),Ne.rotation.set(Math.PI/2.3,0,.6),Q.add(Ne);let re=new A(new Et(.135,.02,6,14),l);re.rotation.x=Math.PI/2,re.position.y=.7,Q.add(re);let ce=new A(new un(.045,.3,3,6),h);ce.position.set(.2,1,.02),ce.rotation.z=-.35,Q.add(ce);let Ce=new A(new un(.045,.28,3,6),h);Ce.position.set(-.2,.86,.04),Ce.rotation.z=.5,Q.add(Ce);let Pe=new A(new Me(.105,10,8),h);Pe.position.y=1.15,Q.add(Pe);let we=new A(new _t(.085,.24,8),r);we.position.set(0,1.02,.06),we.rotation.x=Math.PI,Q.add(we);let ke=new A(new Me(.11,10,8,0,Math.PI*2,0,Math.PI*.55),r);ke.position.y=1.17,Q.add(ke);let ut=new A(new pe(.1,.1,.05,10),l);ut.position.y=1.26,Q.add(ut);for(let Oe=0;Oe<5;Oe++){let q=Oe/5*Math.PI*2,$=new A(new _t(.018,.07,4),l);$.position.set(Math.cos(q)*.09,1.31,Math.sin(q)*.09),Q.add($)}let tt=new A(new pe(.018,.018,1.75,6),c);tt.position.set(.28,.95,.05),Q.add(tt);let pt=new A(new Be(.22,.025,.025),l);pt.position.set(.28,1.72,.05),Q.add(pt);for(let Oe of[-.1,0,.1]){let q=new A(new pe(.012,.012,Oe===0?.26:.2,5),l);q.position.set(.28+Oe,1.72+(Oe===0?.13:.1),.05),Q.add(q);let $=new A(new _t(.022,.07,5),l);$.position.set(.28+Oe,1.72+(Oe===0?.29:.23),.05),Q.add($)}Q.scale.setScalar(1.05)}charonBoat;souls=[];styxTex;lanternMat;charonRoot;charonX=197;charonFace=0;soulOrb;soulHalo;soulWisps=[];soulRing;charonDebug={x:197,y:0,soul:0,active:!1,orbVisible:!1,orbY:0,lantern:0};buildCharonFerry(){let e=new Ge;e.position.set(0,.46,ii(dc)),this.charonRoot=e,this.scene.add(e),this.styxTex=jE(),this.styxTex.repeat.set(1.5,1);let t=new ne({map:this.styxTex,emissive:4186296,emissiveMap:this.styxTex,emissiveIntensity:.75,roughness:.18,metalness:.1,transparent:!0,opacity:.9}),n=new A(new zt(18.6,1.7),t);n.rotation.x=-Math.PI/2,n.position.y=.025,e.add(n);let s=new ft({color:9071871,transparent:!0,opacity:.35,blending:wt,depthWrite:!1});for(let P of[-1,1]){let O=new A(new zt(18.6,.06),s);O.rotation.x=-Math.PI/2,O.position.set(0,.03,P*.53),e.add(O)}this.anim.push(P=>{this.styxTex.offset.x=-(P*.06)%1,t.emissiveIntensity=.7+Math.sin(P*1.7)*.15}),this.addMist(ni(110),.58,ii(dc),3,.6,.7,10485728,.2,.35),this.addMist(ni(290),.58,ii(dc),3,.6,.7,10485728,.2,.35);let r=new Ge;r.scale.setScalar(1.2),e.add(r),this.charonBoat=r;let a=new ne({map:iM(),color:9074016,roughness:.85,metalness:.02}),o=new ne({color:2365971,roughness:.9}),c=new ne({color:3816e3,roughness:.5,metalness:.8}),l=new A(new Me(.5,16,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),a);l.scale.set(2.3,.62,.78),l.position.y=.3,r.add(l);let h=new A(new Me(.46,14,8,0,Math.PI*2,Math.PI*.5,Math.PI*.5),o);h.scale.set(2.2,.5,.66),h.position.y=.33,r.add(h);let d=new A(new Et(.5,.035,6,28),o);d.rotation.x=Math.PI/2,d.scale.set(2.3,.78,1),d.position.y=.3,r.add(d);let u=new A(new Et(.28,.035,6,12,Math.PI*.7),a);u.position.set(1.02,.3,0),u.rotation.z=-Math.PI*.25,r.add(u);let p=new A(new pe(.03,.04,.35,6),a);p.position.set(-1.08,.42,0),r.add(p);let m=ip("150,255,170"),x=new A(new zt(.7,.7),new ft({map:m,transparent:!0,depthWrite:!1,blending:wt}));x.position.set(1.2,.62,0),r.add(x),this.lanternMat=new ne({color:12582864,emissive:8257438,emissiveIntensity:2.4,roughness:.3});let g=new A(new pe(.055,.07,.13,6),this.lanternMat);g.position.set(1.2,.5,0),r.add(g);let f=new A(new _t(.075,.06,6),c);f.position.set(1.2,.59,0),r.add(f);let E=new A(new pe(.008,.008,.12,4),c);E.position.set(1.2,.67,0),r.add(E);let _=new ne({color:1841186,roughness:.9}),M=new ne({color:14209728,roughness:.6}),T=new Ge;T.position.set(-.78,.3,0),r.add(T);let b=new A(new pe(.1,.2,.62,8),_);b.position.y=.31,T.add(b);let y=new A(new Me(.13,10,8,0,Math.PI*2,0,Math.PI*.7),_);y.position.y=.7,T.add(y);let v=new A(new Me(.075,8,6),M);v.position.set(.05,.66,0),T.add(v);let H=new ft({color:10354623});for(let P of[-1,1]){let O=new A(new Me(.016,5,4),H);O.position.set(.11,.68,P*.03),T.add(O)}let S=new A(new pe(.016,.02,1.7,6),a);S.position.set(.12,.55,.16),S.rotation.z=.28,S.rotation.x=-.12,T.add(S);let U=new ft({color:12578528,transparent:!0,opacity:.55,depthWrite:!1,blending:wt}),F=new ft({color:14221298,transparent:!0,opacity:.7,depthWrite:!1,blending:wt});for(let P=0;P<4;P++){let O=new Ge,W=-.42+P*.3;O.position.set(W,.26,P%2?.1:-.1);let k=new A(new _t(.12,.36,8),U);k.position.y=.18,O.add(k);let Y=new A(new Me(.07,8,6),F);Y.position.y=.38,O.add(Y),r.add(O),this.souls.push(O)}let G=new ft({color:14221288,transparent:!0,opacity:.95,blending:wt,depthWrite:!1});this.soulOrb=new A(new Me(.3,12,10),G),this.soulOrb.visible=!1,this.scene.add(this.soulOrb);let Z=ip("120,255,215");this.soulHalo=new A(new zt(2,2),new ft({map:Z,color:16769162,transparent:!0,opacity:.9,depthWrite:!1,blending:wt})),this.soulHalo.visible=!1,this.scene.add(this.soulHalo),this.soulRing=new A(new Et(.42,.035,6,24),new ft({color:8257496,transparent:!0,opacity:.8,depthWrite:!1,blending:wt})),this.soulRing.rotation.x=Math.PI/2,this.soulRing.visible=!1,this.scene.add(this.soulRing);for(let P=0;P<6;P++){let O=new A(new Me(.06,6,5),new ft({color:P%2?16769162:9109472,transparent:!0,opacity:.85,depthWrite:!1,blending:wt}));O.visible=!1,this.scene.add(O),this.soulWisps.push(O)}this.anim.push(P=>{r.position.y=.04+Math.sin(P*1.6)*.025,r.rotation.z=Math.cos(P*1.6)*.035,r.rotation.x=Math.sin(P*1.1)*.05,r.rotation.y=this.charonFace,x.quaternion.copy(this.camera.quaternion),x.rotateZ(0),this.lanternMat.emissiveIntensity=2.1+Math.sin(P*9)*.25+Math.sin(P*23)*.12;for(let O=0;O<this.souls.length;O++){let W=this.souls[O];W.position.y=.26+Math.sin(P*2.2+O*1.3)*.035,W.rotation.z=Math.sin(P*1.4+O)*.08}T.rotation.z=Math.sin(P*1.2)*.04})}atlasGlobe;kronos;hyperion;lavaMat;buildTitans(){let e=new ne({color:5919050,roughness:.95,flatShading:!0}),t=new ne({color:14998731,roughness:.45}),n=new ne({color:11039802,roughness:.38,metalness:.85}),s=new ne({color:14726734,roughness:.28,metalness:.95}),r=(a,o,c)=>{let l=new A(new Zn(c,0),o);l.scale.set(1,.55,.8),l.position.y=.25,a.add(l)};{let a=new Ge;a.position.set(ni(58),0,ii(1420.8)),a.rotation.y=.9,a.scale.setScalar(1.15),this.scene.add(a),r(a,e,.75);let o=new Ge;o.position.y=.45,a.add(o);let c=new A(new un(.11,.45,3,8),n);c.rotation.x=Math.PI/2,c.position.set(-.16,.12,-.12),o.add(c);let l=new A(new un(.12,.36,3,8),n);l.position.set(.17,.3,.2),l.rotation.x=-.2,o.add(l);let h=new A(new un(.1,.34,3,8),n);h.position.set(.17,.25,.42),o.add(h);let d=new A(new pe(.24,.27,.26,10),t);d.position.y=.62,o.add(d);let u=new A(new pe(.34,.24,.7,10),n);u.position.set(0,1.08,.02),u.rotation.x=.18,o.add(u);let p=new A(new Me(.3,10,8),n);p.scale.set(1.15,.7,.75),p.position.set(0,1.3,.08),o.add(p);for(let y of[-1,1]){let v=new A(new un(.1,.42,3,8),n);v.position.set(y*.4,1.5,.02),v.rotation.z=y*.35,o.add(v);let H=new A(new un(.085,.4,3,8),n);H.position.set(y*.36,1.95,.1),H.rotation.x=-.25,o.add(H)}let m=new A(new Me(.17,10,8),n);m.position.set(0,1.62,.12),m.rotation.x=-.35,o.add(m);let x=new A(new _t(.11,.26,7),t);x.position.set(0,1.46,.24),x.rotation.x=Math.PI,o.add(x);let g=new A(new Me(.18,10,8,0,Math.PI*2,0,Math.PI*.55),t);g.position.set(0,1.65,.1),o.add(g);let f=new Ge;f.position.set(0,2.55,.08),o.add(f),this.atlasGlobe=f;let E=nM(),_=new A(new Me(.52,20,14),new ne({map:E,emissive:7314687,emissiveMap:E,emissiveIntensity:.9,roughness:.3}));f.add(_);let M=new ft({color:16767352,transparent:!0,opacity:.85,blending:wt,depthWrite:!1}),T=new A(new Et(.72,.018,6,40),M);T.rotation.x=Math.PI/2.4,f.add(T);let b=new A(new Et(.64,.012,6,40),new ft({color:10475775,transparent:!0,opacity:.7,blending:wt,depthWrite:!1}));b.rotation.x=Math.PI/1.8,b.rotation.y=.6,f.add(b),this.anim.push(y=>{_.rotation.y=y*.35,T.rotation.z=y*.5,b.rotation.z=-y*.4,o.position.y=.45+Math.sin(y*1.1)*.02})}{let a=new Ge;a.position.set(ni(322),0,ii(2810.9)),a.scale.setScalar(1.45),a.rotation.y=-1,this.scene.add(a),this.kronos=a;let o=new ne({color:2038306,roughness:.35,metalness:.3}),c=new ne({color:5914404,roughness:.45,metalness:.8});r(a,new ne({color:2893356,roughness:.95,flatShading:!0}),.8);let l=new Ge;l.position.y=.45,a.add(l);for(let b of[-1,1]){let y=new A(new un(.13,.75,3,8),c);y.position.set(b*.17,.5,0),l.add(y)}let h=new A(new pe(.28,.42,.9,10),o);h.position.y=.75,l.add(h);let d=new A(new pe(.36,.27,.75,10),c);d.position.y=1.45,l.add(d);let u=new A(new Me(.34,10,8),c);u.scale.set(1.25,.6,.8),u.position.y=1.75,l.add(u);let p=new A(new Me(.18,10,8),c);p.position.set(0,2.05,.03),l.add(p);let m=new A(new _t(.13,.38,7),o);m.position.set(0,1.84,.14),m.rotation.x=Math.PI,l.add(m);let x=new A(new pe(.17,.18,.1,8),s);x.position.y=2.22,l.add(x);for(let b=0;b<6;b++){let y=b/6*Math.PI*2,v=new A(new _t(.035,.16,4),s);v.position.set(Math.cos(y)*.16,2.33,Math.sin(y)*.16),l.add(v)}let g=new A(new un(.1,.6,3,8),c);g.position.set(.46,1.45,.12),g.rotation.x=-.5,l.add(g);let f=new A(new un(.1,.6,3,8),c);f.position.set(-.44,1.4,.1),f.rotation.x=-.35,l.add(f);let E=new A(new pe(.035,.04,3,6),new ne({color:3811868,roughness:.8}));E.position.set(.5,1.55,.38),E.rotation.z=-.08,l.add(E);let _=new Yi(new V(.5,3,.38),new V(-.2,3.35,.38),new V(-.95,2.75,.38)),M=new A(new jn(_,14,.055,5,!1),new ne({color:13225170,roughness:.22,metalness:.95}));M.scale.z=.35,l.add(M);let T=new ft({color:16734778});for(let b of[-1,1]){let y=new A(new Me(.025,5,4),T);y.position.set(b*.06,2.07,.19),l.add(y)}this.anim.push(b=>{l.rotation.z=Math.sin(b*.8)*.025,l.scale.y=1+Math.sin(b*1.3)*.012,E.rotation.x=Math.sin(b*.8)*.03})}{let a=new Ge;a.position.set(ni(320),0,ii(1126.4)),a.scale.setScalar(1.45),a.rotation.y=-1.1,this.scene.add(a),this.hyperion=a;let o=tM();this.lavaMat=new ne({map:o,color:11575448,emissive:16734740,emissiveMap:o,emissiveIntensity:1.1,roughness:.85,flatShading:!0});let c=this.lavaMat;r(a,c,.85);let l=new Ge;l.position.y=.4,a.add(l);for(let m of[-1,1]){let x=new A(new pe(.16,.2,.9,7),c);x.position.set(m*.2,.45,0),l.add(x)}let h=new A(new pe(.42,.3,.95,7),c);h.position.y=1.35,l.add(h);for(let m of[-1,1]){let x=new A(new pe(.12,.15,.95,6),c);x.position.set(m*.55,1.35,.05),x.rotation.z=m*.55,l.add(x);let g=new A(new Zn(.16,0),c);g.position.set(m*.8,.95,.1),l.add(g)}let d=new A(new Zn(.22,0),c);d.position.y=2.05,l.add(d);let u=new ft({color:16757306});for(let m=0;m<7;m++){let x=-Math.PI*.1+m/6*Math.PI*1.2,g=new A(new _t(.035,.28,4),u);g.position.set(Math.cos(x)*.26,2.1+Math.sin(x)*.26,-.02),g.rotation.z=x-Math.PI/2,l.add(g)}let p=new ft({color:16769162});for(let m of[-1,1]){let x=new A(new Me(.03,5,4),p);x.position.set(m*.07,2.07,.2),l.add(x)}this.anim.push(m=>{l.position.y=.4+Math.sin(m*.7)*.05,l.rotation.x=Math.sin(m*.7)*.02,this.lavaMat.emissiveIntensity=.95+Math.sin(m*2.4)*.35})}}spartanMeshes=[];spartanRoot=[];spartanLocal=[];spartanDummy=new fn;spartanPart=new kt;spartanShieldMat;spartanWave=0;buildSpartans(){let e=new ne({color:12158268,roughness:.34,metalness:.9}),t=new ne({color:10688027,roughness:.8,side:Nt}),n=new ne({color:9071173,roughness:.55,metalness:.35}),s=Ji(64,64,(f,E,_)=>{f.fillStyle="#b9853c",f.fillRect(0,0,E,_);let M=f.createRadialGradient(E/2,_/2,2,E/2,_/2,E/2);M.addColorStop(0,"#e2b25a"),M.addColorStop(1,"#8a5e24"),f.fillStyle=M,f.beginPath(),f.arc(E/2,_/2,E/2-2,0,Math.PI*2),f.fill(),f.strokeStyle="#7a1418",f.lineWidth=6,f.lineCap="round",f.beginPath(),f.moveTo(E*.5,_*.22),f.lineTo(E*.28,_*.78),f.stroke(),f.beginPath(),f.moveTo(E*.5,_*.22),f.lineTo(E*.72,_*.78),f.stroke()},!1);this.spartanShieldMat=new ne({map:s,roughness:.35,metalness:.85,emissive:16756816,emissiveIntensity:0});let r=(f,E,_,M,T=0,b=0,y=0)=>{let v=f.index?f.toNonIndexed():f,H=new kt().compose(new V(E,_,M),new Nn().setFromEuler(new qn(T,b,y)),new V(1,1,1));return v.applyMatrix4(H),v},a=ti([r(new pe(.045,.04,.36,5),-.06,.18,0),r(new pe(.045,.04,.36,5),.06,.18,0),r(new pe(.13,.1,.32,6),0,.62,0),r(new Me(.088,7,5,0,Math.PI*2,0,Math.PI*.62),0,.85,0),r(new pe(.084,.078,.1,7,1,!0),0,.8,0)],!1),o=ti([r(new pe(.1,.14,.16,6),0,.4,0),r(new zt(.26,.62),0,.46,-.12,.08,0,0),r(new Be(.04,.07,.22),0,.98,-.01),r(new Et(.1,.026,4,8,Math.PI),0,.9,-.01,0,Math.PI/2,0)],!1),c=ti([r(new pe(.21,.21,.03,10),0,0,0)],!1),l=ti([r(new pe(.012,.012,1.25,4),0,.35,0),r(new _t(.028,.12,4),0,1.03,0)],!1),h=[a,o,c,l],d=[e,t,this.spartanShieldMat,n],u=["bronze","crimson","shield","spear"];for(let f=0;f<4;f++){let E=new or(h[f],d[f],300);E.name="spartan300-"+u[f],E.frustumCulled=!0,E.castShadow=!1,E.receiveShadow=!1,E.instanceMatrix.setUsage(ec),this.scene.add(E),this.spartanMeshes.push(E)}for(let f=0;f<4;f++)this.spartanLocal.push([]);for(let f of[-1,1])for(let E=0;E<4;E++){let _=new fn;E===2&&(_.position.set(0,.55,.2),_.rotation.set(Math.PI/2,0,0)),E===3&&(_.position.set(f<0?.14:-.14,.55,.02),_.rotation.set(-.12,0,f<0?-.42:.42)),_.updateMatrix(),this.spartanLocal[E].push(_.matrix.clone())}let p=5,m=30,x=1920,g=2437.1;for(let f of[-1,1])for(let E=0;E<p;E++)for(let _=0;_<m;_++){let M=f<0?27+E*11:367-E*11,T=x+(_+E%2*.5)*((g-x)/m);this.spartanRoot.push({x:M,y:T,side:f,rank:E,phase:_*.37+E*.9+(f>0?.5:0)})}this.buildArrows(),this.updateSpartanInstances(0,[],0);for(let f of this.spartanMeshes)f.computeBoundingSphere(),f.computeBoundingBox();globalThis.__spartan300={instances:this.spartanRoot.length,layers:this.spartanMeshes.map(f=>({name:f.name,count:f.count})),left:this.spartanRoot.filter(f=>f.side<0).length,right:this.spartanRoot.filter(f=>f.side>0).length}}arrowMesh;arrows=[];arrowDummy=new fn;arrowDir=new V;arrowUp=new V(0,1,0);shellAmt=0;shellTimer=0;arrowVolleyCd=0;shieldObj=new fn;spearObj=new fn;buildArrows(){let t=new pe(.045,.045,1.15,5).toNonIndexed(),n=new _t(.09,.22,5).toNonIndexed();n.translate(0,.68,0);let s=new zt(.16,.28).toNonIndexed();s.translate(0,-.46,0);let r=s.clone();r.rotateY(Math.PI/2);let a=ti([t,n,s,r],!1),o=a.getAttribute("position"),c=new Float32Array(o.count*3),l=new Je(3810838),h=new Je(16761434),d=new Je(12852772),u=t.getAttribute("position").count,p=n.getAttribute("position").count;for(let x=0;x<o.count;x++){let g=x<u?l:x<u+p?h:d;c[x*3]=g.r,c[x*3+1]=g.g,c[x*3+2]=g.b}a.setAttribute("color",new xn(c,3));let m=new ne({vertexColors:!0,roughness:.6,side:Nt,emissive:5579264,emissiveIntensity:.6});this.arrowMesh=new or(a,m,32),this.arrowMesh.name="spartan300-arrows",this.arrowMesh.frustumCulled=!1,this.arrowMesh.instanceMatrix.setUsage(ec),this.scene.add(this.arrowMesh),this.arrowDummy.scale.setScalar(0),this.arrowDummy.updateMatrix();for(let x=0;x<32;x++)this.arrows.push({active:!1,t:0,dur:1,x0:0,y0:0,z0:0,x1:0,z1:0,h:0}),this.arrowMesh.setMatrixAt(x,this.arrowDummy.matrix)}fireVolley(e){let t=0;for(let n=0;n<this.arrows.length&&t<16;n++){let s=this.arrows[n];if(s.active)continue;let r=t%2===0,a=t*37%11/10-.5,o=e-40+a*150+(r?0:25);s.active=!0,s.t=-t*.045,s.dur=.95+t%3*.08,s.x0=r?40:354,s.x1=r?350:44,s.y0=o,s.z0=1.3,s.z1=.35,s.h=3.4+t%4*.35,s.y1=o-70-a*40,t++}}updateArrows(e){let t=this.arrowDummy,n=!1;for(let s=0;s<this.arrows.length;s++){let r=this.arrows[s];if(!r.active)continue;if(n=!0,r.t+=e,r.t<0){t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let a=r.t/r.dur;if(a>=1){r.active=!1,t.scale.setScalar(0),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix);continue}let o=r.y1,c=u=>ni(r.x0+(r.x1-r.x0)*u),l=u=>ii(r.y0+(o-r.y0)*u),h=u=>r.z0+(r.z1-r.z0)*u+r.h*4*u*(1-u),d=Math.min(1,a+.02);this.arrowDir.set(c(d)-c(a),h(d)-h(a),l(d)-l(a)).normalize(),t.position.set(c(a),h(a),l(a)),t.quaternion.setFromUnitVectors(this.arrowUp,this.arrowDir),t.scale.setScalar(2.1),t.updateMatrix(),this.arrowMesh.setMatrixAt(s,t.matrix)}(n||this.arrowsDirty)&&(this.arrowMesh.instanceMatrix.needsUpdate=!0),this.arrowsDirty=n}arrowsDirty=!1;updateSpartanInstances(e,t,n,s=1/60){let r=this.spartanDummy,a=1.55,o=0,c=2176;for(let x of t)x.dead||x.y>1920&&x.y<2470.4&&(x.x<110||x.x>284)&&(o=1,c=x.y);this.shellTimer+=s;let l=this.shellTimer%11<3.2?1:0,h=Math.max(o,l,n>.05?1:0),d=this.shellAmt;this.shellAmt+=(h-this.shellAmt)*Math.min(1,s*5),this.arrowVolleyCd-=s,h>0&&this.shellAmt>=.35&&this.arrowVolleyCd<=0&&(this.fireVolley(o?c:2176),this.arrowVolleyCd=1.35);let u=this.shellAmt,p=this.shieldObj,m=this.spearObj;for(let x=0;x<this.spartanRoot.length;x++){let g=this.spartanRoot[x],f=0;for(let F of t){if(F.dead||!(g.side<0?F.x<120:F.x>274))continue;let Z=g.y-F.y,P=Math.exp(-(Z*Z)/9800);P>f&&(f=P)}f*=.55+.45*o;let E=Math.sin(e*1.8+g.phase*.15),_=g.side<0?1:-1,M=f*(1-g.rank*.12),T=g.rank===4,b=T?u*.22:u*.05;r.position.set(ni(g.x+_*M*7),E*.012+M*.05,ii(g.y-M*9)),r.rotation.set(-M*.32,g.side<0?Math.PI/2:-Math.PI/2,_*E*.02),r.scale.set(a,a*(1+E*.015)*(1-b),a),r.updateMatrix();let y=g.side<0?0:1;for(let F=0;F<2;F++)this.spartanPart.multiplyMatrices(r.matrix,this.spartanLocal[F][y]),this.spartanMeshes[F].setMatrixAt(x,this.spartanPart);T?(p.position.set(0,.55-u*.04,.2+u*.08),p.rotation.set(Math.PI/2,0,0),p.scale.setScalar(1+u*.12)):(p.position.set(0,.55+u*.62,.2-u*.18),p.rotation.set(Math.PI/2-u*(Math.PI/2),0,0),p.scale.setScalar(1+u*.1)),p.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,p.matrix),this.spartanMeshes[2].setMatrixAt(x,this.spartanPart);let v=e*11-g.y*.02+g.rank*.6,H=Math.max(u,f)*Math.max(0,Math.sin(v)),S=H*H,U=g.side<0?.14:-.14;m.position.set(U,.55+S*.02,.02+S*.42),m.rotation.set(-.12-(1-u)*0+u*1.25-S*.1,0,(F=>F<0?-.42*(1-u):.42*(1-u))(g.side)),m.updateMatrix(),this.spartanPart.multiplyMatrices(r.matrix,m.matrix),this.spartanMeshes[3].setMatrixAt(x,this.spartanPart)}for(let x of this.spartanMeshes)x.instanceMatrix.needsUpdate=!0;this.spartanShieldMat.emissiveIntensity=Math.max(o*.25,n,u*.18)*(.7+.3*Math.sin(e*12)),this.updateArrows(s)}update(e,t,n=0){let s=e.time;this.updateCharon(e,t);for(let a of this.anim)a(s,t);for(let a of this.mist){let o=(s*.35+a.phase)%1;a.mesh.position.set(a.base.x+Math.sin(s*.9+a.phase*6)*a.drift,a.base.y+o*a.rise,a.base.z);let c=a.size*(.6+o*.8);a.mesh.scale.set(c,c,1),a.mesh.quaternion.copy(this.camera.quaternion);let l=Math.sin(o*Math.PI);a.mat.opacity=l*(.5+this.splash*.5)}let r=Math.max(e.bumperFlash[2]||0,e.bumperFlash[3]||0);r>.6&&this.prevFlash<=.6&&(this.splash=1),this.prevFlash=r;for(let a of e.balls)a.dead||Math.abs(a.y-this.fountainPos.y)<90&&a.x<80&&(this.splash=Math.max(this.splash,.6));this.splash=Math.max(0,this.splash-t*1.6),this.updateSpartanInstances(s,e.balls,n,t)}updateCharon(e,t){let n=e.time,s=this.charonBoat,r=e.charonSoul,a=!!r&&r.active,o=197+Math.sin(n*.35)*60,c=1.2;if(a&&r)o=r.x,c=7.5;else{let m=null;for(let x of e.balls)x.dead||x.shooter||(!m||x.y>m.y)&&(m=x);m&&m.y>2150&&(o=m.x,c=2.2)}o=Math.max(64,Math.min(330,o));let l=this.charonX;this.charonX+=(o-this.charonX)*Math.min(1,t*c);let h=(this.charonX-l)/Math.max(1e-4,t);s.position.x=ni(this.charonX);let u=(h>6?0:h<-6?Math.PI:this.charonFace)-this.charonFace;for(;u>Math.PI;)u-=Math.PI*2;for(;u<-Math.PI;)u+=Math.PI*2;this.charonFace+=u*Math.min(1,t*3);let p=0;if(a&&r){p=Math.max(0,Math.min(1,r.t/1.1));let m=ni(r.x),x=ii(r.y),g=new V(1.2,.55,0);s.localToWorld(g);let f=Math.max(0,Math.min(1,(p-.18)/.62)),E=f*f*(3-2*f),_=m+(g.x-m)*E,M=x+(g.z-x)*E,T=.9+Math.sin(E*Math.PI)*1.1+E*(g.y-.9),b=p>.08&&p<.97;this.soulOrb.visible=b,this.soulHalo.visible=b,this.soulRing.visible=b;let y=.6+Math.sin(Math.min(1,p/.3)*Math.PI*.5)*.6;this.soulOrb.position.set(_,T,M),this.soulOrb.renderOrder=5,this.soulHalo.renderOrder=6,this.soulOrb.scale.setScalar(y*(1-Math.max(0,p-.85)/.15*.7)),this.soulHalo.position.set(_,T,M),this.soulHalo.quaternion.copy(this.camera.quaternion),this.soulHalo.scale.setScalar(y*(1+Math.sin(n*14)*.08)),this.soulRing.position.set(_,T-.05,M),this.soulRing.scale.setScalar(.6+E*.8),this.soulRing.rotation.z=n*3;for(let v=0;v<this.soulWisps.length;v++){let H=this.soulWisps[v],S=(n*.9+v/this.soulWisps.length)%1,U=v*1.05+n*2.4;H.visible=b,H.position.set(_+Math.cos(U)*.32*(1-S*.5),T-.3+S*1,M+Math.sin(U)*.32*(1-S*.5)),H.scale.setScalar(.6+(1-S)*.8)}this.lanternMat.emissiveIntensity=2.4+5.5*Math.sin(Math.min(1,p/.9)*Math.PI)}else if(this.soulOrb.visible){this.soulOrb.visible=!1,this.soulHalo.visible=!1,this.soulRing.visible=!1;for(let m of this.soulWisps)m.visible=!1}this.charonDebug.x=Math.round(this.charonX),this.charonDebug.y=dc,this.charonDebug.soul=+p.toFixed(3),this.charonDebug.active=a,this.charonDebug.orbVisible=this.soulOrb.visible,this.charonDebug.orbY=+this.soulOrb.position.y.toFixed(2),this.charonDebug.lantern=+this.lanternMat.emissiveIntensity.toFixed(2)}};var ap=.05,Ir=i=>(i-420*.5)*ap,hu=i=>(i-3200*.5)*ap;function sM(i){let e=i.toLowerCase();return e.includes("shade")?"shade":e.includes("cerberus")||e.includes("hound")?"hound":e.includes("serpent")||e.includes("hydra")?"serpent":e.includes("cyclops")?"cyclops":e.includes("harpy")?"harpy":e.includes("bull")||e.includes("minotaur")||e.includes("talos")?"bull":e.includes("gorgon")||e.includes("medusa")?"gorgon":e.includes("titan")?"brute":"guardian"}var rM=[8084735,3127039,16730666,16769658,16758579,13162751,16742938,10473727,14191871,16773536],rp=6,pc=class{scene;root=new Ge;slots=[];flashMat;gSphere=new Me(1,14,10);gSphereLo=new Me(1,10,8);gCone=new _t(1,1,8);gCyl=new pe(1,1,1,10);gBox=new Be(1,1,1);gRing=new pi(.78,1,28);gate=new Ge;gateBarrier;gateBarrierMat;gateGoldMat;gateShards=[];gateWasOpen=!1;gateOpenAnim=0;heroAura;heroAuraMat;heroRing;heroRingMat;heroMat;tail=[];tailMats=[];hist=[];onEnemyDeath=null;onGateShatter=null;constructor(e){this.scene=e,this.scene.add(this.root),this.root.visible=!1,this.flashMat=new ft({color:16777215,toneMapped:!1});for(let t=0;t<rp;t++)this.slots.push(this.buildMonster());this.buildGate(),this.buildHero()}mkPart(e,t,n,s,r,a,o,c,l,h,d=0,u=0,p=0){let m=new A(t,n);return m.position.set(r,a,o),m.scale.set(c,l,h),m.rotation.set(d,u,p),m.castShadow=!1,m.receiveShadow=!1,e.add(m),s.push({mesh:m,base:n}),m}buildMonster(){let e=new Ge;e.visible=!1,this.root.add(e);let t=[],n=new ne({color:6975632,roughness:.5,metalness:.2,emissive:new Je(2236996),emissiveIntensity:.45}),s=new ne({color:14201434,roughness:.35,metalness:.7,emissive:new Je(5913096),emissiveIntensity:.5}),r=new ft({color:16726843,toneMapped:!1}),a=new ne({color:10475775,roughness:.4,metalness:0,emissive:new Je(5224703),emissiveIntensity:1.8,transparent:!0,opacity:.86,depthWrite:!1}),o=this.mkPart.bind(this),c=new ft({color:16731498,transparent:!0,opacity:.7,blending:wt,depthWrite:!1,toneMapped:!1,side:Nt}),l=new A(this.gRing,c);l.rotation.x=-Math.PI/2,l.position.y=.06,e.add(l);let h=new Ge;o(h,this.gCone,a,t,0,.75,0,.62,1.5,.62),o(h,this.gSphere,a,t,0,1.45,0,.46,.5,.46),o(h,this.gSphereLo,r,t,-.16,1.5,.38,.08,.1,.06),o(h,this.gSphereLo,r,t,.16,1.5,.38,.08,.1,.06),o(h,this.gCone,a,t,-.5,.95,0,.16,.7,.16,0,0,.9),o(h,this.gCone,a,t,.5,.95,0,.16,.7,.16,0,0,-.9),e.add(h);let d=new Ge;o(d,this.gSphere,n,t,0,.72,-.1,.55,.46,.85);for(let[F,G]of[[-.32,.42],[.32,.42],[-.32,-.6],[.32,-.6]])o(d,this.gCyl,n,t,F,.3,G,.12,.6,.12);o(d,this.gCone,n,t,0,1,-.95,.1,.8,.1,-.9,0,0);let u=(F,G,Z,P,O)=>{o(F,this.gSphere,n,t,G,Z,P,.34*O,.32*O,.36*O),o(F,this.gBox,n,t,G,Z-.08*O,P+.36*O,.34*O,.2*O,.42*O),o(F,this.gCone,s,t,G-.2*O,Z+.32*O,P-.05*O,.1*O,.34*O,.08*O),o(F,this.gCone,s,t,G+.2*O,Z+.32*O,P-.05*O,.1*O,.34*O,.08*O),o(F,this.gSphereLo,r,t,G-.14*O,Z+.06*O,P+.3*O,.06*O,.06*O,.05*O),o(F,this.gSphereLo,r,t,G+.14*O,Z+.06*O,P+.3*O,.06*O,.06*O,.05*O)},p=new Ge;u(p,0,1.05,.72,1),d.add(p);let m=new Ge;u(m,0,1.2,.72,1),u(m,-.52,1.02,.6,.85),u(m,.52,1.02,.6,.85),d.add(m),e.add(d);let x=new Ge,g=new A(new Et(.62,.2,8,20),n);g.rotation.x=Math.PI/2,g.position.y=.22,x.add(g),t.push({mesh:g,base:n});let f=new A(new Et(.4,.17,8,18),n);f.rotation.x=Math.PI/2,f.position.y=.52,x.add(f),t.push({mesh:f,base:n});let E=[],_=(F,G)=>{let Z=new Ge;o(Z,this.gCyl,n,t,F*.5,1.05,.05,.15,1.1,.15,.1,0,-G),o(Z,this.gSphere,n,t,F,1.62,.18,.26,.22,.4),o(Z,this.gCone,s,t,F,1.86,.02,.12,.3,.12,-.3,0,0),o(Z,this.gSphereLo,r,t,F-.12,1.68,.46,.06,.06,.05),o(Z,this.gSphereLo,r,t,F+.12,1.68,.46,.06,.06,.05),x.add(Z),E.push(Z)};_(0,0),_(-.62,.45),_(.62,-.45),_(-1.05,.8),_(1.05,-.8),e.add(x);let M=F=>{let G=new Ge;return o(G,this.gCyl,n,t,-.26*F,.38,0,.17*F,.76,.17*F),o(G,this.gCyl,n,t,.26*F,.38,0,.17*F,.76,.17*F),o(G,this.gCyl,n,t,0,1.12,0,.5*F,.85,.36*F),o(G,this.gSphere,n,t,-.62*F,1.42,0,.24*F,.24*F,.24*F),o(G,this.gSphere,n,t,.62*F,1.42,0,.24*F,.24*F,.24*F),o(G,this.gCyl,n,t,-.66*F,1,.12,.15*F,.7,.15*F,.3,0,.15),o(G,this.gCyl,n,t,.66*F,1,.12,.15*F,.7,.15*F,.3,0,-.15),e.add(G),G},T=M(1.15);o(T,this.gSphere,n,t,0,1.82,.02,.36,.36,.34),o(T,this.gSphereLo,r,t,0,1.86,.32,.13,.13,.06),o(T,this.gCyl,s,t,.95,1,.2,.12,1.7,.12,.2,0,0);let b=M(1.3);o(b,this.gSphere,n,t,0,1.95,.02,.36,.38,.34),o(b,this.gSphereLo,r,t,-.13,1.98,.32,.06,.06,.05),o(b,this.gSphereLo,r,t,.13,1.98,.32,.06,.06,.05),o(b,this.gBox,s,t,0,1.5,.42,.9,.18,.08);let y=M(1);o(y,this.gSphere,n,t,0,1.78,.02,.3,.32,.3),o(y,this.gSphere,s,t,0,1.86,0,.33,.3,.33),o(y,this.gBox,s,t,0,2.12,0,.08,.26,.5),o(y,this.gSphereLo,r,t,-.1,1.78,.29,.05,.05,.04),o(y,this.gSphereLo,r,t,.1,1.78,.29,.05,.05,.04);let v=new A(new pe(.42,.42,.08,16),s);v.rotation.x=Math.PI/2,v.position.set(-.78,1,.42),y.add(v),t.push({mesh:v,base:s}),o(y,this.gCyl,s,t,.8,1.25,.3,.05,1.9,.05,.1,0,0);let H=M(.85);o(H,this.gSphere,n,t,0,1.7,.02,.3,.32,.3),o(H,this.gSphereLo,r,t,-.1,1.72,.28,.06,.06,.05),o(H,this.gSphereLo,r,t,.1,1.72,.28,.06,.06,.05);for(let F=0;F<6;F++){let G=F/6*Math.PI*2;o(H,this.gCone,s,t,Math.cos(G)*.3,1.95,Math.sin(G)*.3-.05,.07,.42,.07,Math.sin(G)*.6,0,-Math.cos(G)*.6)}let S=new Ge;o(S,this.gSphere,n,t,0,.95,-.15,.6,.55,.95);for(let[F,G]of[[-.36,.45],[.36,.45],[-.36,-.7],[.36,-.7]])o(S,this.gCyl,n,t,F,.36,G,.15,.72,.15);o(S,this.gSphere,n,t,0,1.25,.78,.36,.36,.42),o(S,this.gBox,n,t,0,1.08,1.12,.36,.26,.36),o(S,this.gCone,s,t,-.42,1.5,.72,.09,.6,.09,0,0,1),o(S,this.gCone,s,t,.42,1.5,.72,.09,.6,.09,0,0,-1),o(S,this.gSphereLo,r,t,-.18,1.32,1.1,.06,.06,.05),o(S,this.gSphereLo,r,t,.18,1.32,1.1,.06,.06,.05),e.add(S);let U=new Ge;return o(U,this.gCone,n,t,0,.8,0,.36,1.3,.36),o(U,this.gSphere,n,t,0,1.55,.05,.26,.28,.26),o(U,this.gSphereLo,r,t,-.09,1.58,.27,.05,.05,.04),o(U,this.gSphereLo,r,t,.09,1.58,.27,.05,.05,.04),o(U,this.gCone,s,t,0,1.5,.32,.06,.26,.06,Math.PI/2,0,0),o(U,this.gBox,n,t,-.75,1.35,-.1,1.1,.06,.5,0,0,.45),o(U,this.gBox,n,t,.75,1.35,-.1,1.1,.06,.5,0,0,-.45),e.add(U),{group:e,parts:t,shade:h,hound:d,serpent:x,cyclops:T,harpy:U,bull:S,gorgon:H,brute:b,guardian:y,heads3:m,heads1:p,serpentHeads:E,ring:l,ringMat:c,bodyMat:n,accentMat:s,eyeMat:r,shadeMat:a,lastId:-1,wasAlive:!1}}buildGate(){this.root.add(this.gate),this.gateGoldMat=new ne({color:15777866,roughness:.25,metalness:.85,emissive:new Je(9067016),emissiveIntensity:.7});let e=new ne({color:9069600,roughness:.4,metalness:.7}),t=Ir(24),n=Ir(370);for(let l of[t,n]){let h=new A(this.gBox,e);h.scale.set(1.3,.5,1.3),h.position.set(l,.25,0),this.gate.add(h);let d=new A(this.gCyl,this.gateGoldMat);d.scale.set(.62,4.2,.62),d.position.set(l,2.4,0),this.gate.add(d);let u=new A(this.gBox,this.gateGoldMat);u.scale.set(1.2,.35,1.2),u.position.set(l,4.65,0),this.gate.add(u);let p=new A(this.gSphereLo,new ft({color:16773296,toneMapped:!1}));p.scale.setScalar(.36),p.position.set(l,5.1,0),this.gate.add(p)}let s=new A(this.gBox,this.gateGoldMat);s.scale.set(n-t+1.3,.55,.8),s.position.set((t+n)*.5,4.75,0),this.gate.add(s);let r=new A(this.gCone,this.gateGoldMat);r.scale.set(1.6,.9,.5),r.position.set((t+n)*.5,5.45,0),this.gate.add(r),this.gateBarrierMat=new ft({color:16764757,transparent:!0,opacity:.42,blending:wt,depthWrite:!1,side:Nt,toneMapped:!1}),this.gateBarrier=new A(new zt(n-t,4.2,1,1),this.gateBarrierMat),this.gateBarrier.position.set((t+n)*.5,2.3,0),this.gate.add(this.gateBarrier);let a=new ft({color:16774080,transparent:!0,opacity:.75,blending:wt,depthWrite:!1,toneMapped:!1}),o=new Ge;for(let l=1;l<12;l++){let h=new A(this.gBox,a);h.scale.set(.07,4.2,.07),h.position.set(t+(n-t)*l/12,2.3,.02),o.add(h)}this.gateBarrier.add(o.children.length?new Ge:new Ge);for(let l of[...o.children])this.gateBarrier.add(l);this.gateBarrier.userData.bars=a;let c=new ft({color:16767082,transparent:!0,opacity:.9,toneMapped:!1});for(let l=0;l<14;l++){let h=new A(this.gBox,c.clone());h.scale.set(.5,.35,.12),h.visible=!1,this.gate.add(h),this.gateShards.push({mesh:h,vx:0,vy:0,vz:0,rx:0})}this.gate.visible=!1}buildHero(){this.heroMat=new ne({color:16765527,roughness:.25,metalness:.2,emissive:new Je(16756768),emissiveIntensity:1.35}),this.heroAuraMat=new ft({color:7333631,transparent:!0,opacity:.32,blending:wt,depthWrite:!1,toneMapped:!1}),this.heroAura=new A(this.gSphereLo,this.heroAuraMat),this.heroAura.visible=!1,this.scene.add(this.heroAura),this.heroRingMat=new ft({color:16769162,transparent:!0,opacity:.85,blending:wt,depthWrite:!1,toneMapped:!1,side:Nt}),this.heroRing=new A(new Et(.78,.07,6,28),this.heroRingMat),this.heroRing.rotation.x=Math.PI/2,this.heroRing.visible=!1,this.scene.add(this.heroRing);for(let e=0;e<7;e++){let t=new ft({color:e<3?16765802:7333631,transparent:!0,opacity:0,blending:wt,depthWrite:!1,toneMapped:!1}),n=new A(this.gSphereLo,t);n.visible=!1,this.scene.add(n),this.tail.push(n),this.tailMats.push(t)}}heroMaterial(){return this.heroMat}hideHero(){this.heroAura.visible=!1,this.heroRing.visible=!1;for(let e of this.tail)e.visible=!1;this.hist.length=0}update(e,t,n,s){let r=!!e&&e.active;if(this.root.visible=r,!r||!e){this.hideHero();for(let o of this.slots)o.lastId=-1,o.wasAlive=!1;this.gateWasOpen=!1;return}for(let o=0;o<rp;o++){let c=this.slots[o],l=e.enemies[o];if(!l){c.group.visible=!1,c.lastId=-1,c.wasAlive=!1;continue}c.lastId!==l.id&&(c.lastId=l.id,c.wasAlive=l.alive),c.wasAlive&&!l.alive&&this.onEnemyDeath&&this.onEnemyDeath(l.x,l.y,l.boss),c.wasAlive=l.alive;let h=!l.alive&&l.deathT>0;if(!l.alive&&!h){c.group.visible=!1;continue}c.group.visible=!0;let d=sM(l.name);if(c.shade.visible=d==="shade",c.hound.visible=d==="hound",c.serpent.visible=d==="serpent",c.cyclops.visible=d==="cyclops",c.harpy.visible=d==="harpy",c.bull.visible=d==="bull",c.gorgon.visible=d==="gorgon",c.brute.visible=d==="brute",c.guardian.visible=d==="guardian",d==="hound"){let M=l.name.toLowerCase().includes("cerberus");c.heads3.visible=M,c.heads1.visible=!M}if(d==="serpent"){let M=l.name.toLowerCase().includes("hydra");c.serpentHeads.forEach((T,b)=>{T.visible=b===0||M||l.boss&&b<3})}let u=rM[Math.max(0,Math.min(9,e.floor-1))];d==="shade"?c.bodyMat.color.setHex(2766160):(c.bodyMat.color.setHex(l.boss?9067128:7107478),c.bodyMat.emissive.setHex(u).multiplyScalar(l.boss?.55:.38)),c.shadeMat.emissive.setHex(u).lerp(new Je(6737151),.5);let p=l.onBumper?.95:0,m=Math.sin(l.bob)*(d==="shade"||d==="harpy"?.22:.07),x=d==="shade"?.35:d==="harpy"?.45:0,g=l.boss?2:1.5,f=0,E=l.flash;if(h){let M=l.deathT/.7;g*=.35+.65*M,f=(1-M)*1.6,c.group.rotation.y=(1-M)*5,E=Math.max(E,M>.6?1:0)}else c.group.rotation.y=Math.sin(t*.8+l.id)*.18;c.group.position.set(Ir(l.x),p+x+m+f,hu(l.y)),c.group.scale.setScalar(g),c.group.scale.y=g*(1+Math.sin(l.bob*.9)*.035);let _=E>.05;for(let M of c.parts)M.mesh.material=_?this.flashMat:M.base;c.ringMat.color.setHex(l.boss?16726876:u),c.ringMat.opacity=h?.7*(l.deathT/.7):.55+.25*Math.sin(l.bob)+E*.4,c.ring.scale.setScalar(l.onBumper?1.25:1.05),c.ring.position.y=.06-p/Math.max(.01,g)+(l.onBumper?.02:0)}if(this.gate.visible=!0,this.gate.position.set(0,0,hu(e.gateY)),!this.gateWasOpen&&e.gateOpen&&this.onGateShatter&&this.onGateShatter(e.gateY),this.gateWasOpen&&!e.gateOpen){this.gateOpenAnim=0;for(let o of this.gateShards)o.mesh.visible=!1}e.gateOpen||(this.gateOpenAnim=0),this.gateWasOpen=e.gateOpen;let a=.5+.5*Math.sin(t*5);if(this.gateGoldMat.emissiveIntensity=e.gateOpen?1.4+a*.4:.6+a*.3,!e.gateOpen)this.gateBarrier.visible=!0,this.gateBarrier.scale.set(1,1,1),this.gateBarrier.position.y=2.3,this.gateBarrierMat.opacity=.32+a*.18,this.gateBarrierMat.color.setHex(16764757);else{this.gateOpenAnim=Math.min(1,this.gateOpenAnim+n*1.6);let o=this.gateOpenAnim;if(this.gateBarrier.scale.set(1,Math.max(.001,1-o),1),this.gateBarrier.position.y=2.3*(1-o),this.gateBarrierMat.opacity=.5*(1-o),this.gateBarrier.visible=o<1,o<1){let c=Ir(24),l=Ir(370);this.gateShards.forEach((h,d)=>{!h.mesh.visible&&o<.08&&(h.mesh.visible=!0,h.mesh.position.set(c+(l-c)*(d+.5)/14,.6+d%4*1,0),h.vx=(Math.random()-.5)*5,h.vy=2+Math.random()*4,h.vz=(Math.random()-.5)*4,h.rx=(Math.random()-.5)*10),h.mesh.visible&&(h.vy-=14*n,h.mesh.position.x+=h.vx*n,h.mesh.position.y+=h.vy*n,h.mesh.position.z+=h.vz*n,h.mesh.rotation.x+=h.rx*n,h.mesh.rotation.z+=h.rx*.7*n,h.mesh.material.opacity=.9*(1-o),h.mesh.position.y<.05&&(h.mesh.visible=!1))})}else for(let c of this.gateShards)c.mesh.visible=!1}if(s&&s.visible){let o=Ir(s.x),c=hu(s.y),l=s.liftY,h=Math.hypot(s.vx,s.vy),d=e.dashReady,u=e.fury,m=.5+.5*Math.sin(t*(u?11:d?7:3));this.heroMat.emissive.setHex(u?16730650:16754726),this.heroMat.emissiveIntensity=.85+m*(u?1.1:d?.8:.3),this.heroAura.visible=!1,this.heroAura.position.set(o,l,c),this.heroAura.scale.setScalar(.78+m*(d||u?.22:.1)),this.heroAuraMat.color.setHex(u?16742970:d?9433343:7330047),this.heroAuraMat.opacity=.25+m*(d||u?.3:.12),this.heroRing.visible=!0,this.heroRing.position.set(o,l,c),this.heroRing.rotation.z=t*(d?3.2:1.4),this.heroRing.scale.setScalar(1+m*.08),this.heroRingMat.color.setHex(u?16738858:16769162),this.heroRingMat.opacity=.6+m*.35;let x=this.hist[0];(!x||Math.hypot(x.x-o,x.z-c)>.08)&&this.hist.unshift({x:o,y:l,z:c}),this.hist.length>40&&(this.hist.length=40);let g=h>60;for(let f=0;f<this.tail.length;f++){let E=this.hist[Math.min(this.hist.length-1,(f+1)*3)],_=this.tail[f];if(!E||!g||this.hist.length<3){_.visible=!1;continue}_.visible=!0,_.position.set(E.x,E.y,E.z);let M=1-f/this.tail.length;_.scale.setScalar(.42*M+.06),this.tailMats[f].opacity=.55*M*Math.min(1,h/400)}}else this.hideHero()}};var mc=.05,aM=i=>(i-420*.5)*mc,oM=i=>(i-3200*.5)*mc;function lM(i,e){let t=i-e;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}var gc=class{root=new Ge;body=new Ge;figure=new Ge;cape;capePivot=new Ge;crest;spearArm=new Ge;ring;ringMat;aura;auraMat;trail=[];trailMats=[];heading=Math.PI;slashT=0;lastSlash=0;dashAmt=0;bob=0;hist=[];swordArm=new Ge;sword;crescent=new Ge;crescentMats=[];swingT=0;lastSwing=0;slashTimer=0;constructor(e){let t=new ne({color:13867580,roughness:.28,metalness:.9,emissive:5911560,emissiveIntensity:.55}),n=new ne({color:16766054,roughness:.22,metalness:.95,emissive:9067024,emissiveIntensity:.6}),s=new ne({color:12850719,roughness:.75,emissive:4850952,emissiveIntensity:.6,side:Nt}),r=new ne({color:14262384,roughness:.6,emissive:3809296,emissiveIntensity:.35}),a=new ne({color:2759184,roughness:.8}),o=new ne({color:10121280,roughness:.5,metalness:.3}),c=new ne({color:15922943,roughness:.15,metalness:1,emissive:8952251,emissiveIntensity:.5}),l=(U,F,G,Z,P,O,W=1,k=1,Y=1,Q=0,de=0,_e=0)=>{let Ne=new A(F,G);return Ne.position.set(Z,P,O),Ne.scale.set(W,k,Y),Ne.rotation.set(Q,de,_e),U.add(Ne),Ne},h=this.figure;for(let U of[-1,1])l(h,new pe(.075,.06,.46,7),r,U*.1,.25,0),l(h,new pe(.085,.062,.3,7),t,U*.1,.2,.005),l(h,new Be(.12,.05,.2),a,U*.1,.025,.03);l(h,new pe(.2,.25,.2,9),s,0,.5,0),l(h,new pe(.2,.17,.4,9),t,0,.78,0,1,1,.72),l(h,new Me(.1,8,6),t,-.085,.86,.1,1,.8,.5),l(h,new Me(.1,8,6),t,.085,.86,.1,1,.8,.5),l(h,new Et(.17,.025,5,12),n,0,.6,0,1,1,.75,Math.PI/2),l(h,new Me(.09,8,6),n,-.22,.95,0),l(h,new Me(.09,8,6),n,.22,.95,0),l(h,new pe(.06,.07,.08,6),r,0,1.02,0),l(h,new Me(.125,10,8),r,0,1.13,0),l(h,new Me(.16,12,9,0,Math.PI*2,0,Math.PI*.62),n,0,1.14,-.005,1,1.05,1.05),l(h,new pe(.165,.185,.12,12,1,!0),n,0,1.08,-.01),l(h,new Be(.035,.17,.04),n,0,1.1,.15);for(let U of[-1,1])l(h,new Be(.05,.14,.1),n,U*.12,1.08,.09,1,1,1,0,U*.4,0);let d=new di;d.moveTo(-.2,0),d.quadraticCurveTo(-.24,.2,-.1,.27),d.quadraticCurveTo(.08,.32,.2,.2),d.quadraticCurveTo(.27,.1,.22,-.02),d.lineTo(-.2,0);let u=new fi(d,{depth:.055,bevelEnabled:!1,curveSegments:6});u.rotateY(Math.PI/2),u.translate(.027,0,0),this.crest=new A(u,s),this.crest.position.set(0,1.27,0),h.add(this.crest),l(h,new Be(.07,.05,.42),n,0,1.28,0),l(h,new pe(.055,.05,.34,6),r,-.27,.8,.06,1,1,1,.3,0,.35);let p=l(h,new pe(.25,.25,.035,18),t,-.36,.74,.17,1,1,1,Math.PI/2,0,0);l(h,new Et(.24,.022,5,18),n,-.36,.74,.19),l(h,new Me(.06,8,6),n,-.36,.74,.2,1,1,.6),l(h,new Be(.025,.16,.01),s,-.385,.75,.192,1,1,1,0,0,-.35),l(h,new Be(.025,.16,.01),s,-.335,.75,.192,1,1,1,0,0,.35),this.spearArm.position.set(.25,.92,0),h.add(this.spearArm),l(this.spearArm,new pe(.055,.05,.34,6),r,.02,-.1,.1,1,1,1,-.9,0,-.2);let m=new ne({color:14723656,roughness:.2,metalness:.95,emissive:8014346,emissiveIntensity:.7,side:Nt}),x=new ne({color:16773572,roughness:.12,metalness:1,emissive:11569722,emissiveIntensity:.55,side:Nt});this.swordArm.position.set(.3,.84,.16),this.spearArm.add(this.swordArm),this.sword=new Ge,this.swordArm.add(this.sword);let g=new di;g.moveTo(0,0),g.lineTo(.075,.1),g.quadraticCurveTo(.125,.42,.07,.72),g.quadraticCurveTo(.035,.9,0,1.02),g.quadraticCurveTo(-.035,.9,-.07,.72),g.quadraticCurveTo(-.125,.42,-.075,.1),g.lineTo(0,0);let f=new fi(g,{depth:.028,bevelEnabled:!1,curveSegments:6});f.translate(0,0,-.014);let E=new A(f,m);E.position.y=.1,this.sword.add(E);let _=new A(new Be(.022,.86,.05),x);_.position.set(0,.56,0),this.sword.add(_);let M=new A(new Be(.3,.05,.07),n);M.position.y=.09,this.sword.add(M);let T=new A(new pe(.035,.04,.2,6),a);T.position.y=-.03,this.sword.add(T);let b=new A(new Me(.055,8,6),n);b.position.y=-.16,this.sword.add(b),this.sword.scale.setScalar(1.25),this.sword.rotation.set(-.3,0,-.7);let y=(U,F,G,Z,P)=>{let O=new ft({color:Z,transparent:!0,opacity:P,depthWrite:!1,depthTest:!1,toneMapped:!1,side:Nt}),W=new A(new pi(U,F,30,1,0,G),O);return W.renderOrder=20,W.rotation.x=-Math.PI/2,this.crescent.add(W),this.crescentMats.push(O),W};y(1.2,2.8,Math.PI*1.12,16753950,.8),y(1.45,2.35,Math.PI*1.02,14686234,.85),y(2.35,2.85,Math.PI*1.12,16773280,1),y(1.2,1.45,Math.PI*1.12,16765514,.9),this.crescent.position.y=.95,this.crescent.visible=!1,this.root.add(this.crescent),this.capePivot.position.set(0,.98,-.12),h.add(this.capePivot);let v=new zt(.42,.78,3,5);v.translate(0,-.39,0),this.cape=new A(v,s),this.cape.rotation.x=.25,this.capePivot.add(this.cape),l(h,new Me(.04,6,5),n,-.17,.98,-.1),l(h,new Me(.04,6,5),n,.17,.98,-.1),this.body.add(h),this.root.add(this.body),this.body.scale.setScalar(1.3);let H=9.5*mc;this.ringMat=new ft({color:16769162,transparent:!0,opacity:.9,blending:wt,depthWrite:!1,toneMapped:!1,side:Nt}),this.ring=new A(new pi(H*1.25,H*1.6,32),this.ringMat),this.ring.rotation.x=-Math.PI/2,this.ring.position.y=.035,this.root.add(this.ring),this.auraMat=new ft({color:16761418,transparent:!0,opacity:.28,blending:wt,depthWrite:!1,toneMapped:!1,side:Nt}),this.aura=new A(new Tn(H*1.25,28),this.auraMat),this.aura.rotation.x=-Math.PI/2,this.aura.position.y=.03,this.root.add(this.aura);let S=new Me(1,8,6);for(let U=0;U<6;U++){let F=new ft({color:U<3?16773280:16761402,transparent:!0,opacity:0,blending:wt,depthWrite:!1,toneMapped:!1}),G=new A(S,F);G.visible=!1,e.add(G),this.trail.push(G),this.trailMats.push(F)}this.root.visible=!1,e.add(this.root)}hide(){this.root.visible=!1,this.crescent.visible=!1;for(let e of this.trail)e.visible=!1}update(e,t,n){if(!e||!e.visible){this.hide();return}this.root.visible=!0;let s=aM(e.x),r=oM(e.y),a=Math.max(0,e.liftY-9.5*mc);this.root.position.set(s,a,r);let o=Math.hypot(e.vx,e.vy);if(o>40){let E=Math.atan2(e.vx,e.vy);this.heading+=lM(E,this.heading)*Math.min(1,n*9)}this.figure.rotation.y=this.heading,e.slashSeq!==this.lastSlash&&(this.lastSlash=e.slashSeq,this.slashT=.38);let c=e.swingSeq??0;c!==this.lastSwing&&(this.lastSwing=c,this.swingT=.28),this.swingT>0&&(this.swingT=Math.max(0,this.swingT-n)),this.slashTimer=this.swingT,this.slashT>0&&(this.slashT=Math.max(0,this.slashT-n)),this.dashAmt+=((e.dashing?1:0)-this.dashAmt)*Math.min(1,n*10);let l=this.slashT>0?1-this.slashT/.38:0,h=this.slashT>0?l*Math.PI*2:0,d=this.swingT>0?1-this.swingT/.28:0,u=this.swingT>0?1.75-d*3.5:0;this.body.rotation.y=h+(this.swingT>0?Math.sin(d*Math.PI)*0+u*.28:0),this.swordArm.rotation.y=u,this.sword.rotation.z=-.55-(this.swingT>0?Math.sin(d*Math.PI)*.9:0),this.sword.rotation.x=-.35+(this.swingT>0?Math.sin(d*Math.PI)*.8:0);let p=Math.min(.22,o/3e3)+this.dashAmt*.42;this.body.rotation.x=0,this.figure.rotation.x=p,this.spearArm.rotation.x=this.slashT>0?-Math.sin(l*Math.PI)*1.2:-this.dashAmt*.25,this.bob+=n*(6+o*.01),this.body.position.y=o>40?Math.abs(Math.sin(this.bob))*.05:Math.sin(t*2.2)*.015;let m=Math.sin(t*(8+o*.01))*.12,x=Math.min(1.15,.25+o/700+this.dashAmt*.35);this.cape.rotation.x=x+m,this.cape.rotation.z=Math.sin(t*5.3)*.08,this.crest.rotation.x=Math.sin(t*6)*.04-this.dashAmt*.15;let g=.5+.5*Math.sin(t*(e.dashing?14:5));if(this.ringMat.opacity=.7+g*.3,this.ringMat.color.setHex(e.dashing?16774320:16769162),this.ring.scale.setScalar(1+g*.06+this.dashAmt*.15),this.auraMat.opacity=.2+g*.15+this.dashAmt*.25,this.ring.position.y=.035-a,this.aura.position.y=.03-a,this.swingT>0){this.crescent.visible=!0,this.crescent.rotation.y=this.heading+u-Math.PI*.56;let E=d<.25?d/.25:1-(d-.25)/.75,_=.8+d*.35;this.crescent.scale.setScalar(_),this.crescentMats[0].opacity=.8*E,this.crescentMats[1].opacity=.85*E,this.crescentMats[2].opacity=1*E,this.crescentMats[3].opacity=.9*E,this.crescent.position.y=.95-a}else this.crescent.visible=!1;let f=this.hist[0];(!f||Math.hypot(f.x-s,f.z-r)>.06)&&this.hist.unshift({x:s,z:r}),this.hist.length>24&&(this.hist.length=24);for(let E=0;E<this.trail.length;E++){let _=this.hist[Math.min(this.hist.length-1,(E+1)*2)],M=this.trail[E];if(!_||this.dashAmt<.15){M.visible=!1;continue}M.visible=!0,M.position.set(_.x,a+.55,_.z);let T=1-E/this.trail.length;M.scale.setScalar((.34*T+.08)*this.dashAmt),this.trailMats[E].opacity=.75*T*this.dashAmt}}};var pn=.05,Pt=i=>(i-420*.5)*pn,Lt=i=>(i-3200*.5)*pn,xc=class i{renderer;scene;camera;envRT=null;morphPrimary=new Je(rt[0].primary);morphAccent=new Je(rt[0].accent);morphAmbient=new Je(rt[0].ambient);targetPrimary=new Je(rt[0].primary);targetAccent=new Je(rt[0].accent);targetAmbient=new Je(rt[0].ambient);hemiLight;heroSpot;rimLightL;rimLightR;summitLight;lightningLight;lightningBlue=new Je(12776959);neonStripMat;flipperCoreMat;realmGateMats=[];flipperGroups=[];bumperMeshes=[];targetMeshes=[];checkpointMeshes=[];boostMeshes=[];slingMats=[];rampMats=[];zeusGateMats=[];godStatueGroups=[];plungerRod;zeusCrownGroup;lightningBolts=[];ballPool=[];ballShadowPool=[];chromeBallMat;goldBallMat;pegasusGroup;pegasusWingLInner;pegasusWingLOuter;pegasusWingRInner;pegasusWingROuter;pegasusTail;pegasusAuraLight;attackRing;attackRingMat;attackBeam;attackBeamMat;attackArrow;attackBolt;attackBoltMat;attackLight;attackTeleBeam;attackTeleBeamMat;attackOrb;attackOrbMat;attackRing2;sisyphusGroup;sisyphusBody;sisyphusArmL;sisyphusArmR;sisyphusLegL;sisyphusLegR;prometheusGroup;eagleGroup;eagleWingL;eagleWingR;labyrinthSinkGroup;labyrinthSpiral;labyrinthSinkMat;sparks=[];sparkIdx=0;lastW=0;lastH=0;disposed=!1;constructor(e){this.renderer=new ac({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.toneMapping=_a,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=ln,this.renderer.shadowMap.enabled=!1,this.scene=new nr,this.scene.background=new Je(395020),this.scene.fog=new jr(461074,.0095),this.camera=new An(45,.55,.5,280),this.buildEnvironment(),this.buildLights(),this.buildCabinetAndPlayfield(),this.buildWallsAndRails(),this.buildFlippers(),this.buildBumpers(),this.buildTargets(),this.buildBoostStrips(),this.buildCheckpoints(),this.buildPlunger(),this.buildRamps(),this.buildZeusGateway(),this.buildGodStatues(),this.buildZeusCrownAndLightning(),this.buildPegasus(),this.buildBallPool(),this.buildGodPowerFX(),this.buildElementalFX(),this.buildSparks(),this.buildSisyphus(),this.buildPrometheus(),this.buildLabyrinthSink(),this.v10=new fc(this.scene,this.camera),this.v14=new pc(this.scene),this.v14.onEnemyDeath=(t,n,s)=>{this.spawnBurst(t,n,16765514,s?26:16,4.2),this.spawnBurst(t,n,16774344,s?12:7,5.5)},this.v14.onGateShatter=t=>{for(let n=0;n<7;n++)this.spawnBurst(42+310*n/6,t,16767082,5,5)},this.v12=new cc(this.scene),this.v17Field=new Pr,this.v17=new uc(this.scene,this.v17Field),this.achilles=new gc(this.scene)}v17;v17Field;achilles;v12;keyLight;v10;v14;camSX=0;camInit=!1;camPresetNow="high";camDebug={preset:"high",x:0,y:0,z:0,fov:45,pitchDeg:0,lookZ:0};ledLights=[];glassSheen;bumperLedMats=[];makeCanvasTexture(e,t,n,s=!0){let r=document.createElement("canvas");r.width=e,r.height=t;let a=r.getContext("2d");n(a,e,t);let o=new ui(r);return s&&(o.colorSpace=ln),o.wrapS=Xn,o.wrapT=Xn,o.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),o}noiseCanvas(e,t,n,s=1,r=0){return this.makeCanvasTexture(e,e,(a,o,c)=>{let l=a.createImageData(o,c),h=12345,d=()=>(h=h*16807%2147483647,h/2147483647);for(let u=0;u<c;u++){let p=r?Math.sin(u*.35)*r+Math.sin(u*1.7)*r*.5:0;for(let m=0;m<o;m++){let x=(d()-.5)*n*s+p,g=(u*o+m)*4;l.data[g]=Math.max(0,Math.min(255,t[0]+x)),l.data[g+1]=Math.max(0,Math.min(255,t[1]+x)),l.data[g+2]=Math.max(0,Math.min(255,t[2]+x)),l.data[g+3]=255}}a.putImageData(l,0,0)})}woodTexture(){return this.makeCanvasTexture(256,512,(e,t,n)=>{e.fillStyle="#2a1a10",e.fillRect(0,0,t,n);let s=99,r=()=>(s=s*16807%2147483647,s/2147483647);for(let a=0;a<160;a++){let o=r()*t,c=20+r()*50;e.strokeStyle="rgba("+Math.round(c+30)+","+Math.round(c*.62+12)+","+Math.round(c*.35+6)+","+(.25+r()*.45)+")",e.lineWidth=.6+r()*2.4,e.beginPath(),e.moveTo(o,0);for(let l=0;l<=n;l+=16)e.lineTo(o+Math.sin(l*.02+a)*3+Math.sin(l*.007+a*2)*5,l);e.stroke()}for(let a=0;a<4;a++){let o=r()*t,c=r()*n,l=e.createRadialGradient(o,c,1,o,c,14);l.addColorStop(0,"rgba(10,5,2,0.8)"),l.addColorStop(1,"rgba(10,5,2,0)"),e.fillStyle=l,e.fillRect(o-16,c-16,32,32)}})}buildGlassSheen(){let e=this.makeCanvasTexture(256,512,(s,r,a)=>{s.clearRect(0,0,r,a);let o=s.createLinearGradient(0,0,r,a);o.addColorStop(0,"rgba(255,255,255,0)"),o.addColorStop(.3,"rgba(255,255,255,0)"),o.addColorStop(.4,"rgba(220,235,255,0.16)"),o.addColorStop(.46,"rgba(255,255,255,0.05)"),o.addColorStop(.52,"rgba(255,250,235,0.20)"),o.addColorStop(.6,"rgba(255,255,255,0)"),o.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=o,s.fillRect(0,0,r,a);let c=s.createLinearGradient(0,0,r,0);c.addColorStop(0,"rgba(180,210,255,0.10)"),c.addColorStop(.12,"rgba(180,210,255,0)"),c.addColorStop(.88,"rgba(180,210,255,0)"),c.addColorStop(1,"rgba(180,210,255,0.10)"),s.fillStyle=c,s.fillRect(0,0,r,a)});e.wrapS=Wn,e.wrapT=Wn;let t=new ft({map:e,transparent:!0,opacity:.85,blending:wt,depthWrite:!1,depthTest:!1,toneMapped:!1}),n=new A(new zt(1,1),t);n.renderOrder=40,n.frustumCulled=!1,this.camera.add(n),this.scene.add(this.camera),this.glassSheen=n}enableShadows(){this.scene.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material],s=!1;for(let r of n){let a=r;(a.transparent||a.isMeshBasicMaterial)&&(s=!0)}t!==this.glassSheen&&(t.castShadow=!s,t.receiveShadow=!0)});for(let e of this.ballShadowPool)e.castShadow=!1,e.receiveShadow=!1}buildEnvironment(){let e=new br(this.renderer);e.compileEquirectangularShader();let t=new nr;t.background=new Je(723986);let n=(s,r,a,o,c,l,h,d,u)=>{let p=new Je(s).multiplyScalar(r),m=new A(new zt(a,o),new ft({color:p,side:Nt}));m.position.set(c,l,h),m.rotation.set(d,u,0),t.add(m)};n(1709072,1,60,60,0,-10,0,Math.PI/2,0),n(2365972,1,60,24,-26,0,0,0,Math.PI/2),n(2365972,1,60,24,26,0,0,0,Math.PI/2),n(789780,1,60,24,0,0,-30,0,0),n(1183768,1,60,24,0,0,30,0,0),n(9411509,.9,40,40,0,18,0,Math.PI/2,0),n(16777215,7,30,1.1,-5,15,-3,Math.PI/2,0),n(14216447,6,30,.9,6,15,4,Math.PI/2,0),n(16773328,5,26,.8,0,14,-10,Math.PI/2,0),n(15398143,4,22,.7,-14,10,0,Math.PI/3,Math.PI/2),n(16774880,4,22,.7,14,10,2,Math.PI/3,Math.PI/2),n(16753210,3.2,10,2.2,-12,3,-12,Math.PI/2.4,Math.PI/4),n(16747050,2.8,10,2.2,12,3,12,Math.PI/2.4,Math.PI/4),n(16761962,2.2,14,1.6,0,2.5,-20,Math.PI/2.2,0),n(7317759,2,18,5,0,6,-24,Math.PI/3,0),n(16777215,14,2.2,2.2,4,16,2,Math.PI/2,0),n(16777215,10,1.6,1.6,-8,12,9,Math.PI/2.5,0),this.envRT=e.fromScene(t,.035),this.scene.environment=this.envRT.texture,e.dispose()}buildLights(){this.hemiLight=new xa(14674175,2760212,.55),this.scene.add(this.hemiLight);let e=new va(16773596,2.3);e.position.set(8,34,16),this.scene.add(e),this.scene.add(e.target),this.keyLight=e,this.heroSpot=new Pi(rt[0].primary,26,54,1.6),this.heroSpot.position.set(0,13,45),this.scene.add(this.heroSpot),this.rimLightL=new Pi(rt[0].accent,16,44,1.6),this.rimLightR=new Pi(rt[0].primary,16,44,1.6),this.summitLight=new Pi(16769696,30,38,1.5),this.summitLight.position.set(Pt(197),11,Lt(96)),this.scene.add(this.summitLight),this.lightningLight=this.summitLight,this.hemiLight.intensity=.85}buildCabinetAndPlayfield(){let e=420*pn,t=3200*pn,s=new ga().load("./playfield.jpg?v=9");s.colorSpace=ln,s.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let r=new ne({map:s,bumpMap:s,bumpScale:.018,roughness:.24,metalness:.08,envMapIntensity:1}),a=new A(new zt(e,t),r);a.rotation.x=-Math.PI/2,this.scene.add(a);let o=this.woodTexture();o.repeat.set(1,6);let c=new ne({color:4862498,map:o,roughness:.48,metalness:.05}),l=new ne({color:14923865,roughness:.24,metalness:.88}),h=new Be(1.1,2.3,t+2.2),d=new A(h,c);d.position.set(Pt(22)-.65,.95,0),this.scene.add(d);let u=new A(h,c);u.position.set(Pt(404)+.65,.95,0),this.scene.add(u);let p=new Be(.45,.22,t+2.2),m=new A(p,l);m.position.set(Pt(22)-.55,2.15,0),this.scene.add(m);let x=new A(p,l);x.position.set(Pt(404)+.55,2.15,0),this.scene.add(x),this.neonStripMat=new ne({color:rt[0].primary,emissive:new Je(rt[0].primary),emissiveIntensity:2.1,roughness:.2,metalness:.1});let g=new Be(.18,.3,t),f=new A(g,this.neonStripMat);f.position.set(Pt(22)-.04,.82,0),this.scene.add(f);let E=new A(g,this.neonStripMat);E.position.set(Pt(404)+.04,.82,0),this.scene.add(E);for(let M=0;M<rt.length;M++){let T=rt[M],b=new ne({color:T.primary,emissive:new Je(T.primary),emissiveIntensity:1.35,roughness:.25,metalness:.2});if(this.realmGateMats.push(b),T.level>1&&T.level<10){let y=new A(new Be(338*pn,.05,.16),b);y.position.set(Pt(394*.5),.03,Lt(T.yBot)),this.scene.add(y);let v=new pe(.24,.34,1.2,8),H=new A(v,b);H.position.set(Pt(28),.62,Lt(T.yBot)),this.scene.add(H);let S=new A(v,b);S.position.set(Pt(366),.62,Lt(T.yBot)),this.scene.add(S)}}let _=new A(new Be(e+1.2,.5,4),new ne({color:3811356,map:o,roughness:.45,metalness:.05}));_.position.set(0,.2,Lt(3228)),this.scene.add(_)}buildWallsAndRails(){let e=new ne({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),t=new ne({color:14270602,roughness:.3,metalness:.9,envMapIntensity:1.2}),n=new ne({color:12174030,roughness:.32,metalness:.88,envMapIntensity:1.2}),s=new ne({color:15262418,roughness:.7,metalness:0}),r=new ne({color:15265267,roughness:.12,metalness:.97,envMapIntensity:1.4}),a=new Set,o=(l,h)=>{let d=Math.round(l)+","+Math.round(h);if(a.has(d))return;a.add(d);let u=Pt(l),p=Lt(h),m=new A(new pe(.07,.07,1,10),e);m.position.set(u,.5,p);let x=new A(new Et(.15,.075,8,16),s);x.rotation.x=Math.PI/2,x.position.set(u,.42,p);let g=new A(new Me(.12,12,8,0,Math.PI*2,0,Math.PI*.55),r);g.position.set(u,1,p),this.scene.add(m,x,g)};for(let l=0;l<4;l++){let h=l<2?rt[0].primary:rt[8].primary;this.slingMats.push(new ne({color:h,emissive:new Je(h),emissiveIntensity:1.1,roughness:.25,metalness:.3}))}for(let l of Za){let h=(l.x2-l.x1)*pn,d=(l.y2-l.y1)*pn,u=Math.hypot(h,d);if(u<.01)continue;let p=Pt((l.x1+l.x2)*.5),m=Lt((l.y1+l.y2)*.5),x=Math.atan2(d,h),g=e,f=.85,E=.22;l.kind==="guide"?(g=t,f=.72,E=.24):l.kind==="lane"?(g=n,f=.95,E=.24):l.kind==="sling"?(g=l.sling&&l.slingId!==void 0?this.slingMats[l.slingId]:t,f=.82,E=l.sling?.28:.22):l.kind==="outer"&&(g=e,f=1.05,E=.26);let _=l.kind==="outer"?.12:E*.5,M=new A(new pe(_,_,u,10),g);M.rotation.z=Math.PI/2,M.rotation.y=-x,M.position.set(p,Math.max(f*.55,_+.28),m),this.scene.add(M),l.kind!=="sling"&&u>.35&&(o(l.x1,l.y1),o(l.x2,l.y2))}let c=(l,h)=>{let d=new di;d.moveTo(Pt(l[0][0]),-Lt(l[0][1]));for(let m=1;m<l.length;m++)d.lineTo(Pt(l[m][0]),-Lt(l[m][1]));d.closePath();let u=new fi(d,{depth:.16,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04});u.rotateX(-Math.PI/2);let p=new A(u,new ne({color:1972520,emissive:new Je(h),emissiveIntensity:.35,roughness:.3,metalness:.7}));p.position.y=.82,this.scene.add(p)};c([[66,2208],[66,2266],[108,2292]],rt[0].primary),c([[328,2208],[328,2266],[286,2292]],rt[0].primary),c([[68,258],[68,310],[108,334]],rt[8].primary),c([[326,258],[326,310],[286,334]],rt[8].primary)}buildFlippers(){this.flipperCoreMat=new ne({color:15985366,roughness:.32,metalness:0});let e=this.flipperCoreMat,t=new ne({color:11739164,roughness:.72,metalness:0}),n=new ne({color:14212580,roughness:.22,metalness:.95}),s=new ne({color:3816772,roughness:.4,metalness:.8});for(let r of Un){let a=new Ge;a.position.set(Pt(r.px),.45,Lt(r.py));let o=r.len*pn,c=r.rBase*pn,l=r.rTip*pn,h=_=>{let M=c+_,T=l+_,b=new di;return b.absarc(0,0,M,Math.PI*.5,Math.PI*1.5,!1),b.lineTo(o,-T),b.absarc(o,0,T,-Math.PI*.5,Math.PI*.5,!1),b.closePath(),b},d=new fi(h(.07),{depth:.62,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2});d.rotateX(Math.PI/2);let u=new A(d,t);u.position.y=.31,a.add(u);let p=new fi(h(-.05),{depth:.7,bevelEnabled:!0,bevelThickness:.05,bevelSize:.04,bevelSegments:2});p.rotateX(Math.PI/2);let m=new A(p,e);m.position.y=.4,a.add(m);let x=new A(new Be(o*.7,.035,l*.55),new ne({color:14273972,roughness:.45}));x.position.set(o*.46,.455,0),a.add(x);let g=new A(new pe(c*.4,c*.4,.14,18),n);g.position.set(0,.47,0),a.add(g);let f=new A(new Be(c*.62,.03,.045),s);f.position.set(0,.545,0),a.add(f);let E=new A(new pe(c*.56,c*.56,.03,18),n);E.position.set(0,.41,0),a.add(E),a.rotation.y=-r.restAngle,this.scene.add(a),this.flipperGroups.push(a)}}buildBumpers(){let e=new ne({color:14870768,roughness:.14,metalness:.96,envMapIntensity:1.3}),t=new ne({color:13226202,roughness:.25,metalness:.9}),n=new ne({color:15856888,roughness:.12,metalness:.97,envMapIntensity:1.4});for(let s of Gn){let r=rt[s.realm-1],a=new Je(r.primary),o=new Je(r.primary).lerp(new Je(r.accent),.35),c=s.r*pn,l=new Ge;l.position.set(Pt(s.x),0,Lt(s.y));let h=new A(new pe(c*1.12,c*1.16,.08,28),t);h.position.y=.04,l.add(h);let d=new ne({color:a,emissive:a,emissiveIntensity:2.2,roughness:.3,metalness:0});this.bumperLedMats.push(d);let u=new A(new Et(c*.98,.07,8,30),d);u.rotation.x=Math.PI/2,u.position.y=.11,l.add(u);let p=new A(new pe(c*.8,c*1.02,.34,28,1,!0),e);p.material.side=Nt,p.position.y=.27,l.add(p);let m=new ne({color:o,emissive:a,emissiveIntensity:.55,roughness:.12,metalness:0,transparent:!0,opacity:.94}),x=new A(new pe(c*.84,c*.8,.4,28),m);x.position.y=.62,l.add(x);let g=new A(new pe(c*.92,c*.92,.05,28),n);g.position.y=.845,l.add(g);let f=new ne({color:new Je(r.accent).lerp(o,.4),emissive:a,emissiveIntensity:.35,roughness:.08,metalness:0,transparent:!0,opacity:.95}),E=new A(new Me(c*.8,28,14,0,Math.PI*2,0,Math.PI*.42),f);E.scale.y=.55,E.position.y=.86,l.add(E);let _=new A(new pe(c*.3,c*.34,.07,20),e);_.position.y=.93,l.add(_);let M=new A(new Me(c*.28,18,8,0,Math.PI*2,0,Math.PI*.5),n);M.scale.y=.35,M.position.y=.965,l.add(M),this.scene.add(l),this.bumperMeshes.push({group:l,ringMat:m,capMat:f,baseColor:a})}}buildTargets(){for(let e of kn){let t=rt[e.realm-1],n=new Ge,s=.5;n.position.set(Pt(e.x),s,Lt(e.y)),n.rotation.y=-e.angle;let r=t.primary;e.kind==="pegasus"?r=16774064:e.kind==="crown"&&(r=16770142);let a=new ne({color:r,emissive:new Je(r),emissiveIntensity:e.kind==="pegasus"||e.kind==="crown"?1.8:1.1,roughness:.2,metalness:.55}),o=new A(new Be(e.w*pn,.92,e.h*pn),a);if(n.add(o),e.kind==="pegasus"){let c=new ne({color:16777215,emissive:new Je(16766822),emissiveIntensity:1.3,roughness:.15,metalness:.4}),l=new A(new Be(.18,.7,1.3),c);l.position.set(0,.65,0),l.rotation.z=.25,n.add(l)}this.scene.add(n),this.targetMeshes.push({group:n,mat:a,baseY:s,kind:e.kind})}}buildBoostStrips(){for(let e of $a){let t=rt[e.realm-1],n=new ne({color:t.primary,emissive:new Je(t.primary),emissiveIntensity:1.6,roughness:.2,metalness:.2}),s=[];for(let r=0;r<4;r++){let a=e.y+e.h*.36-r*(e.h*.24),o=new A(new Be(e.w*pn*.55,.08,.2),n);o.position.set(Pt(e.x)-e.w*pn*.18,.06,Lt(a)),o.rotation.y=.5,this.scene.add(o),s.push(o);let c=new A(new Be(e.w*pn*.55,.08,.2),n);c.position.set(Pt(e.x)+e.w*pn*.18,.06,Lt(a)),c.rotation.y=-.5,this.scene.add(c),s.push(c)}this.boostMeshes.push({chevrons:s,mat:n})}}buildCheckpoints(){for(let e of Fr){let t=rt[e.realm-1],n=new ne({color:t.accent,emissive:new Je(t.primary),emissiveIntensity:1.5,transparent:!0,opacity:.78,roughness:.15,metalness:.3}),s=new A(new Be((e.x2-e.x1)*pn,.34,.24),n);s.position.set(Pt((e.x1+e.x2)*.5),.22,Lt(e.y)),this.scene.add(s),this.checkpointMeshes.push({bar:s,mat:n})}}buildPlunger(){let e=new ne({color:14279148,roughness:.18,metalness:.92}),t=new ne({color:15120460,roughness:.25,metalness:.85});this.plungerRod=new A(new pe(.28,.28,3.6,12),e),this.plungerRod.rotation.x=Math.PI/2,this.plungerRod.position.set(Pt(776*.5),.45,Lt(3151.4));let n=new A(new pe(.42,.38,.35,14),t);n.position.set(0,-1.85,0),this.plungerRod.add(n),this.scene.add(this.plungerRod)}buildRamps(){let e=new ne({color:14081252,roughness:.28,metalness:.92,envMapIntensity:1.25}),t=new ne({color:15133940,roughness:.15,metalness:.92,envMapIntensity:1.35}),n=new ne({color:12897494,roughness:.34,metalness:.9}),s=new ne({color:7041669,roughness:.3,metalness:.85});for(let r of ji){let a=r.points3d.map(k=>new V(Pt(k.x),k.z,Lt(k.y))),o=new Ci(a,!1,"catmullrom",.35),c=new ne({color:r.color,emissive:new Je(r.color),emissiveIntensity:1.5,roughness:.2,metalness:.35});this.rampMats.push(c);let l=r.kind==="express"?72:44,h=o.getPoints(l),d=[],u=[],p=[],m=new V(0,1,0);for(let k=0;k<h.length;k++){let Y=h[k],Q=o.getTangent(k/l).normalize(),de=new V().crossVectors(Q,m).normalize();d.push(Y.clone().addScaledVector(de,-.46)),u.push(Y.clone().addScaledVector(de,.46)),p.push(Y.clone().add(new V(0,-.34,0)))}let x=r.kind==="express"?t:e,g=new A(new jn(new Ci(d),l,.06,8,!1),x),f=new A(new jn(new Ci(u),l,.06,8,!1),x);this.scene.add(g,f);let E=new Je(r.color).lerp(new Je(16757850),.45),_=new ne({color:E,roughness:.12,metalness:0,transparent:!0,opacity:.62,side:Nt,depthWrite:!1}),M=[],T=[];for(let k=0;k<h.length;k++){let Y=d[k],Q=u[k];if(M.push(Y.x,Y.y-.4,Y.z,Q.x,Q.y-.4,Q.z),k<h.length-1){let de=k*2;T.push(de,de+1,de+2,de+1,de+3,de+2)}}let b=new jt;b.setAttribute("position",new Tt(M,3)),b.setIndex(T),b.computeVertexNormals();let y=new A(b,_);y.renderOrder=5,this.scene.add(y);let v=new A(new jn(new Ci(p),l,.035,6,!1),c);this.scene.add(v);let H=r.kind==="express"?6:5;for(let k=2;k<h.length-2;k+=H){let Y=h[k],Q=o.getTangent(k/l).normalize(),de=Math.atan2(Q.z,Q.x),_e=new A(new Be(.1,.08,.98),x);if(_e.position.set(Y.x,Y.y-.34,Y.z),_e.rotation.y=-de,this.scene.add(_e),k%(H*2)===0&&Y.y>.8){let Ne=new A(new pe(.05,.06,Y.y-.3,8),n);Ne.position.set(Y.x,(Y.y-.3)*.5,Y.z),this.scene.add(Ne);let re=new A(new Be(.34,.04,.22),n);re.position.set(Y.x,.02,Y.z),this.scene.add(re)}}let S=new Ge;S.position.set(Pt(r.mouthX),0,Lt(r.mouthY));let U=a[0],F=a[1],G=Math.atan2(F.z-U.z,F.x-U.x);S.rotation.y=-G+Math.PI*.5;let Z=new pe(.12,.16,1.85,8),P=new A(Z,e);P.position.set(-.78,.92,0);let O=new A(Z,e);O.position.set(.78,.92,0);let W=new A(new Et(.78,.12,8,16,Math.PI),c);W.position.set(0,1.75,0),S.add(P,O,W),this.scene.add(S)}}buildZeusGateway(){let e=new ne({color:16052456,roughness:.25,metalness:.18}),t=new ne({color:16766822,roughness:.18,metalness:.92}),n=new ne({color:7533311,emissive:new Je(4909311),emissiveIntensity:2.2,roughness:.15});this.zeusGateMats.push(n);for(let r of[126,268]){let a=new Ge;a.position.set(Pt(r),0,Lt(322.6));let o=new A(new Be(.72,.35,.72),t);o.position.y=.18;let c=new A(new pe(.24,.28,2.2,12),e);c.position.y=1.4;let l=new A(new Be(.68,.24,.68),t);l.position.y=2.55;let h=new A(new fr(.32,0),n);h.position.y=3,a.add(o,c,l,h),this.scene.add(a)}let s=new ne({color:16771453,emissive:new Je(4909311),emissiveIntensity:1.8,roughness:.2});this.zeusGateMats.push(s);for(let r of[296,266,236]){let a=new A(new Be(1.15,.08,.22),s);a.position.set(Pt(197)-.42,.06,Lt(r)),a.rotation.y=.48;let o=new A(new Be(1.15,.08,.22),s);o.position.set(Pt(197)+.42,.06,Lt(r)),o.rotation.y=-.48,this.scene.add(a,o)}}buildGodStatues(){let e=new ne({color:15657180,roughness:.38,metalness:.02}),t=new ne({color:15127472,roughness:.42,metalness:.02}),n=new ne({color:14265678,roughness:.28,metalness:.95,envMapIntensity:1.3}),s=new ne({color:10250804,roughness:.36,metalness:.88,envMapIntensity:1.15}),r=new ne({color:6177574,roughness:.48,metalness:.8}),a=new ne({color:5214080,roughness:.62,metalness:.45}),o=new ne({color:9274746,roughness:.85,metalness:.02}),c=new ne({color:1709336,roughness:.22,metalness:.15}),l=new ne({color:14015974,roughness:.2,metalness:.95,envMapIntensity:1.3}),h=new ne({color:3882308,roughness:.38,metalness:.9}),d=new ne({color:3811868,roughness:.7,metalness:.1}),u=new ne({color:13616822,roughness:.7,metalness:.03}),p=new ne({color:8017196,roughness:.42,metalness:.85}),m=(x,g,f,E)=>new A(new un(Math.max(x,g),f,4,10),E);for(let x of Ja){let g=rt[x.level-1],f=new Ge,E=x.level===10,_=E?1.55:2.35;f.position.set(Pt(x.x),_,Lt(x.y)),f.rotation.y=x.facing;let M=new ne({color:g.accent,emissive:new Je(g.primary),emissiveIntensity:1.5,roughness:.25,metalness:.4}),T=s,b=r,y=r,v=n;x.level===1?(T=c,b=new ne({color:2365986,roughness:.75,metalness:.05}),y=c,v=r):x.level===2?(T=a,b=a,y=a,v=s):x.level===3?(T=s,b=r,y=r,v=s):x.level===4?(T=s,b=n,y=r,v=n):x.level===5?(T=t,b=e,y=n,v=n):x.level===6?(T=e,b=e,y=t,v=l):x.level===7?(T=r,b=s,y=r,v=h):x.level===8?(T=e,b=t,y=t,v=n):x.level===9?(T=e,b=new ne({color:14208998,roughness:.45,metalness:.02}),y=t,v=n):x.level===10&&(T=e,b=e,y=e,v=n);let H=E?1.7:.95,S=new A(new Be(H*2.1,.22,H*2.1),u);S.position.y=-.62,f.add(S);let U=new A(new Be(H*1.8,.16,H*1.8),u);U.position.y=-.43,f.add(U);let F=new A(new pe(H*.78,H*.86,.42,24),x.level===1||x.level===7?p:u);F.position.y=-.14,f.add(F);let G=new A(new Et(H*.84,.045,8,28),v);G.rotation.x=Math.PI/2,G.position.y=-.14,f.add(G);let Z=new A(new Et(H*.8,.05,8,28),M);Z.rotation.x=Math.PI/2,Z.position.y=.08,f.add(Z);let P=new Ge;P.scale.setScalar(E?1.38:1.08);for(let q of[-1,1]){let $=m(.15,.13,.55,T);$.position.set(q*.17,.72,q===1?.04:-.02),P.add($);let le=m(.12,.08,.55,T);le.position.set(q*.18,.3,q===1?.06:-.03),P.add(le);let ue=new A(new Be(.16,.08,.34),T);ue.position.set(q*.18,.05,.06),P.add(ue);let te=new A(new Et(.08,.015,6,10),v);te.rotation.x=Math.PI/2,te.position.set(q*.18,.12,0),P.add(te)}let O=new A(new Me(.3,16,12),T);O.scale.set(1.05,.7,.8),O.position.y=1.08,P.add(O);let W=[new Fe(.24,0),new Fe(.27,.12),new Fe(.25,.28),new Fe(.31,.46),new Fe(.36,.62),new Fe(.34,.74),new Fe(.22,.82),new Fe(.12,.86)],k=new A(new pa(W,20),T);k.scale.z=.72,k.position.y=1.12,P.add(k);for(let q of[-1,1]){let $=new A(new Me(.15,12,10),T);$.scale.set(1.1,.75,.55),$.position.set(q*.15,1.66,.17),P.add($)}let Y=new A(new Me(.16,10,8),T);Y.scale.set(.9,1.2,.45),Y.position.set(0,1.36,.15),P.add(Y);let Q=new A(new pe(.1,.12,.18,10),T);Q.position.y=2.02,P.add(Q);let de=new A(new Me(.25,18,14),T);de.scale.set(.92,1.12,1),de.position.y=2.28,P.add(de);let _e=new A(new Me(.17,12,10),T);_e.scale.set(.95,.8,.9),_e.position.set(0,2.14,.06),P.add(_e);let Ne=new A(new _t(.045,.13,6),T);Ne.rotation.x=Math.PI/2+.3,Ne.position.set(0,2.27,.25),P.add(Ne);let re=new A(new Be(.3,.05,.08),T);re.position.set(0,2.36,.2),P.add(re);let ce=new A(new Me(.265,14,10,0,Math.PI*2,0,Math.PI*.62),y);ce.position.set(0,2.31,-.03),ce.rotation.x=-.25,P.add(ce);for(let q of[-1,1]){let $=new A(new Me(.16,12,10),T);$.position.set(q*.4,1.86,0),P.add($)}let Ce=m(.1,.085,.42,T);Ce.position.set(-.47,1.58,.02),Ce.rotation.z=.18,P.add(Ce);let Pe=m(.08,.065,.4,T);Pe.position.set(-.56,1.2,.16),Pe.rotation.x=-.55,P.add(Pe);let we=new A(new Me(.085,10,8),T);we.scale.set(.8,1.1,.6),we.position.set(-.58,.98,.32),P.add(we);let ke=m(.1,.085,.4,T);ke.position.set(.5,1.72,.05),ke.rotation.z=-.9,P.add(ke);let ut=m(.08,.065,.42,T);ut.position.set(.72,1.98,.16),ut.rotation.z=-.15,P.add(ut);let tt=new A(new Me(.085,10,8),T);if(tt.position.set(.76,2.22,.2),P.add(tt),x.level===6||x.level===8||x.level===9){let q=new A(new pe(.3,.5,1.75,22,1,!0),b);q.material.side=Nt,q.position.y=.95,P.add(q);let $=new A(new pe(.37,.31,.62,20,1,!0),b);$.scale.z=.8,$.position.y=1.55,P.add($);for(let ue=0;ue<10;ue++){let te=ue/10*Math.PI*2,me=new A(new pe(.025,.04,1.7,6),b);me.position.set(Math.cos(te)*.41,.95,Math.sin(te)*.41),me.rotation.z=-Math.cos(te)*.11,me.rotation.x=Math.sin(te)*.11,P.add(me)}let le=new A(new Et(.33,.035,6,20),v);le.rotation.x=Math.PI/2,le.scale.z=.82,le.position.y=1.3,P.add(le)}else{let q=new A(new pe(.32,.46,.62,18,1,!0),b);q.material.side=Nt,q.position.y=.86,P.add(q);for(let ue=0;ue<8;ue++){let te=ue/8*Math.PI*2,me=new A(new Be(.05,.58,.06),b);me.position.set(Math.cos(te)*.4,.86,Math.sin(te)*.4),P.add(me)}let $=new A(new Et(.3,.09,8,18,Math.PI*1.1),b);$.rotation.x=Math.PI/2,$.rotation.z=.6,$.position.set(-.08,1.78,.02),$.scale.z=.8,P.add($);let le=new A(new Et(.31,.035,6,18),v);le.rotation.x=Math.PI/2,le.position.y=1.16,P.add(le)}let Oe=(q,$,le,ue,te,me)=>{let Te=new A(new pe(te,te,ue,10),me);return Te.position.set(q,$,le),P.add(Te),Te};if(x.level===1){let q=new A(new Me(.36,16,12,0,Math.PI*2,0,Math.PI*.62),b);q.position.set(0,2.36,-.05),q.scale.set(1,1.15,1.05),P.add(q);let $=new A(new pe(.42,.62,1.9,18,1,!0,Math.PI*.55,Math.PI*.9),b);$.material.side=Nt,$.position.set(0,1.05,-.05),P.add($);let le=new ne({color:16726554,emissive:16722440,emissiveIntensity:3});for(let te of[-.09,.09]){let me=new A(new Me(.04,8,6),le);me.position.set(te,2.3,.22),P.add(me)}Oe(.78,1.55,.22,2.9,.035,r);let ue=new A(new Be(.34,.05,.05),r);ue.position.set(.78,2.95,.22),P.add(ue);for(let te of[-.15,.15]){let me=new A(new pe(.022,.022,.42,6),r);me.position.set(.78+te,3.16,.22),P.add(me);let Te=new A(new _t(.04,.16,6),M);Te.position.set(.78+te,3.44,.22),P.add(Te)}}else if(x.level===2){let q=new A(new _t(.2,.5,10),y);q.rotation.x=Math.PI,q.position.set(0,2,.17),P.add(q);let $=new A(new Et(.24,.04,8,18),v);$.rotation.x=Math.PI/2,$.position.y=2.5,P.add($);for(let ue=0;ue<5;ue++){let te=-.9+ue*.45,me=new A(new _t(.035,.2,5),v);me.position.set(Math.sin(te)*.24,2.6,Math.cos(te)*.24),P.add(me)}Oe(.78,1.6,.22,3.1,.035,v);let le=new A(new Be(.5,.05,.05),v);le.position.set(.78,3.05,.22),P.add(le);for(let ue of[-.22,0,.22]){let te=new A(new pe(.02,.02,.36,6),v);te.position.set(.78+ue,3.24,.22),P.add(te);let me=new A(new _t(.04,.18,6),v);me.position.set(.78+ue,3.5,.22),P.add(me)}}else if(x.level===3){let q=new A(new pe(.38,.3,.7,18),s);q.scale.z=.78,q.position.y=1.55,P.add(q);let $=new A(new Me(.29,16,12),s);$.scale.set(1,1.15,1.05),$.position.y=2.32,P.add($);let le=new A(new Be(.06,.26,.06),s);le.position.set(0,2.24,.28),P.add(le);for(let at of[-.13,.13]){let xt=new A(new Be(.08,.24,.18),s);xt.position.set(at,2.2,.18),P.add(xt)}let ue=new A(new Be(.08,.12,.5),s);ue.position.set(0,2.64,-.02),P.add(ue);let te=new A(new Me(.2,12,8),new ne({color:9313302,roughness:.85}));te.scale.set(.35,.9,1.9),te.position.set(0,2.78,-.06),P.add(te);let me=new A(new Me(.55,20,10,0,Math.PI*2,0,Math.PI*.5),s);me.rotation.x=Math.PI/2,me.scale.z=.35,me.position.set(-.66,1.25,.34),P.add(me);let Te=new A(new Me(.1,10,8),n);Te.position.set(-.66,1.25,.55),P.add(Te),Oe(.8,1.7,.22,3.2,.028,r);let Ze=new A(new _t(.07,.36,8),s);Ze.position.set(.8,3.45,.22),P.add(Ze)}else if(x.level===4){let q=new A(new pe(.42,.42,.04,20),v);q.position.y=2.5,P.add(q);let $=new A(new Me(.24,14,8,0,Math.PI*2,0,Math.PI*.5),v);$.position.y=2.5,P.add($);for(let ue of[-1,1]){let te=new A(new Me(.16,10,6),e);te.scale.set(1.6,.25,.6),te.position.set(ue*.36,2.6,-.02),te.rotation.z=ue*-.5,P.add(te);let me=new A(new Me(.08,8,6),e);me.scale.set(1.6,.25,.6),me.position.set(ue*.26,.16,-.08),P.add(me)}Oe(.78,1.55,.22,2.4,.028,v);let le=new A(new Me(.08,10,8),v);le.position.set(.78,2.78,.22),P.add(le);for(let ue of[-1,1]){let te=new A(new Et(.09,.022,6,12,Math.PI*1.5),v);te.position.set(.78+ue*.05,2.55,.22),te.rotation.y=ue*.6,P.add(te)}}else if(x.level===5){for(let ue=0;ue<9;ue++){let te=-.2+ue/8*(Math.PI+.4),me=new A(new _t(.035,.34,5),M);me.position.set(Math.cos(te)*.36,2.34+Math.sin(te)*.36,-.08),me.rotation.z=te-Math.PI*.5,P.add(me)}let q=new A(new Et(.25,.03,6,18),n);q.rotation.x=Math.PI/2,q.position.y=2.46,P.add(q);let $=new Ge;for(let ue of[-1,1]){let te=new A(new Et(.2,.025,6,12,Math.PI),v);te.rotation.z=ue>0?-Math.PI/2:Math.PI/2,te.position.x=ue*.02,$.add(te)}let le=new A(new Be(.42,.03,.03),v);le.position.y=.2,$.add(le);for(let ue=-2;ue<=2;ue++){let te=new A(new pe(.005,.005,.36,4),l);te.position.set(ue*.06,.02,0),$.add(te)}$.position.set(-.6,1.1,.34),P.add($)}else if(x.level===6){let q=new A(new Et(.18,.035,8,16,Math.PI*1.3),l);q.position.set(0,2.62,.02),q.rotation.z=-Math.PI*.65,P.add(q);let $=new A(new Et(.62,.028,8,20,Math.PI*1.2),v);$.position.set(.72,1.55,.3),$.rotation.z=-Math.PI*.6,P.add($);let le=new A(new pe(.006,.006,1.15,4),l);le.position.set(.5,1.55,.3),P.add(le);let ue=new A(new pe(.08,.07,.6,10),r);ue.position.set(-.2,1.6,-.28),ue.rotation.z=.4,P.add(ue)}else if(x.level===7){let q=new A(new _t(.2,.46,10),y);q.rotation.x=Math.PI,q.position.set(0,2.02,.17),P.add(q);let $=new A(new pe(.22,.27,.16,12),r);$.position.y=2.52,P.add($),Oe(.78,2,.22,1.2,.03,new ne({color:5913118,roughness:.7}));let le=new A(new Be(.5,.22,.22),h);le.position.set(.78,2.64,.22),P.add(le);let ue=new A(new Be(.4,.3,.3),h);ue.position.set(-.72,.2,.3),P.add(ue);let te=new A(new Be(.8,.14,.28),h);te.position.set(-.72,.42,.3),P.add(te);let me=new A(new _t(.1,.3,8),h);me.rotation.z=Math.PI/2,me.position.set(-1.22,.42,.3),P.add(me)}else if(x.level===8){let q=new A(new Me(.28,16,12),n);q.scale.set(1,1.05,1.1),q.position.set(0,2.4,-.08),P.add(q);let $=new A(new Me(.2,12,8),new ne({color:2838428,roughness:.8}));$.scale.set(.3,.8,1.8),$.position.set(0,2.72,-.12),P.add($);let le=new A(new pe(.5,.5,.06,24),n);le.rotation.x=Math.PI/2,le.position.set(-.66,1.2,.34),P.add(le);let ue=new A(new Me(.14,10,8),r);ue.scale.z=.5,ue.position.set(-.66,1.2,.39),P.add(ue);let te=new Ge,me=new A(new Me(.15,12,10),t);me.scale.set(.85,1.3,.85),te.add(me);let Te=new A(new Me(.11,10,8),t);Te.position.y=.2,te.add(Te);for(let Ze of[-.05,.05]){let at=new A(new _t(.03,.08,5),t);at.position.set(Ze,.31,0),te.add(at);let xt=new A(new Me(.03,6,6),M);xt.position.set(Ze,.21,.09),te.add(xt)}te.position.set(.74,2.36,.2),P.add(te)}else if(x.level===9){let q=new A(new pe(.27,.22,.3,16),n);q.position.y=2.62,P.add(q);let $=new A(new Me(.34,14,10,0,Math.PI*2,0,Math.PI*.55),b);$.position.set(0,2.34,-.08),$.scale.set(1.05,1.1,1.1),P.add($);for(let te=-4;te<=4;te++){let me=te*.24,Te=new A(new Me(.1,8,6),te%2===0?a:n);Te.scale.set(.55,2.6,.18),Te.position.set(Math.sin(me)*.62,1.95+Math.cos(me)*.36,-.34),Te.rotation.z=-me,P.add(Te);let Ze=new A(new Me(.045,6,6),new ne({color:1912698,roughness:.3,metalness:.3}));Ze.position.set(Math.sin(me)*.84,1.95+Math.cos(me)*.5,-.33),P.add(Ze)}let le=Oe(.78,1.5,.22,2.5,.028,n),ue=new A(new Me(.09,8,6),n);ue.scale.y=1.4,ue.position.set(.78,2.8,.22),P.add(ue)}else if(x.level===10){let q=new A(new Be(1.7,2.6,.22),e);q.position.set(0,1.4,-.62),P.add(q);let $=new A(new Be(1.86,.18,.3),n);$.position.set(0,2.76,-.62),P.add($);for(let Te of[-1,1]){let Ze=new A(new pe(.09,.11,1.2,10),e);Ze.position.set(Te*.85,.7,-.1),P.add(Ze);let at=new A(new Me(.12,10,8),n);at.position.set(Te*.85,1.36,-.1),P.add(at);let xt=new A(new Be(.16,.1,.9),e);xt.position.set(Te*.85,1.25,-.2),P.add(xt)}let le=new A(new _t(.22,.62,12),e);le.rotation.x=Math.PI,le.position.set(0,1.98,.17),P.add(le);for(let Te=0;Te<3;Te++){let Ze=new A(new Me(.07,8,6),e);Ze.position.set((Te-1)*.1,1.78-(Te===1?.08:0),.2),P.add(Ze)}let ue=new A(new Et(.25,.035,6,18),n);ue.rotation.x=Math.PI/2,ue.position.y=2.48,P.add(ue);let te=new di;te.moveTo(0,.55),te.lineTo(-.16,.05),te.lineTo(-.04,.05),te.lineTo(-.14,-.55),te.lineTo(.18,.02),te.lineTo(.05,.02),te.lineTo(.16,.55),te.closePath();let me=new A(new fi(te,{depth:.08,bevelEnabled:!0,bevelSize:.015,bevelThickness:.015,bevelSegments:1}),M);me.position.set(.8,2.55,.22),me.rotation.z=-.2,P.add(me)}f.add(P),this.scene.add(f),this.godStatueGroups.push({group:f,baseY:_,glowMat:M,level:x.level,fig:P})}}buildZeusCrownAndLightning(){this.zeusCrownGroup=new Ge,this.zeusCrownGroup.position.set(Pt(197),1.35,Lt(84.5));let e=new ne({color:16771189,emissive:new Je(16758784),emissiveIntensity:1.25,roughness:.15,metalness:.92}),t=new A(new Et(1.55,.12,12,32),e);t.rotation.x=Math.PI/2,this.zeusCrownGroup.add(t);for(let s=0;s<8;s++){let r=s/8*Math.PI*2,a=new A(new _t(.22,.95,6),e);a.position.set(Math.cos(r)*1.45,.45,Math.sin(r)*1.45),this.zeusCrownGroup.add(a)}this.scene.add(this.zeusCrownGroup);let n=new rs({color:11466495,transparent:!0,opacity:0});for(let s=0;s<3;s++){let r=[];for(let o=0;o<=10;o++)r.push(new V((s-1)*4+(Math.random()-.5)*2.2,4.5-o*.25,Lt(51.2+o*41)));let a=new lr(new jt().setFromPoints(r),n.clone());this.scene.add(a),this.lightningBolts.push(a)}}buildPegasus(){this.pegasusGroup=new Ge;let e=new ne({color:16183782,roughness:.32,metalness:.02}),t=new ne({color:16769658,emissive:new Je(16758528),emissiveIntensity:1.15,roughness:.18,metalness:.85}),n=new ne({color:16512746,roughness:.45,metalness:0,side:Nt}),s=new A(new un(.46,1.35,8,14),e);s.rotation.x=Math.PI/2,this.pegasusGroup.add(s);let r=new A(new Me(.54,12,10),e);r.position.set(0,.12,-.68),this.pegasusGroup.add(r);let a=new A(new pe(.24,.38,1.05,10),e);a.position.set(0,.62,-1.05),a.rotation.x=.52,this.pegasusGroup.add(a);let o=new A(new Me(.26,16,12),e);o.scale.set(.8,.8,1.5),o.position.set(0,1.02,-1.48),o.rotation.x=.32,this.pegasusGroup.add(o);let c=new A(new Me(.16,12,8),e);c.scale.set(.85,.75,1.2),c.position.set(0,.9,-1.82),this.pegasusGroup.add(c);for(let g of[-1,1]){let f=new A(new _t(.06,.24,6),e);f.position.set(g*.12,1.3,-1.36),f.rotation.x=-.2,this.pegasusGroup.add(f);let E=new A(new Me(.035,8,6),new ne({color:2760984,roughness:.2}));E.position.set(g*.19,1.08,-1.55),this.pegasusGroup.add(E)}for(let g=0;g<5;g++){let f=new A(new Me(.12,8,6),g%2?t:e);f.scale.set(.45,1.6,.9),f.position.set(0,.95-g*.1,-.72-g*.12),f.rotation.x=.7,this.pegasusGroup.add(f)}let l=new pe(.1,.08,.85,8),h=new pe(.09,.11,.16,8),d=[[-.24,-.35,-.65,-.65],[.24,-.35,-.65,-.35],[-.24,-.32,.65,.65],[.24,-.32,.65,.45]];for(let[g,f,E,_]of d){let M=new A(l,e);M.position.set(g,f,E),M.rotation.x=_;let T=new A(h,t);T.position.y=-.44,M.add(T),this.pegasusGroup.add(M)}this.pegasusTail=new Ge,this.pegasusTail.position.set(0,.1,.92);let u=new A(new Me(.22,10,8),e);u.scale.set(.8,.7,3.2),u.rotation.x=Math.PI*.62,u.position.set(0,-.18,.62),this.pegasusTail.add(u),this.pegasusGroup.add(this.pegasusTail);let p=g=>{let f=new Ge;f.position.set(g*.36,.36,-.25);for(let M=0;M<4;M++){let T=1.65-M*.14,b=new A(new Me(.5,10,6),n);b.scale.set(T,.07,.36),b.position.set(g*(T*.5),0,M*.28-.25),b.rotation.y=g*(-.12-M*.08),f.add(b)}let E=new A(new Be(1.75,.13,.16),t);E.position.set(g*.85,.04,-.36),f.add(E);let _=new Ge;_.position.set(g*1.62,0,-.2);for(let M=0;M<5;M++){let T=1.85-M*.22,b=new A(new Me(.5,10,6),M===0?t:n);b.scale.set(T,.055,.3),b.position.set(g*(T*.5),0,M*.24-.15),b.rotation.y=g*(-.2-M*.12),_.add(b)}return f.add(_),this.pegasusGroup.add(f),{inner:f,outer:_}},m=p(-1),x=p(1);this.pegasusWingLInner=m.inner,this.pegasusWingLOuter=m.outer,this.pegasusWingRInner=x.inner,this.pegasusWingROuter=x.outer,this.pegasusAuraLight=new Pi(16768880,26,20,1.5),this.pegasusAuraLight.position.set(0,.8,0),this.pegasusGroup.scale.setScalar(.92),this.pegasusGroup.position.set(Pt(260),3.4,Lt(1728)),this.scene.add(this.pegasusGroup)}buildBallPool(){this.chromeBallMat=new ne({color:16054008,roughness:.035,metalness:1,envMapIntensity:1.9}),this.goldBallMat=new ne({color:16769126,emissive:new Je(16750848),emissiveIntensity:.45,roughness:.12,metalness:.94,envMapIntensity:1.5});let e=new Me(9.5*pn,40,28),t=new Tn(9.5*pn*1.15,16);t.rotateX(-Math.PI/2);let n=new ft({color:0,transparent:!0,opacity:.42});for(let s=0;s<2;s++){let r=new A(e,this.chromeBallMat);r.visible=!1,this.scene.add(r),this.ballPool.push(r);let a=new A(t,n);a.position.y=.03,a.visible=!1,this.scene.add(a),this.ballShadowPool.push(a)}}placeBeam(e,t,n,s,r,a,o,c,l){let h=r-t,d=a-n,u=o-s,p=Math.max(.2,Math.hypot(h,d,u));e.visible=!0,e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.scale.set(c,p,l),e.quaternion.setFromUnitVectors(new V(0,1,0),new V(h/p,d/p,u/p))}buildGodPowerFX(){let e=(r,a)=>new ft({color:r,transparent:!0,opacity:a,blending:wt,depthWrite:!1,side:Nt});this.attackBeamMat=e(6221567,.9),this.attackBeam=new A(new pe(.5,.5,1,12,1,!0),this.attackBeamMat),this.attackBeam.visible=!1,this.attackBeam.renderOrder=20,this.scene.add(this.attackBeam),this.attackTeleBeamMat=e(16769162,.7),this.attackTeleBeam=new A(new pe(.5,.5,1,12,1,!0),this.attackTeleBeamMat),this.attackTeleBeam.visible=!1,this.attackTeleBeam.renderOrder=20,this.scene.add(this.attackTeleBeam),this.attackOrbMat=e(16773536,.85),this.attackOrb=new A(new Me(.8,16,12),this.attackOrbMat),this.attackOrb.visible=!1,this.attackOrb.renderOrder=21,this.scene.add(this.attackOrb),this.attackArrow=new Ge;let t=new ft({color:14221298,transparent:!0,opacity:.95,blending:wt,depthWrite:!1}),n=new A(new pe(.1,.1,2.4,8),t);n.rotation.z=Math.PI/2;let s=new A(new _t(.3,.7,6),t);s.rotation.z=Math.PI/2,s.position.x=-1.35,this.attackArrow.add(n,s),this.attackArrow.visible=!1,this.scene.add(this.attackArrow),this.attackBoltMat=new ft({color:14089215,transparent:!0,opacity:.95,blending:wt,depthWrite:!1}),this.attackBolt=new A(new pe(.32,.62,16,8),this.attackBoltMat),this.attackBolt.visible=!1,this.scene.add(this.attackBolt),this.attackLight=new Pi(16771189,0,30,1.2)}powerPts;powerPos;powerCol;powerSize;powerAlpha;powerJet;powerJetCore;powerJetMat;powerJetCoreMat;powerFlames=[];powerFlameMats=[];powerRibbons=[];powerRibbonMats=[];powerShield;powerShieldMat;powerBoltLine;powerBoltPos;powerBoltGlow;powerBoltGlowMat;powerBoltCoreMat;powerArrowTrail;powerArrowTrailMat;static POWER_N=260;buildElementalFX(){let e=i.POWER_N;this.powerPos=new Float32Array(e*3),this.powerCol=new Float32Array(e*3),this.powerSize=new Float32Array(e),this.powerAlpha=new Float32Array(e);let t=new jt;t.setAttribute("position",new xn(this.powerPos,3)),t.setAttribute("pcolor",new xn(this.powerCol,3)),t.setAttribute("psize",new xn(this.powerSize,1)),t.setAttribute("palpha",new xn(this.powerAlpha,1));let n=new ei({uniforms:{uScale:{value:600}},vertexShader:`attribute float psize; attribute float palpha; attribute vec3 pcolor; varying float vA; varying vec3 vC; uniform float uScale;
        void main(){ vA = palpha; vC = pcolor; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = psize * uScale / max(1.0, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA; varying vec3 vC;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d) * 2.0; if (r > 1.0) discard; float a = pow(1.0 - r, 1.6) * vA; gl_FragColor = vec4(vC, a); }`,transparent:!0,depthWrite:!1,blending:wt});this.powerPts=new na(t,n),this.powerPts.frustumCulled=!1,this.powerPts.renderOrder=24,this.powerPts.visible=!1,this.scene.add(this.powerPts);let s=(c,l)=>new ft({color:c,transparent:!0,opacity:l,blending:wt,depthWrite:!1,side:Nt});this.powerJetMat=new ft({color:2064342,transparent:!0,opacity:.38,depthWrite:!1,side:Nt}),this.powerJet=new A(new pe(.95,.5,1,14,1,!0),this.powerJetMat),this.powerJet.visible=!1,this.powerJet.renderOrder=21,this.scene.add(this.powerJet),this.powerJetCoreMat=new ft({color:10479871,transparent:!0,opacity:.75,depthWrite:!1,blending:wt}),this.powerJetCore=new A(new pe(.4,.22,1,10,1,!0),this.powerJetCoreMat),this.powerJetCore.visible=!1,this.powerJetCore.renderOrder=22,this.scene.add(this.powerJetCore);let r=[14163978,16738834,16761402,16774064];for(let c=0;c<4;c++){let l=s(r[c],.55-c*.06);this.powerFlameMats.push(l)}for(let c=0;c<28;c++){let l=c%4,h=new A(new _t(1,1,9,1,!0),this.powerFlameMats[l]);h.visible=!1,h.renderOrder=21+l,this.scene.add(h),this.powerFlames.push(h)}for(let c=0;c<4;c++){let l=new ft({color:c%2?16777215:14221300,transparent:!0,opacity:.45,depthWrite:!1,side:Nt,blending:wt}),h=new A(new zt(1,.22,24,1),l);h.visible=!1,h.renderOrder=22,this.scene.add(h),this.powerRibbons.push(h),this.powerRibbonMats.push(l)}this.powerShieldMat=s(16765286,.8),this.powerShield=new A(new Et(2.4,.28,10,30,Math.PI*.95),this.powerShieldMat),this.powerShield.visible=!1,this.powerShield.renderOrder=22,this.scene.add(this.powerShield);let a=48;this.powerBoltPos=new Float32Array(a*3);let o=new jt;o.setAttribute("position",new xn(this.powerBoltPos,3)),this.powerBoltGlowMat=new rs({color:5032191,transparent:!0,opacity:.55,blending:wt,depthWrite:!1}),this.powerBoltGlow=new cr(o,this.powerBoltGlowMat),this.powerBoltGlow.frustumCulled=!1,this.powerBoltGlow.visible=!1,this.scene.add(this.powerBoltGlow),this.powerBoltCoreMat=new rs({color:15924991,transparent:!0,opacity:1,blending:wt,depthWrite:!1}),this.powerBoltLine=new cr(o,this.powerBoltCoreMat),this.powerBoltLine.frustumCulled=!1,this.powerBoltLine.visible=!1,this.powerBoltLine.renderOrder=23,this.scene.add(this.powerBoltLine),this.powerArrowTrailMat=s(15269880,.55),this.powerArrowTrail=new A(new pe(.05,.22,1,8,1,!0),this.powerArrowTrailMat),this.powerArrowTrail.visible=!1,this.scene.add(this.powerArrowTrail)}hideElementalFX(){this.powerPts.visible=!1,this.powerJet.visible=!1,this.powerJetCore.visible=!1;for(let e of this.powerFlames)e.visible=!1;for(let e of this.powerRibbons)e.visible=!1;this.powerShield.visible=!1,this.powerBoltLine.visible=!1,this.powerBoltGlow.visible=!1,this.powerArrowTrail.visible=!1}orientAlong(e,t,n,s,r,a,o){let c=r-t,l=a-n,h=o-s;e.position.set((t+r)/2,(n+a)/2,(s+o)/2),e.quaternion.setFromUnitVectors(new V(0,1,0),new V(c,l,h).normalize())}updateElementalFX(e){this.hideElementalFX();let t=e.godAttack;if(!t||t.level<1||t.level>10||t.phase==="idle")return;let n=t.level,s=e.time,r=Pt(t.originX),a=Lt(t.originY),o=n===10?5:4.4,c=Pt(t.targetX),l=Lt(t.targetY),h=1,d=t.phase==="charge",u=t.progress;!d&&(n===2||n===4||n===6)&&(c=Pt(t.projX),n===6&&(l=Lt(t.projY)));let p=d?.12:Math.min(1,.25+u*3),m=r+(c-r)*p,x=o+(h-o)*p,g=a+(l-a)*p,f=d?.8:Math.max(.2,1-Math.max(0,u-.6)*2),E=m-r,_=g-a,M=Math.max(.001,Math.hypot(E,_)),T=-_/M,b=E/M,y=i.POWER_N,v=0,H=(P,O,W,k,Y,Q,de,_e)=>{v>=y||(this.powerPos[v*3]=P,this.powerPos[v*3+1]=O,this.powerPos[v*3+2]=W,this.powerCol[v*3]=k,this.powerCol[v*3+1]=Y,this.powerCol[v*3+2]=Q,this.powerSize[v]=de,this.powerAlpha[v]=_e,v++)},S=(P,O)=>{let W=Math.sin(P*12.9898+O*78.233)*43758.5453;return W-Math.floor(W)},U=n===1||n===3||n===5||n===7;if(U){let O=n===1?[1,.55,.5]:n===7?[1,.8,.55]:[1,1,1];for(let k=0;k<7;k++){let Y=k/7,Q=Math.min(1,(k+1.6)/7);for(let de=0;de<4;de++){let _e=this.powerFlames[k*4+de],Ne=.8+.2*Math.sin(s*23+k*1.7+de)+.08*Math.sin(s*41+k*3.1),re=Math.sin(s*13+k*2.2+de)*.18*(Y+.3),ce=r+(m-r)*Y,Ce=o+(x-o)*Y+Math.sin(s*9+k)*.12,Pe=a+(g-a)*Y,we=r+(m-r)*Q,ke=o+(x-o)*Q,ut=a+(g-a)*Q;this.orientAlong(_e,ce+T*re,Ce,Pe+b*re,we+T*re,ke,ut+b*re);let tt=Math.max(.3,Math.hypot(we-ce,ke-Ce,ut-Pe)),pt=(.55+Q*1.25)*(1-de*.22)*Ne;_e.scale.set(pt,tt,pt),_e.visible=p>.05}}for(let k=0;k<4;k++){this.powerFlameMats[k].opacity=(.5-k*.05)*f;let Y=new Je(this.powerFlameMats[k].color)}n===1?(this.powerFlameMats[0].color.setHex(11538448),this.powerFlameMats[1].color.setHex(16726544)):n===3?(this.powerFlameMats[0].color.setHex(14163978),this.powerFlameMats[1].color.setHex(16734720)):n===5?(this.powerFlameMats[0].color.setHex(16742928),this.powerFlameMats[1].color.setHex(16754720),this.powerFlameMats[2].color.setHex(16769120)):(this.powerFlameMats[0].color.setHex(13117450),this.powerFlameMats[1].color.setHex(16738834));let W=d?30:150;for(let k=0;k<W;k++){let Y=.55+S(k,1)*.6,Q=(s*Y+S(k,2))%1,de=.25+Q*1.3,_e=(S(k,3)-.5)*2*de,Ne=(S(k,4)-.5)*2*de,re=Q*Q*(1.2+S(k,5)*2.2),ce=r+(m-r)*Q+T*_e*.7+Ne*.3,Ce=a+(g-a)*Q+b*_e*.7,Pe=o+(x-o)*Q+re+(S(k,6)-.5)*.6,we=1-Q,ke=n===7&&S(k,7)>.6;H(ce,Pe,Ce,1,ke?.95:.45+we*.5,ke?.6:.08+we*.25,(ke?.35:.55)+S(k,8)*.5,(.9-Q*.6)*f)}if(!d&&u>.2)for(let k=0;k<40;k++){let Y=S(k,9)*Math.PI*2,Q=(s*2.2+S(k,10))%1*2.6;H(c+Math.cos(Y)*Q,h+Q*.6+S(k,11)*1.2,l+Math.sin(Y)*Q,1,.55+S(k,12)*.4,.15,.7+S(k,13)*.6,.8*f)}}else if(n===2){p>.05&&(this.placeBeam(this.powerJet,r,o,a,m,x,g,1+.12*Math.sin(s*17),1+.12*Math.cos(s*15)),this.placeBeam(this.powerJetCore,r,o+.05,a,m,x+.05,g,1+.2*Math.sin(s*26),1),this.powerJetMat.opacity=.38*f,this.powerJetCoreMat.opacity=.8*f);let P=d?30:170;for(let O=0;O<P;O++){let W=.8+S(O,1)*.7,k=(s*W+S(O,2))%1,Y=S(O,3)>.45,Q=.3+k*1.1,de=(S(O,4)-.5)*2*Q,_e=Math.sin(k*Math.PI)*(.4+S(O,5)*1),Ne=r+(m-r)*k+T*de,re=a+(g-a)*k+b*de,ce=o+(x-o)*k+_e+(S(O,6)-.5)*.5;Y?H(Ne,ce,re,.92,.98,1,.5+S(O,7)*.6,(.85-k*.3)*f):H(Ne,ce,re,.25,.65+S(O,8)*.25,1,.6+S(O,7)*.7,(.8-k*.3)*f)}if(!d)for(let O=0;O<50;O++){let W=S(O,9)*Math.PI*2,k=(s*1.8+S(O,10))%1,Y=k*3,Q=h+Math.sin(k*Math.PI)*(1.5+S(O,11)*1.5);H(c+Math.cos(W)*Y,Q,l+Math.sin(W)*Y*.8,.85,.95,1,.55+S(O,12)*.6,(1-k)*f)}}else if(n===4){let P=Math.max(.3,Math.hypot(m-r,g-a));for(let O=0;O<this.powerRibbons.length;O++){let W=this.powerRibbons[O];this.orientAlong(W,r,o-.6+O*.4,a,m,x+.2+O*.25,g),W.rotateY(Math.PI/2+O*.8+s*(3+O)),W.scale.set(P,1+O*.3,1);let k=W.geometry.getAttribute("position");for(let Y=0;Y<k.count;Y++){let Q=k.getX(Y);k.setZ(Y,Math.sin(Q*9+s*14+O*1.6)*.45)}k.needsUpdate=!0,W.visible=p>.05,this.powerRibbonMats[O].opacity=.5*f}for(let O=0;O<(d?20:90);O++){let W=(s*1.3+S(O,2))%1,k=W*14+O,Y=.4+W*1;H(r+(m-r)*W+Math.cos(k)*Y*T,o+(x-o)*W+Math.sin(k)*Y,a+(g-a)*W+Math.cos(k)*Y*b,.9,1,.96,.35+S(O,3)*.3,.6*f)}}else if(n===6){if(!d){this.attackArrow.visible=!0,this.attackArrow.position.set(c,1.7,l),this.attackArrow.scale.setScalar(1.6);let P=c-r,O=l-a;this.attackArrow.rotation.y=Math.atan2(-O,P)+Math.PI,this.placeBeam(this.powerArrowTrail,r,o,a,c,1.7,l,1,1),this.powerArrowTrailMat.opacity=.45*f}for(let P=0;P<(d?16:70);P++){let O=d?S(P,1)*.15:S(P,1),W=.4+.6*Math.abs(Math.sin(s*9+P));H(r+(c-r)*O+(S(P,2)-.5)*.6,o+(1.7-o)*O+(S(P,3)-.5)*.6,a+(l-a)*O+(S(P,4)-.5)*.6,.85,1,.95,.25+S(P,5)*.35,W*.8*f)}}else if(n===8){let P=Pt(197),O=Lt(672);this.powerShield.visible=!0,this.powerShield.position.set(P,.6,O+.4),this.powerShield.rotation.set(0,0,Math.PI*.025);let W=d?.5+u*.5:1+.04*Math.sin(s*10);this.powerShield.scale.set(W*1.25,W,1),this.powerShieldMat.opacity=(.65+.25*Math.sin(s*12))*f;for(let k=0;k<80;k++){let Y=Math.PI*.025+S(k,1)*Math.PI*.95,Q=2.4*W+(S(k,2)-.5)*.5;H(P+Math.cos(Y)*Q*1.25,.6+Math.sin(Y)*Q,O+.4+(S(k,3)-.5)*.4,1,.85,.4,.3+S(k,4)*.4,(.5+.5*Math.sin(s*8+k))*f)}}else if(n===9){let P=d?r:c,O=d?a:l,W=d?o:1.8;for(let k=0;k<200;k++){let Y=S(k,1),Q=Y*Math.PI*7+s*(5+S(k,2)*3)+k*.3,de=(.3+Y*3)*(d?.5:1),_e=S(k,3)>.6,Ne=P+Math.cos(Q)*de,re=O+Math.sin(Q)*de,ce=W+(Y-.3)*3.2+Math.sin(s*6+k)*.15;_e?H(Ne,ce,re,1,.82,.35,.35+S(k,4)*.4,.85*f):H(Ne,ce,re,.72,.35,1,.5+S(k,4)*.6,.8*f)}}else if(n===10){let O=Math.sin(s*47)>-.6?1:.35,W=r,k=o+2,Y=a,Q=d?r+(c-r)*.2:c,de=d?a+(l-a)*.2:l,_e=d?o:h,Ne=0,re=[];for(let ce=0;ce<14;ce++){let Ce=(ce+1)/14,Pe=ce===13?0:1.1,we=Math.floor(s*24),ke=r+(Q-r)*Ce+(S(ce,we)-.5)*2*Pe,ut=a+(de-a)*Ce+(S(ce+50,we)-.5)*2*Pe,tt=Z(o,_e,Ce)+(ce===13?0:(S(ce+90,we)-.5)*.8);this.powerBoltPos[Ne++]=W,this.powerBoltPos[Ne++]=k,this.powerBoltPos[Ne++]=Y,this.powerBoltPos[Ne++]=ke,this.powerBoltPos[Ne++]=tt,this.powerBoltPos[Ne++]=ut,ce>2&&ce<12&&ce%3===0&&re.push(ke,tt,ut,ce),W=ke,k=tt,Y=ut}for(let ce=0;ce<re.length&&Ne<this.powerBoltPos.length-12;ce+=4){let Ce=re[ce],Pe=re[ce+1],we=re[ce+2],ke=re[ce+3];for(let ut=0;ut<3;ut++){let tt=Ce+(S(ke+ut,ce)-.3)*2.2,pt=Pe-.8-S(ut,ke)*.6,Oe=we+(S(ke+ut+7,ce)-.5)*2.2;this.powerBoltPos[Ne++]=Ce,this.powerBoltPos[Ne++]=Pe,this.powerBoltPos[Ne++]=we,this.powerBoltPos[Ne++]=tt,this.powerBoltPos[Ne++]=pt,this.powerBoltPos[Ne++]=Oe,Ce=tt,Pe=pt,we=Oe}}for(;Ne<this.powerBoltPos.length;)this.powerBoltPos[Ne]=W,Ne++;this.powerBoltLine.geometry.getAttribute("position").needsUpdate=!0,this.powerBoltLine.visible=!0,this.powerBoltGlow.visible=!0,this.powerBoltLine.scale.setScalar(1),this.powerBoltCoreMat.opacity=O*f,this.powerBoltGlowMat.opacity=.55*O*f;for(let ce=0;ce<60;ce++){let Ce=S(ce,1);H(r+(Q-r)*Ce+(S(ce,2)-.5)*2.4,Z(o,_e,Ce)+(S(ce,3)-.5)*2,a+(de-a)*Ce+(S(ce,4)-.5)*2.4,.75,.92,1,.3+S(ce,5)*.4,O*f*S(ce,6))}}for(let P=v;P<y;P++)this.powerAlpha[P]=0;let F=this.powerPts.geometry;F.getAttribute("position").needsUpdate=!0,F.getAttribute("pcolor").needsUpdate=!0,F.getAttribute("psize").needsUpdate=!0,F.getAttribute("palpha").needsUpdate=!0,this.powerPts.visible=v>0;let G=this.powerPts.material;G.uniforms.uScale.value=700,this.attackLight.position.set(d?r:c,d?o:3,d?a:l),this.attackLight.intensity=(d?40:80)*f,this.attackLight.color.setHex(U?16742954:n===2?4245759:n===9?12611839:14678271);function Z(P,O,W){return P+(O-P)*W}}buildSisyphus(){let e=new ne({color:14471096,roughness:.5,metalness:.02}),t=new ne({color:11116687,roughness:.78,metalness:.02}),n=new ne({color:10129535,roughness:.85}),s=new ne({color:11569733,roughness:.38,metalness:.85}),r=new Ge,a=776*.5;r.position.set(Pt(a),0,Lt(3161.6));let o=new Ge;r.add(o);let c=new A(new pe(.42,.5,.5,10),t);c.position.y=1.25,o.add(c);let l=new A(new pe(.62,.42,1.15,12),e);l.position.y=2,o.add(l);let h=new A(new pe(.66,.5,.9,12,1,!0,0,Math.PI*1.2),t);h.position.y=2.05,h.rotation.y=.6,o.add(h);let d=new A(new pe(.5,.66,.8,12,1,!0),t);d.position.y=.95,o.add(d);let u=new A(new Et(.47,.07,6,16),s);u.rotation.x=Math.PI/2,u.position.y=1.45,o.add(u);let p=new A(new Me(.36,14,12),e);p.position.y=2.85,o.add(p);let m=new A(new Me(.39,12,10,0,Math.PI*2,0,Math.PI*.6),n);m.position.y=2.9,o.add(m);let x=new A(new _t(.22,.42,8),n);x.position.set(0,2.58,-.22),x.rotation.x=Math.PI,o.add(x);let g=y=>{let v=new Ge;v.position.set(y*.66,2.45,0);let H=new A(new un(.19,.62,4,8),e);H.position.y=-.42,v.add(H);let S=new A(new un(.16,.6,4,8),e);S.position.set(0,-.78,-.38),S.rotation.x=-.9,v.add(S);let U=new A(new Me(.17,8,8),e);return U.position.set(0,-.95,-.72),v.add(U),o.add(v),v};this.sisyphusArmL=g(-1),this.sisyphusArmR=g(1);let f=y=>{let v=new Ge;v.position.set(y*.24,1.1,0);let H=new A(new un(.2,.8,4,8),e);H.position.y=-.55,v.add(H);let S=new A(new Be(.3,.14,.5),n);return S.position.set(0,-1.02,-.1),v.add(S),r.add(v),v};this.sisyphusLegL=f(-1),this.sisyphusLegR=f(1);let E=new ne({color:9143160,roughness:.92,metalness:.02,flatShading:!0}),_=new bs(.95,2),M=_.getAttribute("position");for(let y=0;y<M.count;y++){let v=M.getX(y),H=M.getY(y),S=M.getZ(y),U=1+.09*Math.sin(v*7.1+H*3.3)*Math.cos(S*5.7-H*2.1)+.05*Math.sin(S*11+v*4);M.setXYZ(y,v*U,H*U*.92,S*U)}_.computeVertexNormals();let T=new A(_,E);T.position.set(0,1.05,-1.75),r.add(T);let b=new A(new pe(.8,.95,.18,14),new ne({color:6116940,roughness:.9}));b.position.set(0,.09,-1.75),r.add(b),this.scene.add(r),this.sisyphusGroup=r,this.sisyphusBody=o}updateSisyphus(e,t){let n=Math.max(0,Math.min(1,e.plungerPull||0)),s=e.sisyphusPush||0,r=e.sisyphusReturn||0,a=776*.5,o=n*.9,c=.12+n*.25;if(s>0){let d=1-s;o=-Math.sin(d*Math.PI)*2.4,c=.45-d*.15}else r>0&&(o=0,c=.1);this.sisyphusGroup.position.set(Pt(312),0,Lt(3046.4)-n*.5+(s>0?-Math.sin((1-s)*Math.PI)*.6:0)),this.sisyphusGroup.scale.setScalar(.95),this.sisyphusGroup.rotation.y=-1.2,this.sisyphusBody.rotation.x=-c,this.sisyphusBody.position.y=-(n*.35+(s>0?.1:0));let l=r>0?Math.sin(e.time*9)*.45:s>0?.6:n*.3;this.sisyphusLegL.rotation.x=l,this.sisyphusLegR.rotation.x=-l;let h=s>0?-1.35:-.9-n*.25;this.sisyphusArmL.rotation.x+=(h-this.sisyphusArmL.rotation.x)*Math.min(1,t*10),this.sisyphusArmR.rotation.x+=(h-this.sisyphusArmR.rotation.x)*Math.min(1,t*10)}buildPrometheus(){let e=Gn[ps],t=new ne({color:7234650,roughness:.95,metalness:.02,flatShading:!0}),n=new ne({color:11565637,roughness:.38,metalness:.85}),s=new ne({color:7168600,roughness:.42,metalness:.9}),r=new ne({color:13616301,roughness:.8}),a=new Ge;a.position.set(Pt(e.x),0,Lt(e.y));let o=new A(new Zn(1,1),t);o.scale.set(.75,1.7,.6),o.position.set(0,1.6,-.55),a.add(o);let c=new Ge;c.position.set(0,0,.25);let l=new A(new pe(.3,.24,.95,10),n);l.position.y=1.75,c.add(l);let h=new A(new pe(.27,.34,.45,10),r);h.position.y=1.15,c.add(h);let d=new A(new Me(.24,12,10),n);d.position.y=2.45,c.add(d);let u=new A(new Me(.26,10,8,0,Math.PI*2,0,Math.PI*.55),new ne({color:2825234,roughness:.8}));u.position.y=2.48,c.add(u);for(let H of[-1,1]){let S=new A(new un(.09,.7,3,6),n);S.position.set(H*.62,2.12,-.1),S.rotation.z=H*1.25,c.add(S);let U=new A(new un(.11,.8,3,6),n);U.position.set(H*.14,.55,0),c.add(U)}for(let H=0;H<3;H++){let S=new A(new Et(.33,.045,6,14),s);S.rotation.x=Math.PI/2,S.rotation.y=.25*H,S.position.y=1.5+H*.26,c.add(S)}for(let H of[-1,1]){let S=new A(new pe(.035,.035,.7,6),s);S.position.set(H*.75,2.35,-.35),S.rotation.x=1.1,S.rotation.z=H*.5,c.add(S)}a.add(c),this.scene.add(a),this.prometheusGroup=a;let p=new ne({color:4861462,roughness:.75,metalness:0}),m=new ne({color:9068076,roughness:.7}),x=new ne({color:14206884,roughness:.7}),g=new ne({color:15909424,roughness:.4}),f=new Ge,E=new A(new Me(.28,10,8),p);E.scale.set(.8,.7,1.5),f.add(E);let _=new A(new Me(.17,12,10),x);_.position.set(0,.12,.42),f.add(_);let M=new A(new Me(.2,10,8),m);M.scale.set(.8,.7,1),M.position.set(0,-.08,.18),f.add(M);for(let H of[-1,1]){let S=new A(new Me(.035,6,6),new ne({color:15909424,roughness:.3}));S.position.set(H*.1,.16,.52),f.add(S)}let T=new A(new Me(.2,8,6),x);T.scale.set(.9,.15,1.4),T.position.set(0,0,-.62),f.add(T);let b=new A(new _t(.07,.24,6),g);b.position.set(0,.08,.62),b.rotation.x=Math.PI/2,f.add(b);let y=new A(new Be(.3,.04,.4),m);y.position.set(0,.02,-.55),f.add(y);let v=H=>{let S=new Ge;S.position.set(H*.18,.08,0);let U=new A(new Me(.36,10,6),p);U.scale.set(1.05,.1,.62),U.position.x=H*.38,S.add(U);for(let F=0;F<5;F++){let G=new A(new Me(.2,8,5),F%2?m:p);G.scale.set(1.9-F*.12,.07,.28),G.position.set(H*(.95+F*.02),-.01,.16-F*.09),G.rotation.y=H*(.1+F*.12),S.add(G)}return f.add(S),S};this.eagleWingL=v(-1),this.eagleWingR=v(1),this.scene.add(f),this.eagleGroup=f}updatePrometheus(e,t){let n=Gn[ps],s=e.prometheusFlash||0,r=e.prometheusPeck||0,a=e.time,o=(Math.sin(a*1.3)+1)*.5,c=a*1.6,l=2.6-o*1.55-r*.4,h=Pt(n.x),d=Lt(n.y),u=h+Math.cos(c)*l,p=d+Math.sin(c)*l*.8,m=3.4-o*1.3+Math.sin(a*5)*.12+s*.8;this.eagleGroup.position.set(u,m,p),this.eagleGroup.rotation.y=-c+Math.PI;let x=Math.sin(a*(14+r*12))*(.75+s*.3);this.eagleWingL.rotation.z=-x,this.eagleWingR.rotation.z=x,this.eagleGroup.rotation.x=o>.7?Math.sin(a*18)*.35:.05,this.prometheusGroup.rotation.z=s>.05?Math.sin(a*40)*.05*s:0}buildLabyrinthSink(){let e=new Ge;e.position.set(Pt(yn.x),0,Lt(yn.y));let t=yn.r*pn,n=new A(new Tn(t,28),new ft({color:460035}));n.rotation.x=-Math.PI/2,n.position.y=.02,e.add(n),this.labyrinthSinkMat=new ft({color:14725184,transparent:!0,opacity:.95,blending:wt,depthWrite:!1});let s=new A(new Et(t+.06,.07,8,32),new ne({color:13935671,emissive:12092975,emissiveIntensity:1.6,metalness:.9,roughness:.25}));s.rotation.x=Math.PI/2,s.position.y=.05,e.add(s);let r=[];for(let a=0;a<=60;a++){let o=a/60,c=o*Math.PI*5,l=t*(1-o*.9);r.push(new V(Math.cos(c)*l,.04,Math.sin(c)*l))}this.labyrinthSpiral=new A(new jn(new Ci(r),80,.045,6,!1),this.labyrinthSinkMat),e.add(this.labyrinthSpiral),this.scene.add(e),this.labyrinthSinkGroup=e}updateLabyrinthSink(e){let t=e.labyrinthCooldown||0;this.labyrinthSpiral.rotation.y=e.time*(t>0?.6:2.4),this.labyrinthSinkMat.opacity=t>0?.3:.75+.25*Math.sin(e.time*6),this.labyrinthSinkGroup.scale.setScalar(1+(t>0?0:.05*Math.sin(e.time*6)))}buildSparks(){let e=new fr(.16,0);for(let t=0;t<56;t++){let n=new ft({color:16771200,transparent:!0,opacity:0}),s=new A(e,n);s.visible=!1,this.scene.add(s),this.sparks.push({mesh:s,vx:0,vy:0,vz:0,life:0,maxLife:.5})}}projVec=new V;projectPlayfield(e,t,n=0){let s=this.projVec.set(Pt(e),n,Lt(t));return s.project(this.camera),{x:(s.x*.5+.5)*this.lastW,y:(-s.y*.5+.5)*this.lastH,visible:s.z>-1&&s.z<1}}spawnBurst(e,t,n,s=8,r=3.5){for(let a=0;a<s;a++){let o=this.sparks[this.sparkIdx%this.sparks.length];this.sparkIdx++,o.mesh.position.set(Pt(e),.7+Math.random()*.6,Lt(t));let c=Math.random()*Math.PI*2,l=2.2+Math.random()*5.2;o.vx=Math.cos(c)*l,o.vy=r+Math.random()*4.5,o.vz=Math.sin(c)*l,o.maxLife=.35+Math.random()*.32,o.life=o.maxLife;let h=o.mesh.material;h.color.setHex(n),h.opacity=1,o.mesh.visible=!0}}resize(e,t){this.disposed||e<=0||t<=0||e===this.lastW&&t===this.lastH||(this.lastW=e,this.lastH=t,this.renderer.setSize(e,t,!1),this.camera.aspect=e/t,this.camera.updateProjectionMatrix())}render(e,t){if(this.disposed)return;let n=rt[Math.max(0,Math.min(9,e.activeRealm-1))];this.targetPrimary.setHex(n.primary),this.targetAccent.setHex(n.accent),this.targetAmbient.setHex(n.ambient);let s=Math.min(1,t*4.5);this.morphPrimary.lerp(this.targetPrimary,s),this.morphAccent.lerp(this.targetAccent,s),this.morphAmbient.lerp(this.targetAmbient,s),this.neonStripMat.color.copy(this.morphPrimary),this.neonStripMat.emissive.copy(this.morphPrimary),this.neonStripMat.emissiveIntensity=2+Math.sin(e.time*4.5)*.35+e.realmFlash*2.5,this.flipperCoreMat.color.copy(this.morphAccent),this.flipperCoreMat.emissive.copy(this.morphPrimary),this.flipperCoreMat.emissiveIntensity=1.45+e.realmFlash*1.5,this.hemiLight.groundColor.copy(this.morphAmbient),this.heroSpot.color.copy(this.morphPrimary),this.rimLightL.color.copy(this.morphAccent),this.rimLightR.color.copy(this.morphPrimary);let r=Lt(e.camY),a=e.camPreset||"high";if(a!==this.camPresetNow&&(this.camPresetNow=a,this.camInit=!1),a==="high")this.camera.fov!==48&&(this.camera.fov=48,this.camera.updateProjectionMatrix()),this.camera.position.set(e.shakeX*.14,33,r+25.5+e.shakeY*.14),this.camera.lookAt(e.shakeX*.06,.5,r-3.4),this.camSX=0;else{let u=a==="low",p=74;this.camera.fov!==p&&(this.camera.fov=p,this.camera.updateProjectionMatrix());let m=null;for(let v of e.balls)(!m||v.y<m.y)&&(m=v);let x=m?Pt(m.x):0,g=m?Lt(m.y):r+5,f=m?g*.9+r*.1:r,E=u?16.5:15.8,_=u?7.2:8.4,M=this.camInit?Math.min(1,t*(u?5.5:4.6)):1;this.camInit=!0;let T=x*(u?.36:.28);this.camSX+=(T-this.camSX)*M;let b=Math.min(f+E,Lt(3200)+16.5);this.camera.position.set(this.camSX+e.shakeX*.14,_,b+e.shakeY*.14);let y=f-(u?9.5:7.5);this.camera.lookAt(this.camSX*.65+e.shakeX*.06,u?.6:.5,y)}{let u=new V;this.camera.getWorldDirection(u),this.camDebug.preset=a,this.camDebug.x=this.camera.position.x,this.camDebug.y=this.camera.position.y,this.camDebug.z=this.camera.position.z,this.camDebug.fov=this.camera.fov,this.camDebug.pitchDeg=Math.asin(Math.max(-1,Math.min(1,u.y)))*180/Math.PI}this.heroSpot.position.set(0,14,r-2),this.heroSpot.intensity=20+e.realmFlash*30,this.keyLight&&this.keyLight.position.set(8,34,r+14),this.rimLightL.position.set(-12.5,7.5,r-4),this.rimLightR.position.set(12.5,7.5,r+4);for(let u=0;u<this.realmGateMats.length;u++){let p=u===e.activeRealm-1;this.realmGateMats[u].emissiveIntensity=p?2.6+Math.sin(e.time*8)*.6:1}for(let u=0;u<e.flippers.length&&u<this.flipperGroups.length;u++)this.flipperGroups[u].rotation.y=-e.flippers[u].angle;for(let u=0;u<this.bumperMeshes.length;u++){let p=this.bumperMeshes[u],m=e.bumperFlash[u]||0,x=1+m*.16;p.group.scale.set(x,1+m*.12,x),p.ringMat.emissiveIntensity=1.25+m*3.8,p.capMat.emissiveIntensity=.8+m*3.2}for(let u=0;u<this.targetMeshes.length;u++){let p=this.targetMeshes[u],m=e.targetDown[u],x=e.targetFlash[u]||0,g=m?-.32:p.baseY;p.group.position.y+=(g-p.group.position.y)*Math.min(1,t*16),p.mat.emissiveIntensity=(p.kind==="pegasus"||p.kind==="crown"?1.7+Math.sin(e.time*7)*.55:1)+x*3.5}for(let u=0;u<this.slingMats.length;u++)this.slingMats[u].emissiveIntensity=1+(e.slingFlash[u]||0)*4;for(let u of this.boostMeshes)u.mat.emissiveIntensity=1.2+Math.sin(e.time*10)*.55;for(let u=0;u<this.rampMats.length;u++){let p=e.rampFlash[u]||0;this.rampMats[u].emissiveIntensity=1.35+Math.sin(e.time*5.5+u)*.35+p*3.5}for(let u of this.zeusGateMats)u.emissiveIntensity=1.7+Math.sin(e.time*8)*.6;for(let u=0;u<this.godStatueGroups.length;u++){let p=this.godStatueGroups[u],m=e.godFlash[u]||0,x=e.activeRealm===p.level,g=e.godAttack,f=!!g&&g.level===p.level&&g.phase!=="idle",E=f&&g.phase==="charge",_=.5+.5*Math.sin(e.time*22);if(p.group.position.y=p.baseY+Math.sin(e.time*2.4+u)*.14+m*.25+(f?.55+(E?_*.35:.2):0),p.fig){let M=f?.32:0;p.fig.rotation.x+=(M-p.fig.rotation.x)*Math.min(1,t*8),p.fig.scale.setScalar(f?1.12+(E?_*.08:0):1)}p.glowMat.emissiveIntensity=(x?2.1:1.1)+m*3.2+(f?4.5+_*4:0),p.glowMat.emissive.setHex(E?16765514:rt[p.level-1].primary)}for(let u=0;u<this.checkpointMeshes.length;u++){let p=this.checkpointMeshes[u],m=e.checkpointArmed[u],x=e.checkpointFlash[u]||0;p.bar.visible=m||x>.02,p.mat.opacity=m?.58+Math.sin(e.time*5+u)*.16:x*.9,p.mat.emissiveIntensity=(m?1.5:.4)+x*4}this.plungerRod.position.z=Lt(3151.4+e.plungerPull*34),this.zeusCrownGroup.rotation.y=e.time*1.4,this.zeusCrownGroup.position.y=1.35+Math.sin(e.time*3.2)*.18;let o=e.lightningFlash;this.summitLight.intensity=30+o*90,this.summitLight.color.setHex(16769696).lerp(this.lightningBlue,Math.min(1,o));for(let u=0;u<this.lightningBolts.length;u++){let p=this.lightningBolts[u].material;p.opacity=o>.05?Math.min(1,o*(.7+.3*Math.sin(e.time*50+u*2))):0}let c=e.pegasus;this.pegasusGroup.position.set(Pt(c.x),c.z,Lt(c.y)),this.pegasusGroup.rotation.y=c.heading,this.pegasusGroup.rotation.z=Math.sin(c.wingPhase*.5)*(c.active?.14:.08),this.pegasusGroup.rotation.x=c.active?.16:.04;let l=Math.sin(c.wingPhase)*(c.active?.72:.46),h=Math.sin(c.wingPhase-.75)*(c.active?.58:.36);this.pegasusWingLInner.rotation.z=-l,this.pegasusWingLOuter.rotation.z=-h,this.pegasusWingRInner.rotation.z=l,this.pegasusWingROuter.rotation.z=h,this.pegasusTail.rotation.x=Math.sin(c.wingPhase*1.2)*.22,this.pegasusAuraLight.intensity=c.active?44:18+c.charge*6,c.active&&Math.random()<.75&&this.spawnBurst(c.x+(Math.random()-.5)*26,c.y+18,16771189,1,1.4);let d=null;for(let u=0;u<this.ballPool.length;u++){let p=this.ballPool[u],m=this.ballShadowPool[u];if(u<e.balls.length){let x=e.balls[u],g=x.z!==void 0&&x.z>.5?x.z:x.pegasusCarry?1.85:x.odysseyCarry?.92:9.5*pn;p.visible=!0;let f=!!e.quest&&e.quest.active;p.material=f?this.v14.heroMaterial():x.gold||x.pegasusCarry?this.goldBallMat:this.chromeBallMat,p.position.set(Pt(x.x),g,Lt(x.y)),u===0&&!x.shooter&&(p.visible=!1),u===0&&(d={x:x.x,y:x.y,vx:x.vx,vy:x.vy,liftY:g,visible:!0}),m.visible=!0,m.position.set(Pt(x.x)+g*.18,.03,Lt(x.y)+g*.22)}else p.visible=!1,m.visible=!1}this.attackBeam.visible=!1,this.attackArrow.visible=!1,this.attackBolt.visible=!1,this.attackTeleBeam.visible=!1,this.attackOrb.visible=!1,this.attackLight.intensity=0,this.updateElementalFX(e),this.updateSisyphus(e,t),this.updatePrometheus(e,t),this.updateLabyrinthSink(e),this.v10.update(e,t,e.phalanxFlash||0),this.v14.update(e.quest,e.time,t,d),this.v17.update(e.time,t,e.attractorLabyrinthReady!==!1);{let u=e.balls.find(p=>!p.shooter)??null;u&&d?this.achilles.update({x:u.x,y:u.y,vx:u.vx,vy:u.vy,liftY:d.liftY,visible:!0,dashing:!!e.achilles?.dashing,slashSeq:e.achilles?.slashSeq??0,swingSeq:e.achilles?.swingSeq??0,onRamp:!1},e.time,t):this.achilles.hide()}this.v12.update(e,t);for(let u of this.sparks){if(u.life<=0)continue;if(u.life-=t,u.life<=0){u.mesh.visible=!1;continue}u.vy-=12*t,u.mesh.position.x+=u.vx*t,u.mesh.position.y=Math.max(.1,u.mesh.position.y+u.vy*t),u.mesh.position.z+=u.vz*t,u.mesh.rotation.x+=8*t,u.mesh.rotation.y+=6*t;let p=u.life/u.maxLife;u.mesh.material.opacity=p,u.mesh.scale.setScalar(.5+p*.9)}this.renderer.render(this.scene,this.camera)}dispose(){this.disposed=!0,this.envRT?.dispose(),this.renderer.dispose()}};var op="wrath_quest_save_v13",lp="wrath_quest_mode_v13",cM=3.2,hM=1,cp=100,uu=3,uM=2,yc=[{id:"might",name:"Olympian Might",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+base hit damage (${25+i*6} dmg)`},{id:"dash",name:"Blade Mastery",icon:"\u2694",max:5,costs:[25,50,90,150,240],desc:i=>`+sword damage & faster slash cooldown (${vc(i,0).toFixed(2)}s)`},{id:"hearts",name:"Aegis Hearts",icon:"\u2665",max:3,costs:[40,90,170],desc:i=>`+${i} starting heart${i===1?"":"s"} / drain shield`},{id:"midas",name:"Midas Touch",icon:"\u25C9",max:5,costs:[30,60,110,180,280],desc:i=>`+Drachma multiplier (x${(1+i*.25).toFixed(2)})`}];function dM(){return{drachmas:0,upgrades:{might:0,dash:0,hearts:0,midas:0},bestFloor:1,wins:0}}function Is(){let i=dM();try{let e=window.localStorage.getItem(op);if(!e)return i;let t=JSON.parse(e);if(t&&typeof t=="object"){Number.isFinite(t.drachmas)&&(i.drachmas=Math.max(0,Math.floor(t.drachmas))),Number.isFinite(t.bestFloor)&&(i.bestFloor=Math.max(1,Math.min(10,Math.floor(t.bestFloor)))),Number.isFinite(t.wins)&&(i.wins=Math.max(0,Math.floor(t.wins)));let n=t.upgrades||{};for(let s of yc){let r=n[s.id];Number.isFinite(r)&&(i.upgrades[s.id]=Math.max(0,Math.min(s.max,Math.floor(r))))}}}catch{}return i}function Ua(i){try{window.localStorage.setItem(op,JSON.stringify(i))}catch{}}function du(){try{return window.localStorage.getItem(lp)==="classic"?"classic":"quest"}catch{return"quest"}}function hp(i){try{window.localStorage.setItem(lp,i)}catch{}}function fu(i,e){let t=yc.find(n=>n.id===i);return e>=t.max?null:t.costs[e]}var Ec=[{id:"zeus",god:"ZEUS",name:"Chain Lightning",icon:"\u26A1",color:"#7fd8ff",short:"ZEUS",desc:"Hits arc to 2 nearby enemies for bonus damage"},{id:"poseidon",god:"POSEIDON",name:"Tidal Wave",icon:"\u{1F30A}",color:"#3fb8ff",short:"POSEIDON",desc:"Flipper hits release a shockwave damaging nearby foes"},{id:"ares",god:"ARES",name:"Fury",icon:"\u{1F525}",color:"#ff6a2a",short:"ARES",desc:"+40% ball damage and a fiery trail"},{id:"athena",god:"ATHENA",name:"Aegis",icon:"\u{1F6E1}",color:"#ffd166",short:"ATHENA",desc:"Bottom-drain Shield \u2014 saves the ball once per floor"},{id:"hermes",god:"HERMES",name:"Wings",icon:"\u{1FABD}",color:"#ffe27a",short:"HERMES",desc:"-30% Dash cooldown & stronger Dash strike"},{id:"apollo",god:"APOLLO",name:"Sunburst",icon:"\u2600",color:"#ffb733",short:"APOLLO",desc:"+50% Drachma drops & restores +1 Heart"}],Hs=[{floor:1,realm:"HADES",title:"UNDERWORLD",foes:["Shade","Shade","Shade"],boss:"Cerberus",bossIcon:"\u{1F415}",foeIcon:"\u{1F47B}"},{floor:2,realm:"POSEIDON",title:"ABYSSAL SEA",foes:["Sea Serpent","Sea Serpent","Sea Serpent"],boss:"Sea Serpent King",bossIcon:"\u{1F40D}",foeIcon:"\u{1F40D}"},{floor:3,realm:"ARES",title:"WAR FORGE",foes:["Warhound","Warhound","Warhound"],boss:"Cyclops",bossIcon:"\u{1F441}",foeIcon:"\u{1F43A}"},{floor:4,realm:"HERMES",title:"WIND LANES",foes:["Harpy","Harpy","Harpy"],boss:"Minotaur",bossIcon:"\u{1F402}",foeIcon:"\u{1F985}"},{floor:5,realm:"APOLLO",title:"SUN CHARIOT",foes:["Hydra Spawn","Hydra Spawn","Hydra Spawn"],boss:"Lernaean Hydra",bossIcon:"\u{1F409}",foeIcon:"\u{1F432}"},{floor:6,realm:"ARTEMIS",title:"MOON HUNT",foes:["Gorgon Sister","Gorgon Sister","Gorgon Sister"],boss:"Medusa",bossIcon:"\u{1F40D}",foeIcon:"\u{1F5FF}"},{floor:7,realm:"HEPHAESTUS",title:"VOLCANO ANVIL",foes:["Warhound","Warhound","Bronze Bull"],boss:"Bronze Talos",bossIcon:"\u{1F916}",foeIcon:"\u{1F43A}"},{floor:8,realm:"ATHENA",title:"OWL SANCTUARY",foes:["Titan Spawn","Titan Spawn","Titan Spawn"],boss:"Titan",bossIcon:"\u{1F5FF}",foeIcon:"\u{1F5FF}"},{floor:9,realm:"HERA",title:"STORM THRONE",foes:["Olympian Guardian","Olympian Guardian","Olympian Guardian"],boss:"Guardian Captain",bossIcon:"\u{1F6E1}",foeIcon:"\u{1F6E1}"},{floor:10,realm:"ZEUS",title:"OLYMPUS SUMMIT",foes:["Storm Guardian","Storm Guardian","Storm Guardian"],boss:"Zeus's Avatar",bossIcon:"\u26A1",foeIcon:"\u26A1"}];function Ga(){return{active:!1,floor:1,phase:"combat",phaseT:0,enemies:[],nextEnemyId:1,gateOpen:!1,gateShatter:0,dashCd:0,dashFlash:0,dashBallId:null,dashTargetId:-1,dashToGate:!1,dashTx:0,dashTy:0,dashT:0,blessings:{zeus:0,poseidon:0,ares:0,athena:0,hermes:0,apollo:0},picker:[],hearts:0,maxHearts:0,shieldReady:!1,runDrachmas:0,floats:[],fx:[],kills:0,trailT:0,flipperLatch:[],flipperWaveCd:0,callout:"",calloutSub:"",calloutT:0,paused:!1,wave:1,wavesTotal:uu,waveDelay:0,cursedCd:0,slashSeq:0,stagesCleared:0}}function fM(i){return rt[Math.max(0,Math.min(9,i-1))].yTop}function up(i){return rt[Math.max(0,Math.min(9,i-1))].yBot}var dp=2560;function Hr(i){return dp}function pM(i,e){if(i>=10)return 36;let t=1/0;for(let n of e)t=Math.min(t,n.y);return Number.isFinite(t)||(t=fM(i)),Math.max(44,t-95)}function mM(i){let e=[];return Gn.forEach((t,n)=>{t.realm===i&&e.push({x:t.x,y:t.y,bumper:n,target:-1,r:t.r})}),kn.forEach((t,n)=>{t.realm===i&&t.kind!=="crown"&&e.push({x:t.x,y:t.y,bumper:-1,target:n,r:16})}),e}var gM={1:[{x:197,y:2700.8},{x:72,y:2900},{x:322,y:2900}],4:[{x:197,y:1996.8},{x:88,y:2105.6},{x:306,y:2105.6},{x:197,y:2163.2}],7:[{x:197,y:1075.2},{x:80,y:1152},{x:314,y:1152}],9:[{x:197,y:422.4},{x:80,y:537.6},{x:314,y:537.6}],10:[{x:197,y:84.5},{x:197,y:256},{x:150,y:140.8},{x:244,y:140.8}]};function fp(i,e){return i===1?e<=1?56:67:Math.round((70+i*22)*(1+.3*(e-1)))}function xM(i){return i===1?175:Math.round(240+i*70)}function pu(i,e){i.floor=e,i.wave=1,i.wavesTotal=uu,i.waveDelay=0,mu(i,e,1)}function mu(i,e,t){let n=Hs[e-1];i.floor=e,i.wave=t,i.phase="combat",i.phaseT=0,i.gateOpen=!1,i.gateShatter=0,i.enemies=[];let s=mM(e),r=(gM[e]||[]).map(p=>({x:p.x,y:p.y,bumper:-1,target:-1,r:16})),a=[...s];for(let p of r)a.length<4&&a.push(p);let o=0,c=1/0;a.forEach((p,m)=>{let x=Math.abs(p.x-197)+(e===10?p.y:0);x<c&&(c=x,o=m)});let l=a[o],h=a.filter((p,m)=>m!==o),d=(p,m,x,g,f)=>({id:i.nextEnemyId++,name:m,icon:x,x:p.x,y:p.y,hp:g,maxHp:g,boss:f,alive:!0,r:f?p.r+8:p.r+3,hitCd:0,flash:0,deathT:0,bumper:p.bumper,target:p.target,bob:Math.random()*Math.PI*2,armored:!1,armor:0,maxArmor:0,patrol:!1,homeX:p.x,homeY:p.y,regen:0,sinceHit:99,pulseCd:4+Math.random()*2,summoned:!1,wave:t}),u=fp(e,t);if(t>=uu){if(l){let m=d(l,n.boss,n.bossIcon,xM(e),!0);m.regen=e===1?1.2:3+e*.9,e>=6&&(m.armored=!0,m.maxArmor=m.armor=Math.round(40+e*10)),i.enemies.push(m)}let p=e>=4?2:1;for(let m=0;m<Math.min(p,h.length);m++){let x=d(h[m],n.foes[m%n.foes.length],n.foeIcon,Math.round(u*.8),!1);x.bumper<0&&x.target<0&&(x.patrol=!0),i.enemies.push(x)}}else{let m=Math.min(e===1?t===1?2:3:t===1?3:4,Math.max(2,h.length+(l?1:0))),x=t===1?h.concat(l?[l]:[]):(l?[l]:[]).concat(h);for(let g=0;g<m;g++){let f=x[g%x.length],E=d(f,n.foes[g%n.foes.length],n.foeIcon,u,!1);t===2&&e!==1&&(g%2===0||e>=5)&&(E.armored=!0,E.maxArmor=E.armor=Math.round(30+e*8)),E.bumper<0&&E.target<0&&(t===2||e>=3)&&(E.patrol=!0),i.enemies.push(E)}}t===1&&(i.shieldReady=i.blessings.athena>0),dp=pM(e,i.enemies)}function pp(i,e){if(i.enemies.length>=6)return null;let t=Hs[i.floor-1],n=Math.random()<.5?-1:1,s=Math.max(62,Math.min(332,e.x+n*70)),r=Math.min(3140,e.y+70),a=Math.round(fp(i.floor,2)*.7),o={id:i.nextEnemyId++,name:t.foes[0],icon:t.foeIcon,x:s,y:r,hp:a,maxHp:a,boss:!1,alive:!0,r:19,hitCd:0,flash:0,deathT:0,bumper:-1,target:-1,bob:0,armored:!1,armor:0,maxArmor:0,patrol:!0,homeX:s,homeY:r,regen:0,sinceHit:99,pulseCd:99,summoned:!1,wave:i.wave};return i.enemies.push(o),o}function mp(i,e){let t=Ga();Object.assign(i,t),i.active=!0,i.maxHearts=uM+e.upgrades.hearts,i.hearts=i.maxHearts,pu(i,1),Bi(i,"FLOOR 1 \xB7 HADES","DEFEAT THE SHADES & CERBERUS!",2.2)}function Bi(i,e,t,n=1.8){i.callout=e,i.calloutSub=t,i.calloutT=n}function Mc(i){return 25+i.upgrades.might*6}function vc(i,e){let t=hM*Math.pow(.92,i);return e>0&&(t*=Math.pow(.8,e)),Math.max(.5,t)}function gp(i,e){let t=cM*Math.pow(.94,e.upgrades.dash);return i.blessings.hermes>0&&(t*=Math.pow(.7,i.blessings.hermes)),Math.max(.6,t)}function yM(i,e){return(1+e.upgrades.midas*.25)*(1+.5*i.blessings.apollo)}function bc(i){return 1+.4*i.blessings.ares}function Ni(i,e,t,n,s,r=15){i.floats.length>28&&i.floats.shift(),i.floats.push({x:e,y:t,text:n,color:s,life:.95,maxLife:.95,size:r,vy:-46})}function Lr(i,e){i.fx.length>40&&i.fx.shift(),i.fx.push(e)}function _c(i,e,t,n,s){let r=Math.max(1,Math.round(t*yM(i,e)));return e.drachmas+=r,i.runDrachmas+=r,Ni(i,n,s+16,`+${r} \u25C9`,"#ffd75e",13),Lr(i,{kind:"coin",x:n,y:s,x2:n,y2:s,life:.6,maxLife:.6,color:"#ffd75e",r:18}),Ua(e),r}function ka(i,e,t,n,s={}){if(!t.alive)return{killed:!1,dmg:0,crit:!1};let r=s.crit??Math.random()<.14,a=Math.max(1,Math.round(n*(r?1.8:1)));t.sinceHit=0,t.armored&&t.armor>0&&(s.dash||s.slash?(t.armor=0,Ni(i,t.x,t.y-t.r-30,"SHIELD BROKEN!","#8fe8ff",13)):(t.armor=Math.max(0,t.armor-a),a=Math.max(1,Math.round(a*.35)),Ni(i,t.x+18,t.y-t.r-28,t.armor>0?"BLOCKED":"SHIELD BROKEN!","#8fe8ff",11)),t.armor<=0&&(t.armored=!1)),t.hp=Math.max(0,t.hp-a),t.flash=1,Ni(i,t.x+(Math.random()-.5)*14,t.y-t.r-14,r?`CRIT! -${a}`:`-${a}`,r?"#ffef7a":"#ffffff",r?18:15);let o=!1;if(t.hp<=0&&(o=!0,t.alive=!1,t.deathT=.7,i.kills+=1,_c(i,e,t.boss?14+i.floor*3:4+i.floor,t.x,t.y)),i.blessings.zeus>0&&!s.chain){let c=i.enemies.filter(l=>l.alive&&l.id!==t.id).sort((l,h)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(h.x-t.x,h.y-t.y)).slice(0,2);for(let l of c)Lr(i,{kind:"bolt",x:t.x,y:t.y,x2:l.x,y2:l.y,life:.28,maxLife:.28,color:"#9fe4ff",r:0}),ka(i,e,l,n*.5*i.blessings.zeus,{chain:!0,crit:!1})}return{killed:o,dmg:a,crit:r}}function Tc(i){return i.enemies.filter(e=>e.alive)}function xp(i){let e=0,t=0,n=0;for(let s of i.enemies)e+=s.hp,t+=s.maxHp,s.alive&&n++;return{hp:e,max:t,alive:n,total:i.enemies.length}}function yp(i){let e=Ec.map(t=>t.id);for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e.sort((t,n)=>i.blessings[t]-i.blessings[n]),e.slice(0,3)}function Ep(i,e){i.blessings[e]+=1,e==="athena"&&(i.shieldReady=!0),e==="apollo"&&(i.hearts=Math.min(i.maxHearts,i.hearts+1))}function Mp(i,e){for(let t of i.floats)t.life-=e,t.y+=t.vy*e;i.floats=i.floats.filter(t=>t.life>0);for(let t of i.fx)t.life-=e;i.fx=i.fx.filter(t=>t.life>0);for(let t of i.enemies){if(t.flash>0&&(t.flash=Math.max(0,t.flash-e*4)),!t.alive&&t.deathT>0&&(t.deathT=Math.max(0,t.deathT-e)),t.hitCd>0&&(t.hitCd=Math.max(0,t.hitCd-e)),t.sinceHit+=e,t.bob+=e*3,t.alive&&t.patrol){let n=t.bob*.45;t.x=Math.max(52,Math.min(342,t.homeX+Math.sin(n)*46)),t.y=t.homeY+Math.sin(n*2)*22}t.alive&&t.regen>0&&t.sinceHit>2.5&&t.hp<t.maxHp&&(t.hp=Math.min(t.maxHp,t.hp+t.regen*e))}i.dashCd>0&&(i.dashCd=Math.max(0,i.dashCd-e)),i.dashFlash>0&&(i.dashFlash=Math.max(0,i.dashFlash-e*2.5)),i.gateShatter>0&&(i.gateShatter=Math.max(0,i.gateShatter-e*.7)),i.calloutT>0&&(i.calloutT=Math.max(0,i.calloutT-e)),i.flipperWaveCd>0&&(i.flipperWaveCd=Math.max(0,i.flipperWaveCd-e))}function Ki(i,e,t,n,s,r){i.beginPath(),i.roundRect(e,t,n,s,r)}function vp(i,e,t,n,s,r,a){let o=Hs[e.floor-1],c=rt[e.floor-1];{let l=Hr(e.floor),h=t(26,l),d=t(368,l);if(h.visible&&d.visible){let u=Math.min(h.x,d.x)*n,p=Math.max(h.x,d.x)*n,m=(h.y+d.y)*.5*n,x=13*n;if(i.save(),e.gateOpen){let g=e.gateShatter;if(g>0){i.globalAlpha=Math.min(1,g*1.4),i.fillStyle="#ffd24a";let f=(1-g)*40*n;i.fillRect(u-f,m-x*.4,(p-u)*.28,x*.8),i.fillRect(p-(p-u)*.28+f,m-x*.4,(p-u)*.28,x*.8)}i.globalAlpha=.9,i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#b6ff9a",i.shadowColor="#3cff7a",i.shadowBlur=8*n,i.fillText("\u25B2 GATE OPEN \u2014 CLIMB! \u25B2",(u+p)*.5,m-10*n)}else{let g=.7+.3*Math.sin(a*5);i.shadowColor="#ffd24a",i.shadowBlur=16*n*g;let f=i.createLinearGradient(0,m-x,0,m+x);f.addColorStop(0,"#fff1b0"),f.addColorStop(.5,"#f2b930"),f.addColorStop(1,"#9c6a10"),i.shadowBlur=0;let E=xp(e),_=e.floor>=10?`FINAL GATE \xB7 ${o.boss.toUpperCase()} `:"GOLDEN GATE \xB7 ",M=`${E.alive} FOE${E.alive===1?"":"S"} LEFT \xB7 ${Math.ceil(E.hp)} HP`;i.font=`900 ${10*n}px "Helvetica Neue", Arial, sans-serif`;let T=i.measureText(_+M).width+16*n,b=(u+p)*.5,y=m-x*.5-11*n;i.fillStyle="rgba(12,9,4,0.82)",Ki(i,b-T*.5,y-8*n,T,16*n,8*n),i.fill(),i.strokeStyle="rgba(255,210,90,0.8)",i.lineWidth=1*n,i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText(_+M,b,y+.5*n)}i.restore()}}for(let l of e.enemies){let h=t(l.x,l.y);if(!h.visible)continue;let d=h.x*n,u=h.y*n;if(!(u<-40*n||u>r+40*n)){if(i.save(),l.alive){let p=t(l.x+l.r,l.y),m=Math.max(10*n,Math.abs(p.x-h.x)*n);i.strokeStyle=l.boss?"#ff4d6a":c.cssPrimary,i.globalAlpha=.55+.35*Math.sin(l.bob)+l.flash*.4,i.lineWidth=(l.boss?3:2)*n,i.shadowColor=l.flash>0?"#ffffff":l.boss?"#ff3050":c.cssPrimary,i.shadowBlur=(8+l.flash*14)*n,i.beginPath(),i.arc(d,u,m,0,Math.PI*2),i.stroke(),i.shadowBlur=0,l.armored&&l.armor>0&&(i.globalAlpha=.9,i.strokeStyle="#8fe8ff",i.lineWidth=3.2*n,i.setLineDash([6*n,4*n]),i.beginPath(),i.arc(d,u,m+5*n,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.max(.05,l.armor/Math.max(1,l.maxArmor))),i.stroke(),i.setLineDash([])),i.globalAlpha=1;let x=(l.boss?62:46)*n,g=(l.boss?8:6.5)*n,f=d-x*.5;f=Math.max(4*n,Math.min(s-x-26*n,f));let E=u-m-(l.boss?24:19)*n;i.font=`800 ${(l.boss?10.5:9.5)*n}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="bottom",i.lineWidth=3*n,i.strokeStyle="rgba(0,0,0,0.85)";let _=`${l.armored&&l.armor>0?"\u{1F6E1} ":""}${l.icon} ${l.name.toUpperCase()}`;i.strokeText(_,f+x*.5,E-1.5*n),i.fillStyle=l.boss?"#ffd1d8":"#ffffff",i.fillText(_,f+x*.5,E-1.5*n),i.fillStyle="rgba(5,5,10,0.85)",Ki(i,f-1.5*n,E-1.5*n,x+3*n,g+3*n,(g+3*n)*.5),i.fill();let M=Math.max(0,l.hp/l.maxHp),T=i.createLinearGradient(f,0,f+x,0);l.boss?(T.addColorStop(0,"#ff2d55"),T.addColorStop(1,"#ff8a3d")):(T.addColorStop(0,"#3ddc6a"),T.addColorStop(1,"#b6ff6a")),i.fillStyle=T,M>0&&(Ki(i,f,E,Math.max(g,x*M),g,g*.5),i.fill()),i.strokeStyle=l.boss?"#ffd27a":"rgba(255,255,255,0.75)",i.lineWidth=1*n,Ki(i,f,E,x,g,g*.5),i.stroke(),i.font=`900 ${8*n}px "Helvetica Neue", Arial, sans-serif`,i.textBaseline="middle",i.fillStyle="#ffffff",i.fillText(`${Math.ceil(l.hp)}`,f+x*.5,E+g*.5+.5*n)}else l.deathT>0&&(i.globalAlpha=l.deathT/.7,i.font=`900 ${13*n}px Georgia, serif`,i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.fillText("\u2726",d,u));i.restore()}}for(let l of e.fx){let h=l.life/l.maxLife;if(i.save(),i.globalAlpha=Math.max(0,h),l.kind==="ring"||l.kind==="coin"){let d=t(l.x,l.y),u=t(l.x+l.r,l.y),p=Math.abs(u.x-d.x)*n*(1.6-h*.6);i.strokeStyle=l.color,i.lineWidth=3*n*h+1,i.beginPath(),i.arc(d.x*n,d.y*n,p,0,Math.PI*2),i.stroke()}else if(l.kind==="bolt"){let d=t(l.x,l.y),u=t(l.x2,l.y2);i.strokeStyle=l.color,i.lineWidth=2.4*n,i.shadowColor=l.color,i.shadowBlur=8*n,i.beginPath();let p=6;for(let m=0;m<=p;m++){let x=m/p,g=m===0||m===p?0:(Math.random()-.5)*10,f=m===0||m===p?0:(Math.random()-.5)*10,E=(d.x+(u.x-d.x)*x+g)*n,_=(d.y+(u.y-d.y)*x+f)*n;m===0?i.moveTo(E,_):i.lineTo(E,_)}i.stroke()}else if(l.kind==="dash"){let d=t(l.x,l.y),u=t(l.x2,l.y2),p=i.createLinearGradient(d.x*n,d.y*n,u.x*n,u.y*n);p.addColorStop(0,"rgba(255,210,80,0)"),p.addColorStop(1,"rgba(255,240,170,0.95)"),i.strokeStyle=p,i.lineWidth=7*n*h+1,i.lineCap="round",i.beginPath(),i.moveTo(d.x*n,d.y*n),i.lineTo(u.x*n,u.y*n),i.stroke()}i.restore()}for(let l of e.floats){let h=t(l.x,l.y);if(!h.visible)continue;let d=l.life/l.maxLife;i.save(),i.globalAlpha=Math.min(1,d*1.6),i.font=`900 ${l.size*n*(1+(1-d)*.15)}px "Helvetica Neue", Arial, sans-serif`,i.textAlign="center",i.textBaseline="middle",i.lineWidth=3.5*n,i.strokeStyle="rgba(0,0,0,0.9)";let u=i.measureText(l.text).width*.5+4*n,p=Math.max(u,Math.min(s-u-22*n,h.x*n));i.strokeText(l.text,p,h.y*n),i.fillStyle=l.color,i.fillText(l.text,p,h.y*n),i.restore()}}function bp(i,e,t,n,s,r){let a=Hs[e.floor-1],o=rt[e.floor-1];i.save();let c=150*t,l=50*t,h=6*t,d=36*t;i.fillStyle="rgba(8,9,16,0.8)",Ki(i,h,d,c,l,9*t),i.fill(),i.strokeStyle="#d4aa4f",i.lineWidth=1.2*t,i.stroke(),i.textAlign="left",i.textBaseline="middle",i.font=`900 ${12*t}px Georgia, serif`,i.fillStyle="#ffe28a",i.fillText(`FLOOR ${e.floor}/10`,h+8*t,d+12*t);{let m=e.wave>=e.wavesTotal,x=m?`BOSS WAVE ${e.wave}/${e.wavesTotal}`:`WAVE ${e.wave}/${e.wavesTotal}`;i.textAlign="right",i.font=`900 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=m?"#ff7a8a":"#9fe8ff",i.fillText(x,h+c-8*t,d+12*t),i.textAlign="left"}i.font=`800 ${9.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillStyle=o.cssPrimary,i.fillText(`${a.realm} \xB7 ${a.title}`,h+8*t,d+25*t);{let m=xp(e),x=m.max>0?1-m.hp/m.max:1,g=e.phase==="combat"?Math.min(1,(e.wave-1+x)/e.wavesTotal):1,f=h+8*t,E=d+l-5*t,_=c-16*t,M=3.5*t;i.fillStyle="rgba(255,255,255,0.16)",Ki(i,f,E,_,M,M*.5),i.fill(),i.fillStyle=e.wave>=e.wavesTotal?"#ff5a72":"#5fd0ff",g>0&&(Ki(i,f,E,Math.max(M,_*g),M,M*.5),i.fill());for(let T=1;T<e.wavesTotal;T++)i.fillStyle="rgba(0,0,0,0.7)",i.fillRect(f+_*T/e.wavesTotal-.5*t,E-1*t,1*t,M+2*t)}i.font=`900 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let u=h+8*t;for(let m=0;m<e.maxHearts;m++)i.fillStyle=m<e.hearts?"#ff4d6a":"rgba(255,255,255,0.22)",i.fillText("\u2665",u,d+39*t),u+=11*t;e.blessings.athena>0&&(i.fillStyle=e.shieldReady?"#ffd166":"rgba(255,255,255,0.25)",i.fillText("\u{1F6E1}",u+2*t,d+39*t)),i.textAlign="right";let p=Ec.filter(m=>e.blessings[m.id]>0);if(p.length){let m=h,x=d+l+5*t;i.textAlign="left";for(let g of p){let f=`${g.icon}${e.blessings[g.id]>1?"x"+e.blessings[g.id]:""}`;i.font=`800 ${11*t}px "Helvetica Neue", Arial, sans-serif`;let E=i.measureText(f).width+10*t;i.fillStyle="rgba(8,9,16,0.78)",Ki(i,m,x,E,18*t,9*t),i.fill(),i.strokeStyle=g.color,i.lineWidth=1*t,i.stroke(),i.fillStyle="#ffffff",i.textBaseline="middle",i.fillText(f,m+5*t,x+9.5*t),m+=E+4*t}}if(e.calloutT>0&&e.callout&&e.phase!=="blessing"){let m=Math.min(1,e.calloutT*1.8);i.globalAlpha=m;let x=s*.33,g=Math.min(n-44*t,310*t),f=50*t;i.fillStyle="rgba(8, 9, 16, 0.84)",i.strokeStyle="#ffd24a",i.lineWidth=1.8*t,Ki(i,(n-g)*.5,x-f*.5,g,f,10*t),i.fill(),i.stroke(),i.textAlign="center",i.textBaseline="middle",i.fillStyle="#ffe28a",i.font=`900 ${15*t}px Georgia, serif`,i.fillText(e.callout,n*.5,x-9*t),i.fillStyle="#f4ebd0",i.font=`700 ${10.5*t}px "Helvetica Neue", Arial, sans-serif`,i.fillText(e.calloutSub,n*.5,x+11*t),i.globalAlpha=1}i.restore()}var Fi=Ya(za()),Nr=["###########","#S....#...#","#.##.#.#.##","#.#..#.#..#","#.#.##.##.#","#.#....#..#","#.####.#.##","#....#.#..#","#.##.#.##.#","#..#.#....#","##.#.###.##","#..#....E.#","###########"],ds=Nr[0].length,Dr=Nr.length;function wp({onExit:i}){let e=Kt(null),t=Kt({x:0,y:0,active:!1}),n=Kt({x:0,y:0,active:!1,ox:0,oy:0}),s=Kt({x:0,y:0}),r=Kt(!1),a=Kt(i);a.current=i;let[o,c]=Dn("unknown"),[l,h]=Dn(25);Oi(()=>{let g=_=>{if(_.beta==null&&_.gamma==null)return;let M=_.gamma??0,T=_.beta??0;t.current.x=Math.max(-1,Math.min(1,M/22)),t.current.y=Math.max(-1,Math.min(1,(T-45)/22)),t.current.active=!0,c(b=>b==="on"?b:"on")},f=window.DeviceOrientationEvent;return!!f&&typeof f.requestPermission=="function"?c("needs"):f&&window.addEventListener("deviceorientation",g),window.__labOrient=g,()=>window.removeEventListener("deviceorientation",g)},[]);let d=()=>{let g=window.DeviceOrientationEvent;g&&typeof g.requestPermission=="function"?g.requestPermission().then(f=>{if(f==="granted"){let E=window.__labOrient;window.addEventListener("deviceorientation",E),c("on")}else c("denied")}).catch(()=>c("denied")):c("on")};Oi(()=>{let g={ArrowLeft:[-1,0],KeyA:[-1,0],ArrowRight:[1,0],KeyD:[1,0],ArrowUp:[0,-1],KeyW:[0,-1],ArrowDown:[0,1],KeyS:[0,1]},f=new Set,E=()=>{let T=0,b=0;f.forEach(y=>{let v=g[y];v&&(T+=v[0],b+=v[1])}),s.current={x:Math.max(-1,Math.min(1,T)),y:Math.max(-1,Math.min(1,b))}},_=T=>{g[T.code]&&(f.add(T.code),E(),T.preventDefault())},M=T=>{g[T.code]&&(f.delete(T.code),E())};return window.addEventListener("keydown",_),window.addEventListener("keyup",M),()=>{window.removeEventListener("keydown",_),window.removeEventListener("keyup",M)}},[]),Oi(()=>{let g=e.current;if(!g)return;let f=g.getContext("2d");if(!f)return;let E={c:1,r:1},_={c:ds-2,r:Dr-2};for(let W=0;W<Dr;W++)for(let k=0;k<ds;k++)Nr[W][k]==="S"&&(E={c:k,r:W}),Nr[W][k]==="E"&&(_={c:k,r:W});let M={x:E.c+.5,y:E.r+.5,vx:0,vy:0},T=.27,b=[{x:3.5,y:5.5},{x:6.5,y:5.5},{x:6.5,y:3.5},{x:6.5,y:5.5}],y=0,v={x:b[0].x,y:b[0].y,stun:0},H=0,S=performance.now(),U=S,F=25,G=(W,k)=>W<0||k<0||W>=ds||k>=Dr||Nr[k][W]==="#",Z=()=>{let W=Math.floor(M.x-T),k=Math.floor(M.x+T),Y=Math.floor(M.y-T),Q=Math.floor(M.y+T);for(let de=Y;de<=Q;de++)for(let _e=W;_e<=k;_e++){if(!G(_e,de))continue;let Ne=Math.max(_e,Math.min(M.x,_e+1)),re=Math.max(de,Math.min(M.y,de+1)),ce=M.x-Ne,Ce=M.y-re,Pe=Math.hypot(ce,Ce);if(Pe<T)if(Pe>1e-6){let we=ce/Pe,ke=Ce/Pe;M.x=Ne+we*T,M.y=re+ke*T;let ut=M.vx*we+M.vy*ke;ut<0&&(M.vx-=1.4*ut*we,M.vy-=1.4*ut*ke)}else{let we=M.x-_e,ke=_e+1-M.x,ut=M.y-de,tt=de+1-M.y,pt=Math.min(we,ke,ut,tt);pt===we?(M.x=_e-T,M.vx=-Math.abs(M.vx)*.4):pt===ke?(M.x=_e+1+T,M.vx=Math.abs(M.vx)*.4):pt===ut?(M.y=de-T,M.vy=-Math.abs(M.vy)*.4):(M.y=de+1+T,M.vy=Math.abs(M.vy)*.4)}}},P=W=>{r.current||(r.current=!0,a.current(W))},O=W=>{let k=Math.min(.033,Math.max(.001,(W-S)/1e3));S=W;let Y=(W-U)/1e3,Q=Math.max(0,25-Y);Math.ceil(Q)!==F&&(F=Math.ceil(Q),h(F)),Q<=0&&P(!0);let de=0,_e=0;t.current.active&&(de+=t.current.x,_e+=t.current.y),n.current.active&&(de+=n.current.x,_e+=n.current.y),de+=s.current.x,_e+=s.current.y,de=Math.max(-1.4,Math.min(1.4,de)),_e=Math.max(-1.4,Math.min(1.4,_e));let Ne=9.5;M.vx+=de*Ne*k,M.vy+=_e*Ne*k;let re=Math.exp(-2.2*k);M.vx*=re,M.vy*=re;let ce=Math.hypot(M.vx,M.vy);ce>5.5&&(M.vx*=5.5/ce,M.vy*=5.5/ce);let Ce=3;for(let me=0;me<Ce;me++)M.x+=M.vx*k/Ce,M.y+=M.vy*k/Ce,Z();v.stun>0&&(v.stun-=k);let Pe=b[(y+1)%b.length],we=Pe.x-v.x,ke=Pe.y-v.y,ut=Math.hypot(we,ke);ut<.08?y=(y+1)%b.length:(v.x+=we/ut*1.15*k,v.y+=ke/ut*1.15*k);let tt=Math.hypot(M.x-v.x,M.y-v.y);if(tt<.62&&v.stun<=0){let me=tt>1e-4?(M.x-v.x)/tt:0,Te=tt>1e-4?(M.y-v.y)/tt:-1;M.vx=me*4.2,M.vy=Te*4.2,v.stun=.8}Math.hypot(M.x-(_.c+.5),M.y-(_.r+.5))<.42&&P(!0);let pt=Math.min(window.devicePixelRatio||1,2),Oe=g.clientWidth,q=g.clientHeight;(g.width!==Math.floor(Oe*pt)||g.height!==Math.floor(q*pt))&&(g.width=Math.floor(Oe*pt),g.height=Math.floor(q*pt)),f.setTransform(pt,0,0,pt,0,0),f.fillStyle="#050407",f.fillRect(0,0,Oe,q);let $=Math.min((Oe-24)/ds,(q-150)/Dr),le=(Oe-$*ds)/2,ue=92+Math.max(0,(q-150-$*Dr)/2),te=Y;for(let me=0;me<Dr;me++)for(let Te=0;Te<ds;Te++){let Ze=le+Te*$,at=ue+me*$;if(Nr[me][Te]==="#"){let xt=f.createLinearGradient(Ze,at,Ze,at+$);xt.addColorStop(0,"#4a4036"),xt.addColorStop(1,"#241d17"),f.fillStyle=xt,f.fillRect(Ze,at,$+.5,$+.5),f.strokeStyle="rgba(0,0,0,0.55)",f.lineWidth=1,f.strokeRect(Ze+.5,at+.5,$-1,$-1),f.fillStyle="rgba(255,220,160,0.06)",f.fillRect(Ze+2,at+2,$-4,$*.18)}else f.fillStyle=(me+Te)%2===0?"#1a1512":"#171310",f.fillRect(Ze,at,$+.5,$+.5)}for(let[me,Te]of[[0,2],[ds-1,4],[0,8],[ds-1,10],[5,0]]){let Ze=le+(me+.5)*$,at=ue+(Te+.5)*$,xt=.75+.25*Math.sin(te*13+me*2+Te),I=f.createRadialGradient(Ze,at,1,Ze,at,$*2.2*xt);I.addColorStop(0,"rgba(255,170,60,0.55)"),I.addColorStop(1,"rgba(255,120,20,0)"),f.fillStyle=I,f.beginPath(),f.arc(Ze,at,$*2.2*xt,0,Math.PI*2),f.fill(),f.fillStyle=`rgba(255,${Math.floor(190+40*xt)},90,0.95)`,f.beginPath(),f.ellipse(Ze,at-2,$*.12,$*.22*xt,0,0,Math.PI*2),f.fill()}{let me=le+(_.c+.5)*$,Te=ue+(_.r+.5)*$,Ze=.8+.2*Math.sin(te*5),at=f.createRadialGradient(me,Te,1,me,Te,$*1.1);at.addColorStop(0,`rgba(255,236,150,${.95*Ze})`),at.addColorStop(.6,"rgba(255,190,60,0.55)"),at.addColorStop(1,"rgba(255,170,40,0)"),f.fillStyle=at,f.beginPath(),f.arc(me,Te,$*1.1,0,Math.PI*2),f.fill(),f.strokeStyle="#ffe27a",f.lineWidth=3,f.beginPath(),f.arc(me,Te,$*.38,0,Math.PI*2),f.stroke(),f.save(),f.translate(me,Te),f.rotate(te*1.8),f.strokeStyle="rgba(255,245,200,0.8)",f.lineWidth=2,f.beginPath(),f.arc(0,0,$*.26,0,Math.PI*1.3),f.stroke(),f.restore()}{let me=le+v.x*$,Te=ue+v.y*$,Ze=f.createRadialGradient(me,Te,1,me,Te,$*.7);Ze.addColorStop(0,"rgba(10,0,0,0.95)"),Ze.addColorStop(.7,"rgba(60,10,10,0.55)"),Ze.addColorStop(1,"rgba(80,0,0,0)"),f.fillStyle=Ze,f.beginPath(),f.arc(me,Te,$*.7,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(210,180,140,0.75)",f.lineWidth=2.5,f.beginPath(),f.arc(me-$*.2,Te-$*.18,$*.16,Math.PI*.9,Math.PI*1.9),f.stroke(),f.beginPath(),f.arc(me+$*.2,Te-$*.18,$*.16,Math.PI*1.1,Math.PI*2.1),f.stroke(),f.fillStyle=v.stun>0?"#ffaa33":"#ff2a1a",f.beginPath(),f.arc(me-$*.1,Te-$*.05,$*.045,0,Math.PI*2),f.fill(),f.beginPath(),f.arc(me+$*.1,Te-$*.05,$*.045,0,Math.PI*2),f.fill()}{let me=le+M.x*$,Te=ue+M.y*$,Ze=T*$;f.fillStyle="rgba(0,0,0,0.45)",f.beginPath(),f.ellipse(me+2,Te+3,Ze,Ze*.8,0,0,Math.PI*2),f.fill();let at=f.createRadialGradient(me-Ze*.35,Te-Ze*.4,Ze*.1,me,Te,Ze);at.addColorStop(0,"#ffffff"),at.addColorStop(.35,"#f1d59a"),at.addColorStop(.75,"#b8862f"),at.addColorStop(1,"#5a3d12"),f.fillStyle=at,f.beginPath(),f.arc(me,Te,Ze,0,Math.PI*2),f.fill()}n.current.active&&(f.strokeStyle="rgba(255,220,140,0.5)",f.lineWidth=2,f.beginPath(),f.arc(n.current.ox,n.current.oy,26,0,Math.PI*2),f.stroke()),H=requestAnimationFrame(O)};return H=requestAnimationFrame(O),()=>cancelAnimationFrame(H)},[]);let u=g=>{g.preventDefault(),g.stopPropagation();try{g.currentTarget.setPointerCapture(g.pointerId)}catch{}n.current={x:0,y:0,active:!0,ox:g.clientX,oy:g.clientY}},p=g=>{if(!n.current.active)return;g.stopPropagation();let f=(g.clientX-n.current.ox)/60,E=(g.clientY-n.current.oy)/60;n.current.x=Math.max(-1,Math.min(1,f)),n.current.y=Math.max(-1,Math.min(1,E))},m=g=>{g.stopPropagation(),n.current.active=!1,n.current.x=0,n.current.y=0},x={pointerEvents:"auto",border:"1px solid #d4a437",borderRadius:999,padding:"7px 14px",font:'700 13px "Helvetica Neue", Arial, sans-serif',color:"#ffe6a0",background:"linear-gradient(180deg,#3a2c14,#1a130a)",touchAction:"none"};return(0,Fi.jsxs)("div",{onPointerDown:u,onPointerMove:p,onPointerUp:m,onPointerCancel:m,style:{position:"fixed",inset:0,zIndex:80,touchAction:"none",background:"radial-gradient(ellipse at center, #1b120b 0%, #050407 75%)",fontFamily:'"Helvetica Neue", Arial, sans-serif',color:"#f6db8d",animation:"none"},children:[(0,Fi.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,Fi.jsxs)("div",{style:{position:"absolute",top:"calc(14px + env(safe-area-inset-top))",paddingTop:52,left:0,right:0,textAlign:"center",pointerEvents:"none"},children:[(0,Fi.jsx)("div",{style:{fontSize:22,fontWeight:900,letterSpacing:2,textShadow:"0 0 12px rgba(255,180,60,.8)"},children:"MINOTAUR'S LABYRINTH"}),(0,Fi.jsxs)("div",{style:{fontSize:12,marginTop:4,color:"#e8cfa0"},children:["Tilt your phone, drag, or use arrows to reach the Golden Exit \xB7 ",l,"s"]})]}),(0,Fi.jsxs)("div",{style:{position:"absolute",bottom:"calc(18px + env(safe-area-inset-bottom))",left:0,right:0,display:"flex",justifyContent:"center",gap:12},children:[o!=="on"&&(0,Fi.jsx)("button",{style:x,onPointerDown:g=>{g.stopPropagation(),d()},children:o==="denied"?"Tilt Denied \u2014 Drag to Steer":"Enable Tilt"}),(0,Fi.jsx)("button",{style:{...x,opacity:.8},onPointerDown:g=>{g.stopPropagation(),r.current||(r.current=!0,a.current(!0))},children:"Escape"})]})]})}var vM={sparta:{clip:"sparta",speaker:"LEONIDAS \xB7 THE HOT GATES",quote:"\u201CTHIS IS SPARTA! Shields locked \u2014 push them back!\u201D",cooldown:12},floor1_hades:{clip:"floor1_hades",speaker:"HADES \xB7 CHAPTER 1",quote:"\u201CPay the ferryman, mortal. Cerberus guards the gates of the Underworld!\u201D",cooldown:20},floor2_poseidon:{clip:"floor2_poseidon",speaker:"POSEIDON \xB7 CHAPTER 2",quote:"\u201CBy the trident! Sail for Ithaca \u2014 if the Abyssal Sea lets you survive!\u201D",cooldown:20},floor3_ares:{clip:"floor3_ares",speaker:"ARES \xB7 CHAPTER 3",quote:"\u201CBlood and bronze! Prove your might in the War Forge of Ares!\u201D",cooldown:20},floor4_hermes:{clip:"floor4_hermes",speaker:"HERMES \xB7 CHAPTER 4",quote:"\u201CToo slow, hero! Catch the wind of Olympus if you can!\u201D",cooldown:20},floor5_apollo:{clip:"floor5_apollo",speaker:"APOLLO \xB7 CHAPTER 5",quote:"\u201CFace the blinding fire of the Sun Chariot!\u201D",cooldown:20},floor6_artemis:{clip:"floor6_artemis",speaker:"HERCULES \xB7 CHAPTER 6",quote:"\u201CCut one head, two more rise \u2014 strike with the strength of Hercules!\u201D",cooldown:20},floor7_hephaestus:{clip:"floor7_hephaestus",speaker:"HEPHAESTUS \xB7 CHAPTER 7",quote:"\u201CForged in fire and thunder! Let's see if your armor holds!\u201D",cooldown:20},floor8_athena:{clip:"floor8_athena",speaker:"ATHENA \xB7 CHAPTER 8",quote:"\u201CThe walls of Troy stand before you... beware the wooden horse!\u201D",cooldown:20},floor9_hera:{clip:"floor9_hera",speaker:"HERA \xB7 CHAPTER 9",quote:"\u201CYou have battled through legends, hero \u2014 now prove you are worthy of Olympus!\u201D",cooldown:20},floor10_zeus:{clip:"floor10_zeus",speaker:"ZEUS \xB7 CHAPTER 10",quote:"\u201CI am the King of the Gods! Face the wrath of Zeus!\u201D",cooldown:20},odyssey_sail:{clip:"odyssey_sail",speaker:"ODYSSEUS \xB7 THE VOYAGE HOME",quote:"\u201CAll aboard for Ithaca! Hold fast!\u201D",cooldown:12},victory_olympus:{clip:"victory_olympus",speaker:"THE ORACLE \xB7 OLYMPUS CONQUERED",quote:"\u201CMount Olympus is yours! Your legend will echo for eternity!\u201D",cooldown:20}},wc=["floor1_hades","floor2_poseidon","floor3_ares","floor4_hermes","floor5_apollo","floor6_artemis","floor7_hephaestus","floor8_athena","floor9_hera","floor10_zeus"],gu={hit_cerberus:{clip:"hit_cerberus",speaker:"CERBERUS \xB7 HOUND OF HADES",quote:"\u201CThree heads! One doom for you, mortal!\u201D",cooldown:5},hit_shades:{clip:"hit_shades",speaker:"UNDERWORLD SHADES",quote:"\u201CCold hands... stay with us in the dark...\u201D",cooldown:5},hit_charon:{clip:"hit_charon",speaker:"CHARON \xB7 FERRYMAN OF THE STYX",quote:"\u201CPay the ferryman... or drift forever.\u201D",cooldown:6},hit_hades:{clip:"hit_hades",speaker:"HADES \xB7 LORD OF THE DEAD",quote:"\u201CThe Underworld claims all who fall.\u201D",cooldown:5},hit_poseidon:{clip:"hit_poseidon",speaker:"POSEIDON \xB7 LORD OF THE SEA",quote:"\u201CThe sea remembers every insult!\u201D",cooldown:5},hit_serpent:{clip:"hit_serpent",speaker:"SEA SERPENT",quote:"\u201CThe deep will swallow you whole!\u201D",cooldown:5},hit_cyclops:{clip:"hit_cyclops",speaker:"CYCLOPS",quote:"\u201CNobody escapes my cave, little one!\u201D",cooldown:5},hit_ares:{clip:"hit_ares",speaker:"ARES \xB7 GOD OF WAR",quote:"\u201CBleed for the god of war!\u201D",cooldown:5},hit_spartans:{clip:"hit_spartans",speaker:"THE 300 SPARTANS",quote:"\u201CHold the line! Spartans, push!\u201D",cooldown:6},hit_hermes:{clip:"hit_hermes",speaker:"HERMES \xB7 MESSENGER OF THE GODS",quote:"\u201CToo slow, little hero! Catch me!\u201D",cooldown:5},hit_harpy:{clip:"hit_harpy",speaker:"HARPY",quote:"\u201CSkreee! The winds are mine!\u201D",cooldown:5},hit_minotaur:{clip:"hit_minotaur",speaker:"MINOTAUR \xB7 THE LABYRINTH",quote:"\u201CYou will never leave my labyrinth!\u201D",cooldown:5},hit_apollo:{clip:"hit_apollo",speaker:"APOLLO \xB7 GOD OF THE SUN",quote:"\u201CBurn beneath the fire of the sun!\u201D",cooldown:5},hit_hydra:{clip:"hit_hydra",speaker:"LERNAEAN HYDRA",quote:"\u201CCut one head, and two more rise!\u201D",cooldown:5},hit_hercules:{clip:"hit_hercules",speaker:"HERCULES",quote:"\u201CFeel the strength of Hercules!\u201D",cooldown:5},hit_artemis:{clip:"hit_artemis",speaker:"ARTEMIS \xB7 GODDESS OF THE HUNT",quote:"\u201CMy silver arrow never misses.\u201D",cooldown:5},hit_medusa:{clip:"hit_medusa",speaker:"MEDUSA \xB7 THE GORGON",quote:"\u201CLook into my eyes, hero... and turn to stone!\u201D",cooldown:5},hit_hephaestus:{clip:"hit_hephaestus",speaker:"HEPHAESTUS \xB7 GOD OF THE FORGE",quote:"\u201CForged on my anvil! Feel the heat!\u201D",cooldown:5},hit_talos:{clip:"hit_talos",speaker:"TALOS \xB7 THE BRONZE GIANT",quote:"\u201CBronze does not yield!\u201D",cooldown:5},hit_trojan:{clip:"hit_trojan",speaker:"THE TROJAN HORSE \xB7 THE GREEKS",quote:"\u201CGreeks! Out of the horse! For Troy!\u201D",cooldown:6},hit_achilles:{clip:"hit_achilles",speaker:"ACHILLES \xB7 CHAMPION OF THE GREEKS",quote:"\u201CAchilles strikes! No mortal stands before me!\u201D",cooldown:5},hit_hector:{clip:"hit_hector",speaker:"HECTOR \xB7 PRINCE OF TROY",quote:"\u201CHector of Troy stands firm!\u201D",cooldown:5},hit_athena:{clip:"hit_athena",speaker:"ATHENA \xB7 GODDESS OF WISDOM",quote:"\u201CWisdom is the sharpest weapon, hero.\u201D",cooldown:5},hit_titans:{clip:"hit_titans",speaker:"THE TITANS",quote:"\u201CThe Titans rise again!\u201D",cooldown:5},hit_kronos:{clip:"hit_kronos",speaker:"KRONOS \xB7 TITAN OF TIME",quote:"\u201CTime devours every hero.\u201D",cooldown:6},hit_hera:{clip:"hit_hera",speaker:"HERA \xB7 QUEEN OF OLYMPUS",quote:"\u201CBow before the Queen of Olympus!\u201D",cooldown:5},hit_zeus:{clip:"hit_zeus",speaker:"ZEUS \xB7 KING OF THE GODS",quote:"\u201CKneel! The thunder answers to me!\u201D",cooldown:5},hit_odysseus:{clip:"hit_odysseus",speaker:"ODYSSEUS \xB7 KING OF ITHACA",quote:"\u201CNo one outwits Odysseus, hero!\u201D",cooldown:5},hit_sirens:{clip:"hit_sirens",speaker:"THE SIRENS",quote:"\u201CCome closer, sailor... stay with us forever...\u201D",cooldown:6},hit_prometheus:{clip:"hit_prometheus",speaker:"PROMETHEUS \xB7 CHAINED TITAN",quote:"\u201CThe eagle takes its due... endure, hero.\u201D",cooldown:6},achilles_dash:{clip:"achilles_dash",speaker:"ACHILLES \xB7 SWORD SLASH",quote:"\u201CFor glory!\u201D",cooldown:4},achilles_strike:{clip:"achilles_strike",speaker:"ACHILLES",quote:"\u201CFall before me! Hah!\u201D",cooldown:4.5},charon_soul:{clip:"charon_soul",speaker:"CHARON \xB7 FERRYMAN OF THE STYX",quote:"\u201CYour coin is paid... I have come for your soul, Achilles.\u201D",cooldown:0}},Rp=Object.keys(gu),Br=["sparta",...wc,"odyssey_sail","victory_olympus",...Rp],bM=3.8,_M="17";function Va(i){return new URL("./voices/"+i+".mp3?v="+_M,window.location.href).href}var Rc=class{audios=new Map;current=null;currentClip=null;unlocked=!1;lastFired=new Map;floorSpoken=new Set;listeners=new Set;bannerTimer=null;soundOn;banner={clip:null,speaker:"",quote:"",visible:!1,seq:0};log=[];installed=!1;constructor(e){this.soundOn=e}installUnlock(){if(this.installed||typeof window>"u")return;this.installed=!0;let e=()=>this.unlock(),t={capture:!0,passive:!0};window.addEventListener("pointerdown",e,t),window.addEventListener("touchstart",e,t),window.addEventListener("touchend",e,t),window.addEventListener("mousedown",e,t),window.addEventListener("keydown",e,t)}getAudio(e){let t=this.audios.get(e);return t||(t=document.createElement("audio"),t.preload="auto",t.src=Va(e),t.playsInline=!0,t.setAttribute("playsinline",""),this.audios.set(e,t)),t}preloadAll(){for(let e of Br)try{this.getAudio(e).load()}catch{}}unlock(){if(!this.unlocked){this.unlocked=!0;for(let e of Br){let t=this.getAudio(e);try{t.muted=!0;let n=t.play(),s=()=>{if(!(this.current===t&&!t.paused&&!t.muted)){if(this.current===t&&t.muted){t.muted=!1;return}try{t.pause(),t.currentTime=0}catch{}t.muted=!1}};n&&typeof n.then=="function"?n.then(s).catch(()=>{this.current!==t&&(t.muted=!1)}):s()}catch{t.muted=!1}}}}subscribe(e){return this.listeners.add(e),()=>{this.listeners.delete(e)}}emit(){for(let e of this.listeners)e(this.banner)}stopVoice(){if(this.current)try{this.current.pause(),this.current.currentTime=0}catch{}this.current=null,this.currentClip=null}hideBanner(){this.bannerTimer!==null&&(window.clearTimeout(this.bannerTimer),this.bannerTimer=null),this.banner.visible&&(this.banner={...this.banner,visible:!1},this.emit())}resetRun(){this.pendingFloor=null,this.floorSpoken.clear(),this.stopVoice(),this.hideBanner()}now(){return performance.now()/1e3}note(e,t,n){this.log.push({clip:e,at:+this.now().toFixed(2),played:t,reason:n}),this.log.length>60&&this.log.shift()}trigger(e,t){let n=vM[e]??gu[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(!t?.force&&r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"cooldown"),!1;if(this.lastFired.set(e,s),this.bannerTimer!==null&&window.clearTimeout(this.bannerTimer),this.banner={clip:e,speaker:n.speaker,quote:n.quote,visible:!0,seq:this.banner.seq+1},this.emit(),this.bannerTimer=window.setTimeout(()=>{this.bannerTimer=null,this.hideBanner()},bM*1e3),this.stopVoice(),!this.soundOn())return this.note(e,!1,"sound-off"),!0;let a=this.getAudio(e);try{a.muted=!1,a.volume=1;try{a.currentTime=0}catch{}this.current=a,this.currentClip=e;let o=a.play();o&&typeof o.catch=="function"?o.then(()=>this.note(e,!0,"played")).catch(c=>this.note(e,!1,"play-blocked:"+String(c?.name??c))):this.note(e,!0,"played")}catch(o){this.note(e,!1,"error:"+String(o))}return!0}pendingFloor=null;pendingTimer=null;enterFloor(e,t=!1){let n=Math.max(1,Math.min(10,Math.round(e)));return!t&&this.floorSpoken.has(n)?!1:(this.floorSpoken.add(n),this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail"||this.currentClip==="charon_soul"||this.currentClip==="hit_charon")?(this.pendingFloor=n,this.schedulePending(),this.note(wc[n-1],!1,"deferred-after-"+this.currentClip),!1):this.trigger(wc[n-1],{force:!0}))}schedulePending(){this.pendingTimer===null&&(this.pendingTimer=window.setTimeout(()=>{if(this.pendingTimer=null,this.pendingFloor===null)return;if(this.current&&!this.current.paused&&(this.currentClip==="sparta"||this.currentClip==="odyssey_sail"||this.currentClip==="charon_soul"||this.currentClip==="hit_charon")){this.schedulePending();return}let e=this.pendingFloor;this.pendingFloor=null,this.trigger(wc[e-1],{force:!0})},400))}leaveFloor(e){this.floorSpoken.delete(Math.round(e))}isSpeaking(){return!!this.current&&!this.current.paused&&!this.current.ended}hit(e,t){let n=gu[e];if(!n)return!1;let s=this.now(),r=this.lastFired.get(e);if(r!==void 0&&s-r<n.cooldown)return this.note(e,!1,"hit-cooldown"),!1;if(this.isSpeaking()){let a=!!this.currentClip&&this.currentClip!=="hit_charon"&&Rp.includes(this.currentClip);if(!(t?.priority&&a))return this.note(e,!1,"voice-busy:"+this.currentClip),!1}return!t?.priority&&s-this.lastBarkAt<.9?(this.note(e,!1,"bark-spacing"),!1):(this.lastBarkAt=s,this.hitCount++,this.lastHitClip=e,this.trigger(e,{force:!0}))}lastBarkAt=-10;hitCount=0;lastHitClip=null;debug(){return{unlocked:this.unlocked,soundOn:this.soundOn(),banner:{...this.banner},currentClip:this.currentClip,hitCount:this.hitCount,lastHitClip:this.lastHitClip,speaking:!!this.current&&!this.current.paused,loaded:Br.map(e=>{let t=this.audios.get(e);return{clip:e,src:t?.src??Va(e),readyState:t?.readyState??0}}),log:[...this.log]}}};var We=Ya(za()),Pp="wrath_cam_preset_v14",Ac=.54,xu=["ball","low","high"];function Ap(){try{let i=window.localStorage.getItem(Pp);if(i==="ball"||i==="low"||i==="high")return i}catch{}return"ball"}function TM(i){try{window.localStorage.setItem(Pp,i)}catch{}}function SM(i){let t={2:{x:197,y:2764.8},3:{x:197,y:2406.4},4:{x:197,y:2163.2},5:{x:197,y:1779.2},6:{x:197,y:1408},7:{x:197,y:1126.4},8:{x:197,y:870.4},9:{x:197,y:486.4},10:{x:197,y:256}}[i]||{x:197,y:1536};return{x:t.x,y:t.y,r:62}}var wM=[{clip:"hit_kronos",x:330,y:2810.9,r:50},{clip:"hit_hercules",x:Ba.x,y:Ba.y,r:52},{clip:"hit_titans",x:58,y:1420.8,r:50},{clip:"hit_titans",x:320,y:1126.4,r:50},{clip:"hit_trojan",x:As.x,y:As.y,r:54},{clip:"hit_achilles",x:$i.x-30,y:$i.y-20,r:40},{clip:"hit_hector",x:$i.x-10,y:$i.y+30,r:44},{clip:"hit_odysseus",x:Na.x,y:Na.y,r:52}],Cp={0:"hit_cerberus",1:"hit_cerberus",2:"hit_serpent",3:"hit_serpent",4:"hit_ares",5:"hit_cyclops",6:"hit_hermes",7:"hit_prometheus",8:"hit_apollo",9:"hit_artemis",10:"hit_artemis",11:"hit_hydra",12:"hit_hephaestus",13:"hit_talos",14:"hit_athena",15:"hit_athena",16:"hit_trojan",17:"hit_hera",18:"hit_hera",19:"hit_zeus",20:"hit_zeus"};function yu(i,e){let t=i.toLowerCase();return t.includes("cerberus")?"hit_cerberus":t.includes("shade")?"hit_shades":t.includes("sea serpent")?"hit_serpent":t.includes("hydra")?"hit_hydra":t.includes("cyclops")?"hit_cyclops":t.includes("hound")?"hit_ares":t.includes("harpy")?"hit_harpy":t.includes("minotaur")?"hit_minotaur":t.includes("medusa")||t.includes("gorgon")?"hit_medusa":t.includes("talos")||t.includes("bull")?"hit_talos":t.includes("titan")?"hit_titans":t.includes("zeus")?"hit_zeus":t.includes("guardian")?e?"hit_hera":"hit_athena":"hit_ares"}var RM=ji.map(i=>{let e=[0],t=0;for(let n=1;n<i.points3d.length;n++){let s=i.points3d[n-1],r=i.points3d[n];t+=Math.hypot(r.x-s.x,r.y-s.y),e.push(t)}return{cum:e,total:t}});function AM(i,e){let t=ji[i],n=RM[i],s=Math.max(0,Math.min(n.total,e));for(let a=1;a<n.cum.length;a++)if(s<=n.cum[a]||a===n.cum.length-1){let o=Math.max(1e-4,n.cum[a]-n.cum[a-1]),c=Math.max(0,Math.min(1,(s-n.cum[a-1])/o)),l=t.points3d[a-1],h=t.points3d[a];return{x:l.x+(h.x-l.x)*c,y:l.y+(h.y-l.y)*c,z:l.z+(h.z-l.z)*c,done:e>=n.total}}let r=t.points3d[t.points3d.length-1];return{x:r.x,y:r.y,z:r.z,done:!0}}var CM=1.1,Ip=3214,Mu=class{ctx=null;enabled=!0;unlock(){if(this.enabled)try{let e=window.AudioContext||window.webkitAudioContext;!this.ctx&&e&&(this.ctx=new e),this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}flipper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(e?165:95,t),n.frequency.exponentialRampToValueAtTime(e?52:38,t+.055),s.gain.setValueAtTime(e?.24:.11,t),s.gain.exponentialRampToValueAtTime(.001,t+.065),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.07)}bumper(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sine",n.frequency.setValueAtTime(e*1.5,t),n.frequency.exponentialRampToValueAtTime(e*.6,t+.09),s.gain.setValueAtTime(.18,t),s.gain.exponentialRampToValueAtTime(.001,t+.1),n.connect(s),s.connect(this.ctx.destination),n.start(t),n.stop(t+.11)}realmUp(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;[e,e*1.25,e*1.5].forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.065,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.13,a),c.gain.exponentialRampToValueAtTime(.001,a+.24),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.26)})}pegasusSwoop(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[523.25,659.25,783.99,1046.5,1318.5].forEach((n,s)=>{if(!this.ctx)return;let r=e+s*.055,a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="sine",a.frequency.setValueAtTime(n,r),o.gain.setValueAtTime(.14,r),o.gain.exponentialRampToValueAtTime(.001,r+.36),a.connect(o),o.connect(this.ctx.destination),a.start(r),a.stop(r+.38)})}zeusThunder(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.45),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++)n[o]=(Math.random()*2-1)*Math.exp(-o/(n.length*.32));let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(520,e);let a=this.ctx.createGain();a.gain.setValueAtTime(.32,e),a.gain.exponentialRampToValueAtTime(.001,e+.45),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),this.realmUp(523.25)}rampRide(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e==="climb"?[330,440,554.37,659.25]:[659.25,523.25,392,293.66]).forEach((s,r)=>{if(!this.ctx)return;let a=t+r*.06,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type="triangle",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.14,a),c.gain.exponentialRampToValueAtTime(.001,a+.25),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.27)})}godPower(e,t){if(!this.enabled||!this.ctx)return;if(e===10&&t){this.zeusThunder();return}let n=this.ctx.currentTime,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type=t?"sawtooth":"sine";let a=rt[Math.max(0,Math.min(9,e-1))].noteHz;s.frequency.setValueAtTime(t?a*2:a*.75,n),s.frequency.exponentialRampToValueAtTime(t?a*.55:a*1.45,n+(t?.24:.18)),r.gain.setValueAtTime(t?.16:.09,n),r.gain.exponentialRampToValueAtTime(.001,n+(t?.26:.2)),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.28)}launch(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.exponentialRampToValueAtTime(340,e+.14),n.gain.setValueAtTime(.14,e),n.gain.exponentialRampToValueAtTime(.001,e+.16),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.17)}swordWhoosh(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=Math.floor(this.ctx.sampleRate*.22),n=this.ctx.createBuffer(1,t,this.ctx.sampleRate),s=n.getChannelData(0);for(let c=0;c<t;c++){let l=c/t;s[c]=(Math.random()*2-1)*Math.sin(Math.PI*l)*(.4+.6*l)}let r=this.ctx.createBufferSource();r.buffer=n;let a=this.ctx.createBiquadFilter();a.type="bandpass",a.Q.value=1.6,a.frequency.setValueAtTime(700,e),a.frequency.exponentialRampToValueAtTime(4200,e+.12),a.frequency.exponentialRampToValueAtTime(900,e+.22);let o=this.ctx.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.34,e+.05),o.gain.exponentialRampToValueAtTime(.001,e+.22),r.connect(a),a.connect(o),o.connect(this.ctx.destination),r.start(e)}swordClang(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=[[2350,.16,.28],[3720,.11,.2],[5410,.08,.14],[7100,.05,.09]];for(let[n,s,r]of t){let a=this.ctx.createOscillator(),o=this.ctx.createGain();a.type="square",a.frequency.setValueAtTime(n,e),a.frequency.exponentialRampToValueAtTime(n*.97,e+s),o.gain.setValueAtTime(r,e),o.gain.exponentialRampToValueAtTime(.001,e+s),a.connect(o),o.connect(this.ctx.destination),a.start(e),a.stop(e+s+.01)}}eagleSquawk(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;for(let t=0;t<2;t++){let n=e+t*.13,s=this.ctx.createOscillator(),r=this.ctx.createGain();s.type="sawtooth",s.frequency.setValueAtTime(1750,n),s.frequency.exponentialRampToValueAtTime(820,n+.11),r.gain.setValueAtTime(.11,n),r.gain.exponentialRampToValueAtTime(.001,n+.12),s.connect(r),r.connect(this.ctx.destination),s.start(n),s.stop(n+.13)}}labyrinthTone(e){if(!this.enabled||!this.ctx)return;let t=this.ctx.currentTime;(e?[392,523.25,659.25,783.99]:[196,185,174.6]).forEach((s,r)=>{let a=t+r*.12,o=this.ctx.createOscillator(),c=this.ctx.createGain();o.type=e?"triangle":"sine",o.frequency.setValueAtTime(s,a),c.gain.setValueAtTime(.14,a),c.gain.exponentialRampToValueAtTime(.001,a+.3),o.connect(c),c.connect(this.ctx.destination),o.start(a),o.stop(a+.32)})}phalanx(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createBuffer(1,Math.floor(this.ctx.sampleRate*.22),this.ctx.sampleRate),n=t.getChannelData(0);for(let o=0;o<n.length;o++){let c=o/this.ctx.sampleRate;n[o]=(Math.random()*2-1)*Math.exp(-c*26)*.6+Math.sin(2*Math.PI*1860*c)*Math.exp(-c*14)*.25+Math.sin(2*Math.PI*2740*c)*Math.exp(-c*18)*.18}let s=this.ctx.createBufferSource();s.buffer=t;let r=this.ctx.createBiquadFilter();r.type="bandpass",r.frequency.value=2400,r.Q.value=.8;let a=this.ctx.createGain();a.gain.setValueAtTime(.5,e),s.connect(r),r.connect(a),a.connect(this.ctx.destination),s.start(e),[98,98,130.8].forEach((o,c)=>{if(!this.ctx)return;let l=e+.05+c*.13,h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type="sawtooth",h.frequency.setValueAtTime(o,l),h.frequency.linearRampToValueAtTime(o*.94,l+.11),d.gain.setValueAtTime(1e-4,l),d.gain.exponentialRampToValueAtTime(.16,l+.02),d.gain.exponentialRampToValueAtTime(.001,l+.12);let u=this.ctx.createBiquadFilter();u.type="lowpass",u.frequency.value=700,h.connect(u),u.connect(d),d.connect(this.ctx.destination),h.start(l),h.stop(l+.13)})}odysseyVoyage(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[293.66,392,493.88,587.33,783.99].forEach((r,a)=>{if(!this.ctx)return;let o=e+a*.11,c=this.ctx.createOscillator(),l=this.ctx.createGain();c.type="triangle",c.frequency.setValueAtTime(r,o),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(.2,o+.015),l.gain.exponentialRampToValueAtTime(.001,o+.45),c.connect(l),l.connect(this.ctx.destination),c.start(o),c.stop(o+.5)});let t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="sawtooth",t.frequency.setValueAtTime(110,e),t.frequency.linearRampToValueAtTime(146.8,e+.6),n.gain.setValueAtTime(1e-4,e),n.gain.exponentialRampToValueAtTime(.09,e+.12),n.gain.exponentialRampToValueAtTime(.001,e+.8);let s=this.ctx.createBiquadFilter();s.type="lowpass",s.frequency.value=600,t.connect(s),s.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.85)}drain(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime,t=this.ctx.createOscillator(),n=this.ctx.createGain();t.type="triangle",t.frequency.setValueAtTime(220,e),t.frequency.exponentialRampToValueAtTime(68,e+.35),n.gain.setValueAtTime(.16,e),n.gain.exponentialRampToValueAtTime(.001,e+.38),t.connect(n),n.connect(this.ctx.destination),t.start(e),t.stop(e+.4)}},Hp="wrath_pinball_best_v1";function Ic(){try{let i=window.localStorage.getItem(Hp),e=i?parseInt(i,10):0;return Number.isFinite(e)&&e>0?e:0}catch{return 0}}function Cc(i){try{window.localStorage.setItem(Hp,String(Math.floor(i)))}catch{}}function Eu(){return{mode:"attract",time:0,score:0,best:Ic(),ballNum:1,maxBalls:3,mult:1,summits:0,activeRealm:1,highestRealm:1,camY:2225,balls:[],nextBallId:1,flippers:Un.map(i=>({id:i.id,side:i.side,angle:i.restAngle,prevAngle:i.restAngle,omega:0,pressed:!1})),bumperFlash:Gn.map(()=>0),targetDown:kn.map(()=>!1),targetFlash:kn.map(()=>0),slingFlash:[0,0,0,0],checkpointArmed:[!1,!1,!1,!1],checkpointFlash:[0,0,0,0],checkpointCooldown:[0,0,0,0],rampFlash:ji.map(()=>0),godFlash:rt.map(()=>0),godAttack:{level:0,phase:"idle",timer:0,dur:1,cooldown:1.35,originX:0,originY:0,targetX:197,targetY:2816,projX:197,projY:2816,hitApplied:!1},pegasus:{active:!1,x:240,y:2508.8,z:3.6,wingPhase:0,heading:.25,charge:0,cooldown:0,carryBallId:null},plungerPull:0,plungerCharging:!1,autoLaunchTimer:0,lightningFlash:0,realmFlash:0,shakeX:0,shakeY:0,shakeT:0,tiltCount:0,tilted:!1,tiltDecay:0,floats:[],bannerText:"",bannerSub:"",bannerColor:"#ffd700",bannerT:0,sisyphusPush:0,sisyphusReturn:0,prometheusFlash:0,prometheusPeck:0,labyrinthActive:!1,labyrinthCooldown:0,phalanxCooldown:0,phalanxFlash:0,odyssey:{x:yi.x,y:yi.y,heading:0,phase:0,t:0,dur:lu,fromX:yi.x,fromY:yi.y,toX:yi.x,toY:yi.y,ballId:null,destName:"",destX:0,destY:0,cooldown:0,rowRate:1,carry:!1,lastDrop:-1,roam:Qf()},v17Attractors:new Pr,achillesSlash:0,slashCd:0,slashCdMax:1,slashSwingSeq:0,slashAnimT:0,slashFreeT:0,slashCount:0,slashHits:0,charonSoul:{active:!1,t:0,x:197,y:Ip,ballId:-1,outcome:"loss",count:0,lastVoice:!1,drained:!1},labyrinthShield:0,labyrinthBallId:null,labyrinthTime:0}}function Pc(i,e,t,n,s,r){let a=s-t,o=r-n,c=a*a+o*o,l=0;return c>1e-6&&(l=Math.max(0,Math.min(1,((i-t)*a+(e-n)*o)/c))),{cx:t+l*a,cy:n+l*o,t:l}}function PM({hud:i,onStart:e,onSound:t,questMode:n,onMode:s,onUpgrades:r,onPause:a,paused:o,drachmas:c,camPreset:l,onCam:h}){let d=rt[Math.max(0,Math.min(9,i.realm-1))],u="radial-gradient(circle, rgba(10,10,14,0.92) 1.5px, transparent 2px) 0 0 / 5px 5px, linear-gradient(180deg, #1b1c24 0%, #0d0e13 100%)",p={height:22,padding:"0 9px",borderRadius:999,border:"1px solid #c9a24a",background:"linear-gradient(180deg, #34373f 0%, #1d1f25 55%, #111217 100%)",color:"#f6db8d",font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"};return(0,We.jsxs)("div",{style:{flex:"0 0 auto",background:"linear-gradient(180deg, #17141f 0%, #0b0b12 100%)",borderBottom:"2px solid #c9a24a",boxShadow:"0 4px 16px rgba(0,0,0,0.7)",padding:"0 6px 5px",zIndex:10},children:[(0,We.jsxs)("div",{style:{display:"flex",alignItems:"stretch",gap:5,height:44,marginBottom:4},children:[(0,We.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}}),(0,We.jsxs)("div",{style:{flex:1,position:"relative",borderRadius:6,overflow:"hidden",border:"1.5px solid #d4aa4f",background:"#0d0b18",boxShadow:`0 0 12px ${d.cssPrimary}44`},children:[(0,We.jsx)("img",{src:"./backglass.jpg?v=9",alt:"",draggable:!1,style:{width:"100%",height:"100%",objectFit:"cover",objectPosition:"50% 35%",display:"block",filter:"brightness(0.85) contrast(1.08)"}}),(0,We.jsx)("div",{style:{position:"absolute",inset:0,background:"linear-gradient(180deg, rgba(6,5,14,0.18) 0%, rgba(6,5,14,0.68) 100%)",display:"flex",alignItems:"center",justifyContent:"center",padding:"0 8px"},children:(0,We.jsx)("span",{style:{fontFamily:'Georgia, "Times New Roman", serif',fontWeight:900,fontSize:17,letterSpacing:2.2,color:"#fff3c4",textShadow:`0 1px 0 #7a5210, 0 0 12px ${d.cssPrimary}, 0 2px 6px rgba(0,0,0,0.95)`,whiteSpace:"nowrap"},children:"WRATH OF THE GODS"})})]}),(0,We.jsx)("div",{style:{width:24,borderRadius:5,border:"1px solid rgba(201,162,74,0.45)",background:u,flexShrink:0}})]}),(0,We.jsxs)("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:6,height:24,marginBottom:4},children:[(0,We.jsx)("div",{style:{flex:1}}),(0,We.jsxs)("div",{style:{display:"flex",gap:3,flexShrink:0,alignItems:"center"},children:[(0,We.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":l,onClick:h,title:"Camera: BALL / LOW / HIGH",style:{...p,padding:"0 5px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif'},children:["CAM\xB7",l.toUpperCase()]}),(0,We.jsx)("div",{"data-v13":"mode-toggle",style:{display:"flex",height:22,borderRadius:999,border:"1px solid #c9a24a",overflow:"hidden",background:"#111217"},children:["quest","classic"].map(m=>(0,We.jsx)("button",{type:"button","data-v13-mode":m,onClick:()=>s(m),style:{border:"none",padding:"0 6px",font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.3,cursor:"pointer",color:n===m?"#1a1206":"#d9c28a",background:n===m?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:m==="quest"?"QUEST":"CLASSIC"},m))}),n==="quest"&&(0,We.jsxs)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:r,"data-v13":"upgrades-btn",children:["\u25C9",c]}),i.mode==="playing"&&(0,We.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:a,"data-v13":"pause-btn",children:o?"\u25B6":"\u275A\u275A"}),(0,We.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:e,children:"New"}),(0,We.jsx)("button",{type:"button",style:{...p,padding:"0 7px"},onClick:t,children:i.sound?"On":"Off"})]})]}),(0,We.jsxs)("div",{style:{borderRadius:6,border:`1.5px solid ${d.cssPrimary}`,background:"radial-gradient(circle at 50% 0%, rgba(255,190,60,0.12), rgba(8,7,10,0.96) 75%)",boxShadow:`inset 0 0 12px rgba(0,0,0,0.9), 0 0 10px ${d.cssPrimary}33`,padding:"4px 8px 5px",fontFamily:'"Courier New", ui-monospace, monospace'},children:[(0,We.jsxs)("div",{style:{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:8},children:[(0,We.jsxs)("div",{style:{fontSize:20,fontWeight:900,letterSpacing:1.2,color:"#ffbf3c",textShadow:"0 0 8px rgba(255,175,30,0.65)",fontVariantNumeric:"tabular-nums",lineHeight:1.05},children:[Math.round(i.score).toLocaleString("en-US"),(0,We.jsxs)("span",{"data-v14":"best",style:{marginLeft:8,fontSize:10,fontWeight:700,letterSpacing:.4,color:"#d9c28a",textShadow:"none",verticalAlign:"middle",whiteSpace:"nowrap"},children:["BEST ",i.best>0?Math.round(i.best).toLocaleString("en-US"):"---",i.summits>0?" \xB7 \u2605"+i.summits:""]})]}),(0,We.jsx)("div",{style:{fontSize:11,fontWeight:800,letterSpacing:.6,color:i.tilted?"#ff4d4d":d.cssPrimary,textShadow:`0 0 7px ${d.cssPrimary}aa`,whiteSpace:"nowrap"},children:i.tilted?"TILT!":`LVL ${d.level}/10 ${d.name}`})]}),(0,We.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:7,marginTop:3},children:[(0,We.jsx)("div",{style:{flex:1,height:6,borderRadius:99,background:"rgba(255,255,255,0.1)",overflow:"hidden",border:"1px solid rgba(255,215,110,0.28)"},children:(0,We.jsx)("div",{style:{width:`${Math.max(4,Math.min(100,i.altitude))}%`,height:"100%",background:`linear-gradient(90deg, ${d.cssPrimary}, ${d.cssAccent})`,boxShadow:`0 0 8px ${d.cssPrimary}`,transition:"width 120ms linear"}})}),(0,We.jsx)("span",{style:{fontSize:10,fontWeight:800,color:i.pegasusActive?"#fff5a8":i.pegasusCharge>0?"#ffd75e":"#9c8d6a",whiteSpace:"nowrap"},children:i.pegasusActive?"PEGASUS FLIGHT!":`PEG ${"\u2726".repeat(i.pegasusCharge)}${"\u2727".repeat(Math.max(0,2-i.pegasusCharge))}`}),(0,We.jsxs)("span",{style:{fontSize:10,fontWeight:800,color:"#f6d88b",whiteSpace:"nowrap"},children:["BALL ",i.ballNum,"/",i.maxBalls]}),i.mult>1&&(0,We.jsxs)("span",{style:{fontSize:10,fontWeight:900,color:"#5ef2ff",whiteSpace:"nowrap"},children:[i.mult,"X"]})]})]})]})}function IM(){let i=Kt(null),e=Kt(null),t=Kt(null),n=Kt(Eu()),s=Kt(null),r=Kt(!1),a=Kt(new Mu),o=Kt(new Map),c=Kt({L:!1,R:!1}),l=Kt(Ga()),h=Kt(Is()),d=Kt(du()),u=Kt(!1),p=Kt(!1),m=Kt(!1),[x,g]=Dn(()=>du()),f=Kt(null);f.current||(f.current=new Rc(()=>a.current.enabled));let[E,_]=Dn({clip:null,speaker:"",quote:"",visible:!1,seq:0}),M=Kt(0),T=Kt(Ap()),[b,y]=Dn(()=>Ap()),v=gn(()=>{let I=xu[(xu.indexOf(T.current)+1)%xu.length];T.current=I,TM(I),y(I)},[]),H=Kt(0),S=Kt(0);Oi(()=>(document.body.classList.toggle("wrath-quest-fs",x==="quest"),()=>document.body.classList.remove("wrath-quest-fs")),[x]);let[U,F]=Dn(!1),[G,Z]=Dn(!1),[P,O]=Dn([]),[W,k]=Dn(!1),[Y,Q]=Dn(()=>({drachmas:Is().drachmas,floor:1,phase:"combat",mode:"attract",dashFrac:1,dashReady:!0,upgrades:Is().upgrades,bestFloor:Is().bestFloor})),[de,_e]=Dn(!1),[Ne,re]=Dn({score:0,best:Ic(),ballNum:1,maxBalls:3,realm:1,altitude:5,pegasusCharge:0,pegasusActive:!1,summits:0,mult:1,mode:"attract",tilted:!1,sound:!0}),ce=gn(()=>{let I=n.current,fe=c.current.L,Re=c.current.R;o.current.forEach(Rt=>{Rt==="L"&&(fe=!0),Rt==="R"&&(Re=!0)}),I.tilted&&(fe=!1,Re=!1);let ve=!1,xe=!1;for(let Rt of I.flippers){let ot=Rt.side==="L"?fe:Re;ot&&!Rt.pressed&&(ve=!0),!ot&&Rt.pressed&&(xe=!0),Rt.pressed=ot}ve?a.current.flipper(!0):xe&&a.current.flipper(!1)},[]),Ce=gn(()=>{o.current.clear(),c.current.L=!1,c.current.R=!1;let I=n.current;for(let fe of I.flippers)fe.pressed=!1},[]),Pe=gn((I,fe,Re,ve=1.8)=>{let xe=n.current;xe.bannerText=I,xe.bannerSub=fe,xe.bannerColor=Re,xe.bannerT=ve},[]),we=gn((I=!0)=>{let fe=n.current,Re={id:fe.nextBallId++,x:776*.5,y:3118.1,z:0,vx:0,vy:0,gold:!1,shooter:!0,dead:!1,pegasusCarry:!1,pegasusTargetY:0,stuckT:0,stuckX:0,stuckY:0,boxT:0,boxMinX:0,boxMaxX:0,boxMinY:0,boxMaxY:0,rampId:null,rampDist:0,rampCooldown:0};fe.balls.push(Re),I&&(fe.autoLaunchTimer=.42)},[]),ke=gn((I=1)=>{let fe=n.current,Re=!1;for(let ve of fe.balls)ve.shooter&&(ve.shooter=!1,ve.vy=-(1020+I*240+Math.random()*80),ve.vx=-15,Re=!0);Re&&(fe.sisyphusPush=1,fe.sisyphusReturn=0,fe.plungerPull=0,fe.plungerCharging=!1,a.current.launch())},[]),ut=gn(()=>{a.current.unlock(),f.current?.unlock();let I=Math.max(n.current.best,Ic()),fe=Eu();fe.mode="playing",fe.best=I,fe.camY=2848,n.current=fe,globalThis.__wrathGame=fe,we(!0);let Re=l.current;d.current==="quest"?(h.current=Is(),mp(Re,h.current),globalThis.__wrathQuest=Re):Object.assign(Re,Ga()),p.current=!1,F(!1),Z(!1),d.current!=="quest"&&Pe("CLIMB MOUNT OLYMPUS!","LEVEL 1 \xB7 HADES",rt[0].cssPrimary,2),f.current?.resetRun(),M.current=1,f.current?.enterFloor(1,!0)},[we,Pe]),tt=gn(I=>{let fe=n.current;if(!fe.labyrinthActive)return;fe.labyrinthActive=!1,fe.labyrinthCooldown=12;let Re=fe.balls.find(ve=>ve.id===fe.labyrinthBallId)??fe.balls.find(ve=>!ve.dead);I&&(fe.score+=15e3*fe.mult,fe.score>fe.best&&(fe.best=fe.score,Cc(fe.best)),fe.labyrinthShield=3,Pe("LABYRINTH ESCAPED! +15,000","BLASTED UP TOWARD ZEUS'S THRONE!","#ffe27a",2.4),a.current.labyrinthTone(!0)),Re&&(Re.x=yn.x,Re.y=yn.y-6,Re.vx=(Math.random()-.5)*60,Re.vy=-980,Re.stuckT=0,Re.stuckX=Re.x,Re.stuckY=Re.y,Re.rampCooldown=Math.max(Re.rampCooldown,.6)),s.current?.spawnBurst(yn.x,yn.y,16769658,22,4.5),fe.lightningFlash=.6,_e(!1),r.current=!1},[Pe]),pt=gn(()=>{a.current.enabled=!a.current.enabled,a.current.enabled?a.current.unlock():f.current?.stopVoice(),re(I=>({...I,sound:a.current.enabled}))},[]),Oe=gn(I=>{let fe=n.current;if(!(fe.mode!=="playing"||fe.tilted)){fe.tiltCount+=1,fe.tiltDecay=3.5,fe.shakeX=I*10,fe.shakeY=-6,fe.shakeT=.16;for(let Re of fe.balls)!Re.shooter&&!Re.pegasusCarry&&(Re.vx+=I*115,Re.vy-=75);fe.tiltCount>=3?(fe.tilted=!0,Ce(),Pe("TILT!","FLIPPERS LOCKED","#ff4444",1.8)):Pe("NUDGE!",fe.tiltCount===2?"DANGER \u2014 WATCH TILT!":"OLYMPUS TREMOR","#ffcc44",.9)}},[Ce,Pe]),q=gn(()=>{a.current.unlock(),u.current=!0},[]),$=gn(I=>{if(d.current===I)return;d.current=I,hp(I),g(I);let fe=Eu();fe.best=Math.max(n.current.best,Ic()),n.current=fe,globalThis.__wrathGame=fe,Object.assign(l.current,Ga()),p.current=!1,F(!1),Z(!1),f.current?.resetRun(),M.current=0,Ce()},[Ce]),le=gn(()=>{h.current=Is(),Q(I=>({...I,drachmas:h.current.drachmas,upgrades:{...h.current.upgrades},bestFloor:h.current.bestFloor})),m.current=!0,k(!0)},[]),ue=gn(()=>{m.current=!1,k(!1)},[]),te=gn(I=>{let fe=h.current,Re=fe.upgrades[I],ve=fu(I,Re);ve===null||fe.drachmas<ve||(fe.drachmas-=ve,fe.upgrades[I]=Re+1,Ua(fe),a.current.bumper(660),Q(xe=>({...xe,drachmas:fe.drachmas,upgrades:{...fe.upgrades}})))},[]),me=gn(()=>{if(n.current.mode!=="playing")return;let fe=!p.current;p.current=fe,F(fe),fe&&Ce()},[Ce]),Te=gn(I=>{let fe=l.current;if(fe.phase!=="blessing")return;Ep(fe,I);let Re=Math.min(10,fe.floor+1);pu(fe,Re);let ve=Hs[Re-1];Bi(fe,`FLOOR ${Re} \xB7 ${ve.realm}`,`DEFEAT THE ${ve.foes[0].toUpperCase()}S & ${ve.boss.toUpperCase()}!`,2),a.current.realmUp(rt[Re-1].noteHz),M.current=Re,f.current?.enterFloor(Re,!0),Z(!1)},[]),Ze=gn(I=>{let fe=n.current,Re=fe.pegasus;Re.cooldown>0||I.pegasusCarry||(Re.cooldown=4.5,Re.charge+=1,Re.active=!0,Re.carryBallId=I.id,Re.x=I.x,Re.y=I.y,Re.z=2.6,I.pegasusCarry=!0,I.pegasusTargetY=Math.max(135,I.y-500),I.vx=0,I.vy=-440,a.current.pegasusSwoop(),s.current?.spawnBurst(I.x,I.y,16771189,18,4.5),Re.charge>=2?(Re.charge=0,fe.mult=Math.min(8,fe.mult+1),fe.score+=5e4*fe.mult,fe.score>fe.best&&(fe.best=fe.score,Cc(fe.best)),Pe("PEGASUS CELESTIAL SURGE!",`+50,000 \xB7 ${fe.mult}X MULTIPLIER \xB7 +2 REALMS`,"#fff2a6",2.4)):(fe.score+=2e4*fe.mult,fe.score>fe.best&&(fe.best=fe.score,Cc(fe.best)),Pe("PEGASUS SKY-BOOST!","SOARING UP 2 GOD REALMS!","#ffe478",2.1)))},[Pe]),at=gn(I=>{I.preventDefault(),a.current.unlock();let fe=n.current;if(fe.mode==="attract"||fe.mode==="gameover"){ut();return}let Re=i.current;if(!Re)return;try{Re.setPointerCapture(I.pointerId)}catch{}let ve=Re.getBoundingClientRect(),xe=(I.clientX-ve.left)/Math.max(1,ve.width),Rt=(I.clientY-ve.top)/Math.max(1,ve.height);if(fe.balls.some(yt=>yt.shooter)&&ke(1),Rt<.22){Oe(xe<.5?-1:1);return}let ot=xe<.5?"L":"R";o.current.set(I.pointerId,ot),ce()},[ut,ke,Oe,ce]),xt=gn(I=>{o.current.has(I.pointerId)&&(o.current.delete(I.pointerId),ce())},[ce]);return Oi(()=>{let I=f.current;I.installUnlock();let fe=I.subscribe(ve=>_(ve)),Re=window.setTimeout(()=>I.preloadAll(),1200);return globalThis.__wrathStory={clips:Br,url:ve=>Va(ve),trigger:ve=>I.trigger(ve,{force:!0}),enterFloor:ve=>I.enterFloor(ve,!0),unlock:()=>I.unlock(),stop:()=>I.stopVoice(),hide:()=>I.hideBanner(),debug:()=>I.debug(),checkLoads:async()=>Promise.all(Br.map(async ve=>{try{let xe=await fetch(Va(ve),{cache:"no-store"}),Rt=await xe.arrayBuffer();return{clip:ve,status:xe.status,bytes:Rt.byteLength,type:xe.headers.get("content-type")}}catch(xe){return{clip:ve,status:0,bytes:0,error:String(xe)}}}))},()=>{fe(),window.clearTimeout(Re)}},[]),Oi(()=>{let I=xe=>{a.current.unlock();let Rt=n.current;xe.code==="ShiftLeft"||xe.code==="ArrowLeft"||xe.code==="KeyZ"?(c.current.L=!0,ce(),xe.code==="ShiftLeft"&&Rt.mode==="playing"&&!Rt.balls.some(ot=>ot.shooter)&&q()):xe.code==="ShiftRight"||xe.code==="ArrowRight"||xe.code==="Slash"?(c.current.R=!0,ce(),xe.code==="ShiftRight"&&Rt.mode==="playing"&&!Rt.balls.some(ot=>ot.shooter)&&q()):xe.code==="Space"||xe.code==="Enter"?Rt.mode!=="playing"?ut():xe.code==="Space"&&!Rt.balls.some(ot=>ot.shooter)?q():ke(1):xe.code==="KeyD"?q():xe.code==="KeyP"?me():xe.code==="KeyX"?Oe(-1):xe.code==="Period"&&Oe(1)},fe=xe=>{xe.code==="ShiftLeft"||xe.code==="ArrowLeft"||xe.code==="KeyZ"?(c.current.L=!1,ce()):(xe.code==="ShiftRight"||xe.code==="ArrowRight"||xe.code==="Slash")&&(c.current.R=!1,ce())},Re=xe=>{xe.touches.length===0&&(o.current.clear(),ce())},ve=()=>{document.hidden&&Ce()};return window.addEventListener("keydown",I),window.addEventListener("keyup",fe),window.addEventListener("blur",Ce),window.addEventListener("touchend",Re,{passive:!0}),window.addEventListener("touchcancel",Ce,{passive:!0}),document.addEventListener("visibilitychange",ve),()=>{window.removeEventListener("keydown",I),window.removeEventListener("keyup",fe),window.removeEventListener("blur",Ce),window.removeEventListener("touchend",Re),window.removeEventListener("touchcancel",Ce),document.removeEventListener("visibilitychange",ve)}},[ce,Ce,ut,ke,Oe,q,me]),Oi(()=>{let I=e.current,fe=t.current,Re=i.current;if(!I||!fe||!Re)return;let ve=null;try{ve=new xc(I),s.current=ve,globalThis.__wrathWebGL=!0}catch(N){console.error("WebGL init failed:",N),globalThis.__wrathWebGL=!1}globalThis.__wrathGame=n.current;let xe=new ResizeObserver(()=>{let N=Re.getBoundingClientRect(),C=Math.max(1,Math.floor(N.width)),ee=Math.max(1,Math.floor(N.height));ve?.resize(C,ee);let he=Math.min(window.devicePixelRatio||1,2);fe.width=Math.floor(C*he),fe.height=Math.floor(ee*he)});xe.observe(Re);let Rt=0,ot=performance.now(),yt=0,D=N=>{let C=n.current;C.score+=N*C.mult,C.score>C.best&&(C.best=C.score,Cc(C.best))},R=()=>d.current==="quest"&&l.current.active,ie=()=>{let N=l.current;return R()&&(p.current||m.current||N.phase==="blessing")},He=()=>{let N=n.current,C=null;for(let ee of N.balls)ee.dead||(!C||ee.y<C.y)&&(C=ee);return C},be=()=>n.current,Xe=N=>{let C=be();C.shakeX=(Math.random()<.5?-1:1)*N,C.shakeY=(Math.random()<.5?-1:1)*N*.6,C.shakeT=Math.max(C.shakeT,.2)},$e=(N,C,ee,he)=>{(N||C)&&(H.current=Math.max(H.current,.035),S.current=Math.max(S.current,N?.09:.06)),N&&Xe(5),ee&&he&&Xe(9)},ye=(N,C,ee)=>{let he=l.current,Ie=h.current;if(!N.alive||he.phase!=="combat")return;let dt=Mc(Ie)*bc(he)*C,oe=ee!==null&&he.dashBallId===ee.id&&he.dashT>0;oe&&(dt*=1.6+Ie.upgrades.dash*.12+he.blessings.hermes*.35,he.dashBallId=null,he.dashT=0),N.hitCd=.22;let Ct=ka(he,Ie,N,dt,{dash:oe});$e(Ct.crit,oe,Ct.killed,N.boss),Ee(),oe&&f.current?.hit("achilles_strike",{priority:!0}),f.current?.hit(yu(N.name,N.boss)),oe&&Ni(he,N.x,N.y-N.r-34,"DASH STRIKE!","#ffd75e",12),ve?.spawnBurst(N.x,N.y,oe?16766814:16773568,oe?14:6,3),D(Math.round(dt)*10)},Ee=()=>{n.current.achillesSlash++},Ye=()=>{let N=l.current,C=h.current;if(N.phase!=="combat"||Tc(N).length>0)return;if(N.wave<N.wavesTotal){N.stagesCleared++;let he=N.wave+1;mu(N,N.floor,he);let Ie=he>=N.wavesTotal;Bi(N,Ie?`BOSS WAVE ${he}/${N.wavesTotal}!`:`WAVE ${he}/${N.wavesTotal}`,Ie?`${Hs[N.floor-1].boss.toUpperCase()} ENTERS THE BATTLE!`:"THE ENEMY REINFORCEMENTS ARRIVE!",1.8),a.current.realmUp(rt[N.floor-1].noteHz*1.2),Xe(6);return}N.stagesCleared++,N.gateOpen=!0,N.gateShatter=1,Xe(8),H.current=Math.max(H.current,.035),S.current=Math.max(S.current,.08),N.phase="cleared",N.phaseT=0;let ee=_c(N,C,12+N.floor*4,197,Hr(N.floor)+60);C.bestFloor<N.floor&&(C.bestFloor=N.floor),Ua(C),D(1e4*N.floor),lt(),N.floor>=10?Bi(N,"FLOOR CLEARED! GATE UNLOCKED!","ZEUS'S AVATAR HAS FALLEN!",2.2):Bi(N,"FLOOR CLEARED! GATE UNLOCKED!","+"+ee+" DRACHMAS \xB7 CLIMB TO FLOOR "+(N.floor+1)+"!",2.2),a.current.realmUp(rt[N.floor-1].noteHz)},lt=()=>{let N=n.current;N.lightningFlash=Math.max(N.lightningFlash,.7),N.realmFlash=1},X=(N,C)=>{if(!R())return;let he=l.current.enemies.find(Ie=>Ie.alive&&Ie.bumper===N);he&&he.hitCd<=0&&ye(he,1,C),Ye()},ge=(N,C)=>{if(!R())return;let he=l.current.enemies.find(Ie=>Ie.alive&&Ie.target===N);he&&he.hitCd<=0&&ye(he,1.25,C),Ye()},Le=(N,C)=>{if(!R())return;let ee=l.current,he=h.current;if(ee.blessings.poseidon<=0||ee.phase!=="combat"||ee.flipperWaveCd>0)return;ee.flipperWaveCd=.45;let Ie=170;Lr(ee,{kind:"ring",x:N.x,y:N.y,x2:N.x,y2:N.y,life:.5,maxLife:.5,color:"#3fb8ff",r:Ie*.6});let dt=!1;for(let oe of ee.enemies)oe.alive&&Math.hypot(oe.x-N.x,oe.y-N.y)<Ie&&(ka(ee,he,oe,Mc(he)*bc(ee)*.6*ee.blessings.poseidon,{crit:!1}),dt=!0);dt&&Ye()},Ve=N=>{let C=l.current;if(!(C.phase!=="combat"||N.shooter||N.rampId!==null)){for(let ee of C.enemies){if(!ee.alive||ee.bumper>=0||ee.target>=0||ee.hitCd>0)continue;let he=N.x-ee.x,Ie=N.y-ee.y,dt=ee.r+9.5,oe=Math.hypot(he,Ie);if(oe<dt&&oe>1e-4){let Ct=he/oe,Vt=Ie/oe;N.x=ee.x+Ct*(dt+.5),N.y=ee.y+Vt*(dt+.5);let Yt=N.vx*Ct+N.vy*Vt;Yt<0&&(N.vx-=1.6*Yt*Ct,N.vy-=1.6*Yt*Vt),N.vx+=Ct*120,N.vy+=Vt*120,ye(ee,1,N)}}Ye()}},Ke=N=>{let C=l.current;if(N.shooter||N.rampId!==null||N.pegasusCarry||N.odysseyCarry)return;let ee=Hr(C.floor);C.gateOpen?C.phase==="cleared"&&C.floor<10&&N.y<ee-9.5&&je():C.phase==="combat"&&N.vy<0&&N.y-9.5<ee&&N.y>ee-80&&(N.y=ee+9.5,N.vy=Math.max(160,Math.abs(N.vy)*.55),C.calloutT<=.2&&Bi(C,"GOLDEN GATE SEALED",Tc(C).length+" FOES REMAIN ON FLOOR "+C.floor,.9))},je=()=>{let N=l.current;N.phase!=="cleared"||N.floor>=10||(N.phase="blessing",N.picker=yp(N),O([...N.picker]),Z(!0),Ce())},Mt=()=>{let N=d.current==="quest",C=h.current;return vc(N?C.upgrades.dash:0,N?l.current.blessings.hermes:0)},De=()=>{let N=l.current,C=h.current,ee=n.current;if(!u.current||(u.current=!1,ee.mode!=="playing"||ee.slashCd>0||ie()||p.current||ee.labyrinthActive))return;let he=ee.balls.find(K=>!K.dead&&!K.shooter&&!K.pegasusCarry&&!K.odysseyCarry&&K.rampId===null);if(!he)return;let Ie=R(),dt=cp;ee.slashCount++,ee.slashSwingSeq++,ee.slashAnimT=.28,ee.slashCdMax=Mt(),ee.slashCd=ee.slashCdMax,ee.slashFreeT=.45,a.current.swordWhoosh(),f.current?.hit("achilles_dash",{priority:!0});let oe=0,Ct=new Set,Vt=K=>{if(!Ie||!K.alive||N.phase!=="combat"||Ct.has(K.id))return;Ct.add(K.id);let ze=C.upgrades.dash,Gt=Mc(C)*bc(N)*(1.7+ze*.12+N.blessings.hermes*.2),w=ka(N,C,K,Gt,{dash:!1,slash:!0});K.hitCd=.22,$e(w.crit,!0,w.killed,K.boss),ee.achillesSlash++,f.current?.hit(yu(K.name,K.boss)),Ni(N,K.x,K.y-K.r-36,`SLASH! -${w.dmg}`,"#ffb347",14),ve?.spawnBurst(K.x,K.y,16761418,14,3.2),D(Math.round(Gt)*10),oe++};if(Ie&&N.phase==="combat")for(let K of N.enemies)K.alive&&Math.hypot(K.x-he.x,K.y-he.y)<=dt+K.r&&Vt(K);for(let K=0;K<Gn.length;K++){let ze=Gn[K];if(Math.hypot(ze.x-he.x,ze.y-he.y)>dt+ze.r)continue;if(ee.bumperFlash[K]=1,ee.godFlash[ze.realm-1]=1,D(ze.points),a.current.bumper(rt[ze.realm-1].noteHz*1.4),ve?.spawnBurst(ze.x,ze.y,rt[ze.realm-1].primary,10,3.2),oe++,Ie){let w=N.enemies.find(z=>z.alive&&z.bumper===K);w&&Vt(w)}let Gt=Cp[K];Gt&&f.current?.hit(Gt),K===ps&&(D(2500),ee.prometheusFlash=1,ee.prometheusPeck=1,a.current.eagleSquawk())}for(let K=0;K<kn.length;K++){let ze=kn[K];if(ze.kind==="drop"&&ee.targetDown[K])continue;let Gt=dt+Math.max(ze.w,ze.h)*.5;if(!(Math.hypot(ze.x-he.x,ze.y-he.y)>Gt)){if(ee.targetFlash[K]=1,D(ze.points),ve?.spawnBurst(ze.x,ze.y,rt[ze.realm-1].primary,10,3),oe++,Ie){let w=N.enemies.find(z=>z.alive&&z.target===K);w&&Vt(w)}else{let w=ze.kind==="shield"?"hit_athena":ze.kind==="crown"?"hit_zeus":ze.realm===3?"hit_ares":ze.realm===6?"hit_artemis":"hit_hermes";f.current?.hit(w)}if(ze.kind==="pegasus")Ze(he);else if(ze.kind==="crown")ee.summits+=1,ee.mult=Math.min(8,ee.mult+1),ee.lightningFlash=1,ee.realmFlash=1,a.current.zeusThunder(),Pe("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! \xB7 ${ee.mult}X`,"#ffe97d",3),f.current?.trigger("victory_olympus"),ee.godFlash[9]=1,he.gold=!0;else if(ze.kind==="shield")ee.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(rt[7].noteHz),Pe("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",rt[7].cssPrimary,1.8);else if(ze.kind==="drop"){ee.targetDown[K]=!0,a.current.bumper(rt[ze.realm-1].noteHz*1.8);let w=kn.map((z,se)=>({d:z,idx:se})).filter(z=>z.d.kind==="drop"&&z.d.realm===ze.realm);w.every(z=>ee.targetDown[z.idx])&&(D(25e3),Pe(`${rt[ze.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",rt[ze.realm-1].cssPrimary,1.6),w.forEach(z=>ee.targetDown[z.idx]=!1))}}}Ie&&Ye(),ee.slashHits+=oe,oe>0&&(a.current.swordClang(),H.current=Math.max(H.current,.04),f.current?.hit("achilles_strike",{priority:!0}),Ie||Pe("SWORD SLASH!",`${oe} TARGET${oe===1?"":"S"} STRUCK`,"#ffcf5a",.8));let Yt=he.vx,qt=he.vy,B=Math.hypot(Yt,qt);if(B<30){let K=he.x,ze=he.y-100,Gt=1/0;if(Ie)for(let w of N.enemies){if(!w.alive)continue;let z=Math.hypot(w.x-he.x,w.y-he.y);z<Gt&&(Gt=z,K=w.x,ze=w.y)}Yt=K-he.x,qt=ze-he.y,B=Math.hypot(Yt,qt)||1}Yt/=B,qt/=B;let L=300+(Ie?C.upgrades.dash*15:0),Ae=he.vx*Yt+he.vy*qt;Ae<L&&(he.vx+=Yt*(L-Math.max(0,Ae)),he.vy+=qt*(L-Math.max(0,Ae)));let ae=Math.hypot(he.vx,he.vy);ae>900&&(he.vx*=900/ae,he.vy*=900/ae),he.stuckT=0,he.stuckX=he.x,he.stuckY=he.y,ve?.spawnBurst(he.x,he.y,16766814,8,2)},It=()=>{let N=l.current,C=h.current,ee=n.current},mt=N=>{let C=l.current,ee=h.current,he=n.current;if(!(!R()||he.mode!=="playing")&&!(p.current||m.current)&&(Mp(C,N),C.dashT>0&&(C.dashT-=N*Ac,C.dashT<=0&&(C.dashBallId=null)),C.phase!=="blessing")){if(It(),C.phase==="combat"){let Ie=he.balls.filter(dt=>!dt.dead&&!dt.shooter&&dt.rampId===null&&!dt.pegasusCarry&&!dt.odysseyCarry);for(let dt of C.enemies)if(!(!dt.alive||!dt.boss)){if(dt.pulseCd-=N,dt.pulseCd<=0){dt.pulseCd=C.floor===1?6.2:Math.max(2.6,4.6-C.floor*.18);let oe=!1;for(let Ct of Ie){let Vt=Ct.x-dt.x,Yt=Ct.y-dt.y,qt=Math.hypot(Vt,Yt);if(qt<150&&qt>.001){if(C.dashBallId===Ct.id&&C.dashT>0||he.slashFreeT>0)continue;let L=(520*(1-qt/150)+160)*(C.floor===1?.55:1);Ct.vx+=Vt/qt*L,Ct.vy+=Yt/qt*L+120,oe=!0}}oe&&(Lr(C,{kind:"ring",x:dt.x,y:dt.y,x2:dt.x,y2:dt.y,life:.5,maxLife:.5,color:"#ff5a72",r:90}),Ni(C,dt.x,dt.y+dt.r+18,"COUNTER-PULSE!","#ff8a9a",11),f.current?.hit(yu(dt.name,!0)))}if(!dt.summoned&&dt.hp<dt.maxHp*.5&&C.floor>=3){dt.summoned=!0;let oe=pp(C,dt);oe&&(Bi(C,`${dt.name.toUpperCase()} SUMMONS AID!`,"A MINION JOINS THE FIGHT",1.4),ve?.spawnBurst(oe.x,oe.y,16734834,14,3.5))}}if(C.floor>=2){let dt=SM(C.floor);for(let oe of Ie){let Ct=Math.hypot(oe.x-dt.x,oe.y-dt.y);if(Ct<dt.r){let Vt=1-Ct/dt.r;oe.vy+=380*Vt*N*Ac,oe.vx+=(dt.x-oe.x)*1.2*Vt*N*Ac}}}}if(C.blessings.ares>0&&(C.trailT-=N,C.trailT<=0)){C.trailT=.06;for(let Ie of he.balls)!Ie.dead&&!Ie.shooter&&ve?.spawnBurst(Ie.x,Ie.y+6,16738858,1,1.2)}if(C.phase==="cleared")if(C.phaseT+=N,C.floor>=10){if(C.phaseT>1.4){C.phase="victory",ee.wins+=1,ee.bestFloor=10;let Ie=_c(C,ee,120,197,120);Ua(ee),Bi(C,"OLYMPUS CONQUERED!","ODYSSEY COMPLETE \xB7 +"+Ie+" DRACHMAS",6),f.current?.trigger("victory_olympus"),he.mode="gameover"}}else{let Ie=He();(C.phaseT>6||Ie&&Ie.y<up(C.floor)-320)&&je()}}},et=(N,C)=>{let ee=l.current;return C?Ni(ee,N.x,N.y-60,"AEGIS SAVED YOU!","#ffd166",14):(ee.hearts-=1,Ni(ee,N.x,N.y-60,"-1 \u2665","#ff4d6a",16)),N.dead=!1,N.shooter=!1,N.x=197,N.y=2982.4,N.vx=(Math.random()-.5)*80,N.vy=-760,N.z=0,N.rampId=null,N.stuckT=0,N.stuckX=N.x,N.stuckY=N.y,ve?.spawnBurst(N.x,N.y,16765286,18,4),Bi(ee,"HEART LOST \u2014 RETURN TO BATTLE",ee.hearts+" HEART"+(ee.hearts===1?"":"S")+" LEFT",1.4),a.current.realmUp(330),!0},At=(N,C)=>{let ee=an().charonSoul;ee.active=!0,ee.t=0,ee.x=Math.max(52,Math.min(342,N.x)),ee.y=Ip,ee.ballId=N.id,ee.outcome=C,N.dead=!1,N.x=ee.x,N.y=ee.y,N.vx=0,N.vy=0,N.z=0,N.rampId=null,Pe("CHARON CLAIMS YOUR SOUL","THE FERRYMAN OF THE STYX","#5ff2d0",1.6);let he=(an().charonSoul._n=(an().charonSoul._n??0)+1)%2===1?"charon_soul":"hit_charon";f.current?.trigger(he,{force:!0}),a.current.drain()},an=()=>n.current,On=N=>{let C=n.current;C.time+=N;for(let B=0;B<C.bumperFlash.length;B++)C.bumperFlash[B]=Math.max(0,C.bumperFlash[B]-N*4.5);for(let B=0;B<C.targetFlash.length;B++)C.targetFlash[B]=Math.max(0,C.targetFlash[B]-N*4);for(let B=0;B<C.slingFlash.length;B++)C.slingFlash[B]=Math.max(0,C.slingFlash[B]-N*5);for(let B=0;B<C.checkpointFlash.length;B++)C.checkpointFlash[B]=Math.max(0,C.checkpointFlash[B]-N*3);for(let B=0;B<C.checkpointCooldown.length;B++)C.checkpointCooldown[B]=Math.max(0,C.checkpointCooldown[B]-N);for(let B=0;B<C.rampFlash.length;B++)C.rampFlash[B]=Math.max(0,C.rampFlash[B]-N*2.2);for(let B=0;B<C.godFlash.length;B++)C.godFlash[B]=Math.max(0,C.godFlash[B]-N*2.8);C.lightningFlash=Math.max(0,C.lightningFlash-N*1.4),C.realmFlash=Math.max(0,C.realmFlash-N*1.8),C.bannerT>0&&(C.bannerT=Math.max(0,C.bannerT-N)),C.pegasus.cooldown>0&&(C.pegasus.cooldown=Math.max(0,C.pegasus.cooldown-N)),C.odyssey.cooldown>0&&(C.odyssey.cooldown=Math.max(0,C.odyssey.cooldown-N));{let B=C.odyssey;if(B.phase===0){let L=B.roam;L.x=B.x,L.y=B.y,L.heading=B.heading,ep(L,N,C.time),B.x=L.x,B.y=L.y,B.heading=L.heading,B.rowRate=.8+L.speed/70,B.carry=!1}else if(B.phase===1){B.t+=N;let L=Math.min(1,B.t/B.dur),Ae=L*L*(3-2*L),ae=B.toX-B.fromX,K=B.toY-B.fromY,ze=Math.hypot(ae,K)||1,Gt=Math.sin(L*Math.PI)*Math.min(70,ze*.18)*(B.toX>=B.fromX?-1:1),w=B.fromX+ae*Ae+-K/ze*Gt,z=B.fromY+K*Ae+ae/ze*Gt,se=w-B.x,j=z-B.y;se*se+j*j>.01&&(B.heading=Math.atan2(j,se)),B.x=w,B.y=z,B.rowRate=2.6,B.carry=!0;let J=C.balls.find(Ue=>Ue.id===B.ballId);J&&!J.dead&&(J.x=B.x+7,J.y=B.y,J.vx=0,J.vy=0,J.z=.92,J.odysseyCarry=!0),L>=1&&(J&&!J.dead&&(J.odysseyCarry=!1,J.x=B.destX,J.y=B.destY,J.z=0,J.vx=(Math.random()-.5)*120,J.vy=B.destName==="OLYMPUS"?-150:190,J.stuckT=0,J.stuckX=J.x,J.stuckY=J.y,J.boxT=0,J.boxMinX=J.boxMaxX=J.x,J.boxMinY=J.boxMaxY=J.y,J.rampCooldown=Math.max(J.rampCooldown,.8),ve?.spawnBurst(J.x,J.y,8382719,18,4)),B.ballId=null,B.carry=!1,B.cooldown=Zf,B.phase=2,B.t=0,B.dur=1.3,B.fromX=B.x,B.fromY=B.y,hc(B.roam,B.destY),B.toX=B.roam.tx,B.toY=B.roam.ty,Pe(`LANDED AT ${B.destName}!`,"ODYSSEUS SAILS HOME TO ITHACA","#7fe8ff",1.4))}else{B.t+=N;let L=Math.min(1,B.t/B.dur),Ae=L*L*(3-2*L),ae=B.toX,K=B.toY,ze=B.fromX+(ae-B.fromX)*Ae,Gt=B.fromY+(K-B.fromY)*Ae,w=ze-B.x,z=Gt-B.y;w*w+z*z>.01&&(B.heading=Math.atan2(z,w)),B.x=ze,B.y=Gt,B.rowRate=1.6,L>=1&&(B.phase=0,B.t=0,B.roam.x=B.x,B.roam.y=B.y,B.roam.heading=B.heading)}}if(C.shakeT>0&&(C.shakeT=Math.max(0,C.shakeT-N),C.shakeT<=0&&(C.shakeX=0,C.shakeY=0)),C.tiltDecay>0&&(C.tiltDecay-=N,C.tiltDecay<=0&&(C.tiltCount=Math.max(0,C.tiltCount-1))),C.mode==="attract"){let B=(Math.sin(C.time*.28-Math.PI*.5)+1)*.5;C.camY=2764.8-B*2278.4,C.activeRealm=qa(C.camY).level,C.pegasus.wingPhase+=N*7.2,C.pegasus.x=197+Math.sin(C.time*.9)*115,C.pegasus.y=C.camY-120+Math.cos(C.time*1.1)*45,C.pegasus.z=3.6+Math.sin(C.time*2.2)*.45,C.pegasus.heading=Math.cos(C.time*.9)*.42;return}if(C.autoLaunchTimer>0&&(C.autoLaunchTimer-=N,C.plungerPull=Math.min(1,(.42-C.autoLaunchTimer)*2.4),C.autoLaunchTimer<=0&&ke(1)),C.labyrinthActive){C.labyrinthTime+=N;return}mt(N);{let B=n.current;B.slashCd>0&&(B.slashCd=Math.max(0,B.slashCd-N)),B.slashAnimT>0&&(B.slashAnimT=Math.max(0,B.slashAnimT-N)),B.slashFreeT>0&&(B.slashFreeT=Math.max(0,B.slashFreeT-N)),De()}if(ie())return;if(H.current>0){H.current-=N;return}let ee=8,he=N*Ac,Ie=he/ee,dt=570;for(let B=0;B<ee;B++){for(let L=0;L<C.flippers.length;L++){let Ae=C.flippers[L],ae=Un[L];Ae.prevAngle=Ae.angle;let K=Ae.pressed?ae.upAngle:ae.restAngle,ze=Ae.pressed?25:14,Gt=K-Ae.angle,w=ze*Ie;Math.abs(Gt)<=w?Ae.angle=K:Ae.angle+=Math.sign(Gt)*w,Ae.omega=(Ae.angle-Ae.prevAngle)/Ie}for(let L of C.balls){if(L.dead)continue;if(L.odysseyCarry){L.vx=0,L.vy=0,L.z=.92;continue}if(L.pegasusCarry){L.x+=(197-L.x)*Math.min(1,Ie*6),L.y-=520*Ie,L.vx=0,L.vy=-520,C.pegasus.x=L.x,C.pegasus.y=L.y-10,C.pegasus.z=3.2,C.pegasus.heading=0,L.y<=L.pegasusTargetY&&(L.pegasusCarry=!1,L.vy=-260,L.vx=(Math.random()-.5)*90,C.pegasus.active=!1,C.pegasus.carryBallId=null,ve?.spawnBurst(L.x,L.y,16771189,16,4));continue}if(L.rampId!==null){let ae=ji[L.rampId];L.rampDist+=ae.speed*Ie;let K=AM(L.rampId,L.rampDist);L.x=K.x,L.y=K.y,L.z=K.z,L.vx=0,L.vy=ae.kind==="climb"?-ae.speed:ae.speed,C.rampFlash[L.rampId]=Math.max(C.rampFlash[L.rampId],.85),B===0&&Math.random()<.4&&ve?.spawnBurst(L.x,L.y,ae.color,1,2),K.done&&(L.rampId=null,L.rampDist=0,L.z=0,L.vx=ae.exitVx,L.vy=ae.exitVy,L.rampCooldown=1.2,ve?.spawnBurst(L.x,L.y,ae.color,10,3));continue}if(L.rampCooldown>0&&(L.rampCooldown=Math.max(0,L.rampCooldown-Ie)),L.z=0,L.shooter){L.x=776*.5,L.y=3118.1,L.vx=0,L.vy=0;continue}L.vy+=dt*Ie;let Ae=Math.hypot(L.vx,L.vy);if(Ae>1380){let ae=1380/Ae;L.vx*=ae,L.vy*=ae}if(L.x+=L.vx*Ie,L.y+=L.vy*Ie,L.rampCooldown<=0){for(let ae of ji){let K=L.x-ae.mouthX,ze=L.y-ae.mouthY;if(K*K+ze*ze<=ae.mouthR*ae.mouthR&&(ae.minVy===0?Math.hypot(L.vx,L.vy)>=90:L.vy<=ae.minVy)){L.rampId=ae.id,L.rampDist=0,C.rampFlash[ae.id]=1,D(ae.points),a.current.rampRide(ae.kind),ve?.spawnBurst(ae.mouthX,ae.mouthY,ae.color,12,3.5),Pe(ae.name,ae.subtitle,ae.cssColor,2);break}}if(L.rampId!==null)continue}if(C.labyrinthCooldown<=0&&!C.labyrinthActive&&Math.hypot(L.x-yn.x,L.y-yn.y)<yn.r+9.5*.4){C.labyrinthActive=!0,C.labyrinthBallId=L.id,C.labyrinthTime=0,L.vx=0,L.vy=0,L.x=yn.x,L.y=yn.y,a.current.labyrinthTone(!1),ve?.spawnBurst(yn.x,yn.y,13935671,18,3.5),Pe("THE LABYRINTH!","TILT OR DRAG TO FIND THE GOLDEN EXIT","#e8b84a",2),f.current?.hit("hit_minotaur",{priority:!0});continue}{let ae=C.odyssey;if(ae.phase===0&&ae.cooldown<=0&&C.mode==="playing"&&!L.dead&&!L.shooter&&!L.pegasusCarry&&L.rampId===null&&Math.hypot(L.x-ae.x,L.y-ae.y)<ou){let K=Math.floor(Math.random()*Cs.length);K===ae.lastDrop&&(K=(K+1+Math.floor(Math.random()*(Cs.length-1)))%Cs.length),Math.abs(Cs[K].y-L.y)<160&&(K=(K+3)%Cs.length),ae.lastDrop=K;let ze=Cs[K];ae.phase=1,ae.t=0,ae.dur=lu,ae.fromX=ae.x,ae.fromY=ae.y,ae.destName=ze.name,ae.destX=ze.x,ae.destY=ze.y,ae.toX=ze.x-7,ae.toY=ze.y,ae.ballId=L.id,ae.carry=!0,L.odysseyCarry=!0,L.vx=0,L.vy=0,L.x=ae.x+7,L.y=ae.y,L.z=.92,L.stuckT=0,D(500),a.current.odysseyVoyage(),f.current?.trigger("odyssey_sail"),ve?.spawnBurst(ae.x,ae.y,8382719,16,3.5),Pe("ODYSSEY VOYAGE! +500",`SAILING TO ${ze.name}!`,"#7fe8ff",1.6);continue}}for(let ae of $a)Math.abs(L.x-ae.x)<ae.w*.5+9.5*.5&&Math.abs(L.y-ae.y)<ae.h*.5&&(L.vy=Math.min(L.vy-1800*Ie,ae.vy),L.vx+=ae.vx*Ie*4,B===0&&Math.random()<.35&&ve?.spawnBurst(L.x,L.y,rt[ae.realm-1].primary,2,2.2));if(!L.shooter&&!L.pegasusCarry&&L.rampId===null){for(let ae of Su)if(L.x>=ae.x1&&L.x<=ae.x2&&L.y>=ae.y1&&L.y<=ae.y2){L.vy>Hc&&(L.vy=Math.max(Hc,L.vy-wu*Ie)),L.vx+=(ae.side<0?1:-1)*60*Ie,C.phalanxCooldown<=0&&(C.phalanxCooldown=Ru,C.phalanxFlash=1,D(300),a.current.phalanx(),Pe("THE HOT GATES! +300","SPARTAN PHALANX \xB7 SHELL UP, SPEARS OUT, ARROWS AWAY!","#e0b64e",1.3),f.current?.trigger("sparta"),ve?.spawnBurst(L.x,L.y,14726734,12,3.2));break}}for(let ae=0;ae<Fr.length;ae++){let K=Fr[ae];L.y<K.y-165&&L.vy<-80&&!C.checkpointArmed[ae]&&C.checkpointCooldown[ae]<=0&&(C.checkpointArmed[ae]=!0,C.checkpointFlash[ae]=.8),C.checkpointArmed[ae]&&L.vy>0&&L.x>=K.x1-9.5&&L.x<=K.x2+9.5&&L.y+9.5>=K.y-6&&L.y-9.5<=K.y+10&&(L.y=K.y-9.5-6,L.vy=-Math.max(460,Math.abs(L.vy)*.85),L.vx+=(Math.random()-.5)*110,C.checkpointArmed[ae]=!1,C.checkpointCooldown[ae]=4,C.checkpointFlash[ae]=1,D(2500),a.current.bumper(420),ve?.spawnBurst(L.x,K.y,rt[K.realm-1].primary,10,3))}for(let ae of Za){let{cx:K,cy:ze}=Pc(L.x,L.y,ae.x1,ae.y1,ae.x2,ae.y2),Gt=L.x-K,w=L.y-ze,z=Math.hypot(Gt,w);if(z<9.5&&z>1e-5){let se=Gt/z,j=w/z;L.x=K+se*9.5,L.y=ze+j*9.5;let J=L.vx*se+L.vy*j;if(J<0){let Ue=ae.rest??.55;L.vx-=(1+Ue)*J*se,L.vy-=(1+Ue)*J*j,ae.sling&&ae.slingId!==void 0&&Math.abs(J)>65&&(L.vx+=se*380,L.vy+=j*380-110,C.slingFlash[ae.slingId]=1,D(1200),a.current.bumper(310),ve?.spawnBurst(K,ze,rt[C.activeRealm-1].primary,6,2.5))}}}for(let ae=0;ae<C.flippers.length;ae++){let K=Un[ae],ze=C.flippers[ae],Gt=K.px+Math.cos(ze.angle)*K.len,w=K.py+Math.sin(ze.angle)*K.len,{cx:z,cy:se,t:j}=Pc(L.x,L.y,K.px,K.py,Gt,w),J=K.rBase+(K.rTip-K.rBase)*j,Ue=9.5+J,it=L.x-z,qe=L.y-se,Qe=Math.hypot(it,qe);if(Qe<Ue&&Qe>1e-5){let ct=it/Qe,gt=qe/Qe;L.x=z+ct*(Ue+.3),L.y=se+gt*(Ue+.3);let Ht=z-K.px,st=se-K.py,Dt=-ze.omega*st,on=ze.omega*Ht,Jt=L.vx-Dt,$t=L.vy-on,mn=Jt*ct+$t*gt,ht=ze.pressed&&Math.abs(ze.omega)<1.5&&Math.abs(ze.angle-K.upAngle)<.06&&gt<-.2;if(mn<0){let dn=Math.abs(ze.omega)>2?.85:.42;if(ht&&(dn=.1),L.vx-=(1+dn)*mn*ct,L.vy-=(1+dn)*mn*gt,K.side==="L"&&ze.omega<-4||K.side==="R"&&ze.omega>4){let Ot=230+j*290;L.vx+=ct*Ot*.55,L.vy=Math.min(L.vy-Ot*.88,-680-j*340)}else j<.25&&Math.hypot(L.vx,L.vy)<95&&!ze.pressed&&(L.vx+=(K.side==="L"?1:-1)*55)}if(R()&&mn<0&&Le(L,ae),ht){let dn=Math.cos(ze.angle),Ot=Math.sin(ze.angle),si=L.vx*dn+L.vy*Ot;Math.abs(si)<260&&(L.vx-=dn*si*.16,L.vy-=Ot*si*.16)}}}for(let ae=0;ae<Gn.length;ae++){let K=Gn[ae],ze=L.x-K.x,Gt=L.y-K.y,w=Math.hypot(ze,Gt),z=9.5+K.r;if(w<z&&w>1e-5){let se=ze/w,j=Gt/w;if(L.x=K.x+se*(z+.5),L.y=K.y+j*(z+.5),L.vx=se*K.kick,L.vy=j*K.kick-(K.kind==="anvil"?210:75),C.bumperFlash[ae]=1,C.godFlash[K.realm-1]=1,D(K.points),a.current.bumper(rt[K.realm-1].noteHz*1.4),ve?.spawnBurst(K.x+se*K.r,K.y+j*K.r,rt[K.realm-1].primary,8,3.2),X(ae,L),d.current!=="quest"||ae===ps){let J=Cp[ae];J&&f.current?.hit(J)}ae===ps&&(D(2500),C.prometheusFlash=1,C.prometheusPeck=1,a.current.eagleSquawk(),ve?.spawnBurst(K.x,K.y-10,16761418,14,3.6),Pe("PROMETHEUS +2,500!","THE EAGLE SCREECHES!","#ffc24a",1.2))}}for(let ae=0;ae<kn.length;ae++){let K=kn[ae];if(K.kind==="drop"&&C.targetDown[ae])continue;let ze=Math.max(K.w,K.h)*.48,Gt=Math.min(K.w,K.h)*.5,w=K.w>K.h,z=w?Math.cos(K.angle):-Math.sin(K.angle),se=w?Math.sin(K.angle):Math.cos(K.angle),{cx:j,cy:J}=Pc(L.x,L.y,K.x-z*ze,K.y-se*ze,K.x+z*ze,K.y+se*ze),Ue=L.x-j,it=L.y-J,qe=Gt+9.5;if(Ue*Ue+it*it<qe*qe){let Qe=Math.max(1e-4,Math.hypot(Ue,it)),ct=Ue/Qe,gt=it/Qe;if(K.x<90&&ct<.25?(ct=.92,gt=gt*.35):K.x>300&&ct>-.25&&(ct=-.92,gt=gt*.35),L.x=j+ct*(qe+.8),L.y=J+gt*(qe+.8),L.vx=ct*420,L.vy=gt*420,C.targetFlash[ae]=1,D(K.points),ge(ae,L),d.current!=="quest"){let Ht=K.kind==="shield"?"hit_athena":K.kind==="crown"?"hit_zeus":K.realm===3?"hit_ares":K.realm===6?"hit_artemis":"hit_hermes";K.kind!=="crown"&&f.current?.hit(Ht)}if(K.kind==="pegasus")Ze(L);else if(K.kind==="crown")C.summits+=1,C.mult=Math.min(8,C.mult+1),C.lightningFlash=1,C.realmFlash=1,a.current.zeusThunder(),ve?.spawnBurst(K.x,K.y,16771189,24,5.5),Pe("OLYMPUS SUMMIT VICTORY!",`ZEUS DEFEATED! +${(25e4*C.mult).toLocaleString()} \xB7 ${C.mult}X`,"#ffe97d",3),f.current?.trigger("victory_olympus"),C.godFlash[9]=1,L.gold=!0,L.vx=220,L.vy=180;else if(K.kind==="shield")C.checkpointArmed=[!0,!0,!0,!0],a.current.realmUp(rt[7].noteHz),ve?.spawnBurst(K.x,K.y,rt[7].primary,12,3.5),Pe("AEGIS SHIELD ARMED!","ALL CLIMB CHECKPOINTS ACTIVE",rt[7].cssPrimary,1.8);else if(K.kind==="drop"){C.targetDown[ae]=!0,a.current.bumper(rt[K.realm-1].noteHz*1.8),ve?.spawnBurst(K.x,K.y,rt[K.realm-1].primary,10,3);let Ht=kn.map((st,Dt)=>({d:st,idx:Dt})).filter(st=>st.d.kind==="drop"&&st.d.realm===K.realm);Ht.every(st=>C.targetDown[st.idx])&&(D(25e3),Pe(`${rt[K.realm-1].name} BANK CLEARED!`,"+25,000 BONUS",rt[K.realm-1].cssPrimary,1.6),Ht.forEach(st=>C.targetDown[st.idx]=!1))}}}R()&&(Ve(L),Ke(L)),L.x<22+9.5&&(L.x=22+9.5,L.vx=Math.abs(L.vx)*.6),L.x>404-9.5&&(L.x=404-9.5,L.vx=-Math.abs(L.vx)*.6),L.y<24&&(L.y=24,L.vy=Math.abs(L.vy)*.6),C.mode;{let ae=l.current,K=d.current==="quest"&&ae.dashBallId===L.id&&ae.dashT>0||C.slashFreeT>0;C.v17Attractors.step(L,Ie,C.time,K,C.labyrinthCooldown<=0&&!C.labyrinthActive)}if(C.charonSoul.active&&L.id===C.charonSoul.ballId)L.x=C.charonSoul.x,L.y=C.charonSoul.y,L.vx=0,L.vy=0;else if(L.y>3235)if(C.mode==="playing"&&!C.charonSoul.active){let ae=C.balls.some(K=>K!==L&&!K.dead);if(R()&&l.current.phase!=="victory"){let K=l.current;K.shieldReady?(K.shieldReady=!1,At(L,"quest-shield")):K.hearts>0?At(L,"quest-heart"):At(L,"loss")}else ae?L.dead=!0:At(L,"loss")}else L.dead=!0}}{let B=C.v17Attractors;if(B.tick(he),B.events.length){for(let L of B.events)L.id==="siren"&&L.kind==="snag"?(f.current?.hit("hit_sirens"),ve?.spawnBurst(L.x,L.y,6288127,10,3)):L.id==="charybdis"&&L.kind==="snag"?(f.current?.hit("hit_poseidon"),ve?.spawnBurst(L.x,L.y,2087167,12,3.4)):L.kind==="release"&&ve?.spawnBurst(L.x,L.y,16777215,14,4.5);B.events.length=0}}if(C.mode==="playing"&&!C.labyrinthActive){for(let B of C.balls)if(!(B.dead||B.shooter||B.rampId!==null||B.pegasusCarry)){for(let L of wM)Math.hypot(B.x-L.x,B.y-L.y)<L.r&&f.current?.hit(L.clip);Math.hypot(B.x-C.odyssey.x,B.y-C.odyssey.y)<ou+14&&C.odyssey.phase===0&&C.odyssey.cooldown>0&&f.current?.hit("hit_odysseus")}}for(let B of C.balls){let L=!1;for(let Ae=0;Ae<C.flippers.length&&!L;Ae++){let ae=C.flippers[Ae];if(!ae.pressed)continue;let K=Un[Ae],ze=K.px+Math.cos(ae.angle)*K.len,Gt=K.py+Math.sin(ae.angle)*K.len,{cx:w,cy:z}=Pc(B.x,B.y,K.px,K.py,ze,Gt);(Math.hypot(B.x-w,B.y-z)<55||Math.hypot(B.x-K.px,B.y-K.py)<55)&&(L=!0)}if(L||B.dead||B.shooter||B.pegasusCarry||B.odysseyCarry||B.rampId!==null||C.labyrinthActive){B.stuckT=0,B.stuckX=B.x,B.stuckY=B.y,B.boxT=0,B.boxMinX=B.boxMaxX=B.x,B.boxMinY=B.boxMaxY=B.y;continue}if(Math.hypot(B.x-B.stuckX,B.y-B.stuckY)>32?(B.stuckX=B.x,B.stuckY=B.y,B.stuckT=0):B.stuckT+=he,B.stuckT>=.9){let Ae=B.x<197?1:-1,ae=!1;for(let K of Un)Math.abs(B.y-(K.py-8))<26&&Math.abs(B.x-K.px)<92&&Math.abs(B.x-K.px)>8&&(K.side==="L"?B.x<K.px:B.x>K.px)&&(ae=!0);if(ae){let K=Un.find(ze=>Math.abs(B.y-(ze.py-8))<26&&Math.abs(B.x-ze.px)<92&&(ze.side==="L"?B.x<ze.px:B.x>ze.px));K&&(B.x=K.side==="L"?K.px+44:K.px-44,B.y=K.py+34),B.vx=Ae*200,B.vy=220}else B.x=Math.max(22+9.5+10,Math.min(372-9.5-10,B.x+Ae*14)),B.y=Math.max(55,B.y-8),B.vx=Ae*280,B.vy=-260;B.stuckT=0,B.stuckX=B.x,B.stuckY=B.y,B.boxT=0,B.boxMinX=B.boxMaxX=B.x,B.boxMinY=B.boxMaxY=B.y,ve?.spawnBurst(B.x,B.y,rt[C.activeRealm-1].primary,6,2.2)}}C.sisyphusPush>0?(C.sisyphusPush=Math.max(0,C.sisyphusPush-N*2.6),C.sisyphusPush===0&&(C.sisyphusReturn=1)):C.sisyphusReturn>0&&(C.sisyphusReturn=Math.max(0,C.sisyphusReturn-N*.55)),C.prometheusFlash=Math.max(0,C.prometheusFlash-N*1.6),C.prometheusPeck=Math.max(0,C.prometheusPeck-N*1.2),C.labyrinthCooldown>0&&(C.labyrinthCooldown=Math.max(0,C.labyrinthCooldown-N)),C.phalanxCooldown>0&&(C.phalanxCooldown=Math.max(0,C.phalanxCooldown-N)),C.phalanxFlash>0&&(C.phalanxFlash=Math.max(0,C.phalanxFlash-N*1.4)),C.labyrinthShield>0&&(C.labyrinthShield=Math.max(0,C.labyrinthShield-N));let oe=C.godAttack,Ct=C.balls.find(B=>!B.dead&&!B.shooter),Vt=C.balls.find(B=>!B.dead&&!B.shooter&&!B.pegasusCarry&&B.rampId===null);if(!C.labyrinthActive){if(oe.phase==="idle"){if(Ct&&(oe.cooldown-=N,oe.cooldown<=0)){let B=Vt??Ct,L=qa(B.y).level,Ae=Ja[L-1],ae=rt[L-1];oe.level=L,oe.phase="charge",oe.dur=.75,oe.timer=oe.dur,oe.originX=Ae.x,oe.originY=Ae.y,oe.targetX=Math.max(58,Math.min(336,B.x)),oe.targetY=Math.max(ae.yTop+45,Math.min(ae.yBot-45,B.y)),oe.projX=Ae.x,oe.projY=oe.targetY,oe.hitApplied=!1,C.godFlash[L-1]=1,a.current.godPower(L,!1),Pe(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][L-1],`${ae.name} CHARGES POWER\u2026`,ae.cssPrimary,1.1)}}else if(oe.phase==="charge")oe.timer-=N,C.godFlash[oe.level-1]=1,oe.timer<=0&&(oe.phase="fire",oe.dur=oe.level===8?1.8:1.2,oe.timer=oe.dur,oe.hitApplied=!1,a.current.godPower(oe.level,!0),ve?.spawnBurst(oe.originX,oe.originY,rt[oe.level-1].primary,14,3.5),oe.level===7&&(C.shakeX=8,C.shakeY=6,C.shakeT=.24),oe.level===10&&(C.lightningFlash=.95),Pe(["\u{1F525} HADES SOUL CHAINS!","\u{1F30A} POSEIDON TIDAL SURGE!","\u{1F525} ARES SHOCKWAVE!","\u{1F4A8} HERMES CROSSWIND GUST!","\u2600\uFE0F APOLLO SOLAR BEAM!","\u{1F3F9} ARTEMIS MOON ARROW!","\u{1F30B} HEPHAESTUS ANVIL QUAKE!","\u{1F6E1}\uFE0F ATHENA AEGIS BARRIER!","\u{1F32A}\uFE0F HERA STORM VORTEX!","\u26A1 ZEUS THUNDERBOLT!"][oe.level-1],`${rt[oe.level-1].name} ATTACKS \u2014 DODGE!`,rt[oe.level-1].cssAccent,1.4));else if(oe.phase==="fire"){oe.timer-=N;let B=Math.max(0,Math.min(1,1-oe.timer/oe.dur));C.godFlash[oe.level-1]=Math.max(C.godFlash[oe.level-1],.85);let Ae=C.labyrinthShield>0?void 0:Vt;if(oe.level===2||oe.level===4||oe.level===6)oe.projX=390-B*380,oe.projY=oe.targetY,Ae&&!oe.hitApplied&&Math.abs(Ae.x-oe.projX)<34&&Math.abs(Ae.y-oe.projY)<(oe.level===6?32:85)&&(oe.hitApplied=!0,Ae.vx-=250,Ae.vy+=oe.level===6?140:40,ve?.spawnBurst(Ae.x,Ae.y,rt[oe.level-1].primary,12,2.8));else if(oe.level===5)oe.projX=oe.targetX,oe.projY=oe.targetY,Ae&&!oe.hitApplied&&B<.55&&Math.abs(Ae.y-oe.targetY)<34&&(oe.hitApplied=!0,Ae.vx+=230,Ae.vy-=90,ve?.spawnBurst(Ae.x,Ae.y,rt[4].primary,12,2.8));else if(oe.level===1)Ae&&Ae.y>2816&&(Ae.vy+=240*he);else if(oe.level===3||oe.level===7){let ae=30+B*180;if(Ae&&!oe.hitApplied&&Math.hypot(Ae.x-oe.targetX,Ae.y-oe.targetY)<ae){oe.hitApplied=!0;let K=Ae.x<197?1:-1;Ae.vx+=K*200,Ae.vy+=oe.level===3?120:-130}}else if(oe.level===8)Ae&&Ae.vy<0&&Ae.x>=136&&Ae.x<=258&&Math.abs(Ae.y-672)<16&&(Ae.y=693.8,Ae.vy=Math.abs(Ae.vy)*.75+140,Ae.vx+=(Ae.x<197?-1:1)*140,ve?.spawnBurst(Ae.x,672,rt[7].primary,8,2.5));else if(oe.level===9){if(Ae&&Math.hypot(Ae.x-oe.targetX,Ae.y-oe.targetY)<130){let ae=Math.atan2(Ae.y-oe.targetY,Ae.x-oe.targetX)+Math.PI*.5;Ae.vx+=Math.cos(ae)*300*he,Ae.vy+=Math.sin(ae)*220*he}}else oe.level===10&&Ae&&!oe.hitApplied&&B<.35&&Math.hypot(Ae.x-oe.targetX,Ae.y-oe.targetY)<62&&(oe.hitApplied=!0,Ae.vy=Math.max(Ae.vy+320,300),Ae.vx+=(Math.random()-.5)*180,ve?.spawnBurst(Ae.x,Ae.y,16771189,18,4.2));oe.timer<=0&&(oe.phase="idle",oe.level=0,oe.cooldown=1.55+Math.random()*1)}}{let B=C.charonSoul;if(B.active){B.t+=N;let L=C.balls.find(Ae=>Ae.id===B.ballId);L&&(L.x=B.x,L.y=B.y,L.vx=0,L.vy=0,L.dead=!1),C.mode!=="playing"||!L?B.active=!1:B.t>=CM&&(B.active=!1,B.count+=1,B.outcome==="quest-heart"||B.outcome==="quest-shield"?et(L,B.outcome==="quest-shield"):(L.dead=!0,B.drained=!0))}}let Yt=C.balls.filter(B=>!B.dead);Yt.length<C.balls.length&&(C.balls=Yt,C.balls.length===0&&(C.charonSoul.drained||a.current.drain(),C.charonSoul.drained=!1,C.tilted=!1,C.tiltCount=0,C.ballNum<C.maxBalls?(C.ballNum+=1,we(!0),Pe(`BALL ${C.ballNum} OF ${C.maxBalls}`,"CLIMB MOUNT OLYMPUS!","#ffcf5c",1.7)):(C.mode="gameover",Pe("GAME OVER",`FINAL SCORE ${Math.round(C.score).toLocaleString("en-US")}`,"#ff7b54",6))));let qt=C.camY;if(C.balls.length>0){let B=3200;for(let Ae of C.balls)Ae.y<B&&(B=Ae.y);qt=Math.max(320,Math.min(2235,B-100));let L=qa(B);if(L.level!==C.activeRealm){let Ae=L.level>C.activeRealm;C.activeRealm=L.level,Ae&&(C.realmFlash=1,L.level===10?(C.lightningFlash=.9,a.current.zeusThunder()):a.current.realmUp(L.noteHz),L.level>C.highestRealm&&(C.highestRealm=L.level,D(L.level*5e3)),C.odyssey.phase===1&&C.odyssey.carry||Pe(`LVL ${L.level} \xB7 ${L.name}`,L.title,L.cssPrimary,1.7)),d.current!=="quest"&&Ae&&C.mode==="playing"&&(M.current=L.level,f.current?.enterFloor(L.level,!0))}}if(C.camY+=(qt-C.camY)*Math.min(1,N*6.8),C.pegasus.wingPhase+=N*(C.pegasus.active?15:6.5),!C.pegasus.active){let B=197+Math.sin(C.time*.85)*125,L=Math.max(150,C.camY-210+Math.cos(C.time*1.05)*40);C.pegasus.x+=(B-C.pegasus.x)*Math.min(1,N*3),C.pegasus.y+=(L-C.pegasus.y)*Math.min(1,N*3),C.pegasus.z=3.8+Math.sin(C.time*2.4)*.45,C.pegasus.heading=Math.cos(C.time*.85)*.45}},Wa=()=>{let N=fe.getContext("2d");if(!N)return;let C=fe.width,ee=fe.height,he=Math.min(window.devicePixelRatio||1,2);N.clearRect(0,0,C,ee);let Ie=n.current,dt=rt[Math.max(0,Math.min(9,Ie.activeRealm-1))],oe=C-16*he,Ct=26*he,Vt=ee-30*he,Yt=Math.max(60,Vt-Ct);N.save(),N.fillStyle="rgba(8, 10, 18, 0.62)",N.strokeStyle="rgba(218, 180, 92, 0.45)",N.lineWidth=1*he,N.beginPath(),N.roundRect(oe-8*he,Ct-8*he,16*he,Yt+16*he,8*he),N.fill(),N.stroke();for(let B=0;B<10;B++){let L=1-B/9,Ae=Ct+L*Yt,ae=Ie.activeRealm===B+1;N.fillStyle=ae?rt[B].cssPrimary:"rgba(255,255,255,0.28)",N.beginPath(),N.arc(oe,Ae,(ae?4.2:2.3)*he,0,Math.PI*2),N.fill()}if(Ie.balls.length>0){let B=3200;for(let ae of Ie.balls)ae.y<B&&(B=ae.y);let L=Math.max(0,Math.min(1,B/3200)),Ae=Ct+L*Yt;N.fillStyle="#ffffff",N.shadowColor=dt.cssPrimary,N.shadowBlur=8*he,N.beginPath(),N.arc(oe,Ae,3.6*he,0,Math.PI*2),N.fill(),N.shadowBlur=0}if(N.restore(),Ie.bannerT>0&&Ie.bannerText&&!f.current?.banner.visible){let B=Math.min(1,Ie.bannerT*1.8);N.save(),N.globalAlpha=B;let L=ee*.19;N.fillStyle="rgba(8, 9, 16, 0.78)",N.strokeStyle=Ie.bannerColor,N.lineWidth=1.6*he;let Ae=Math.min(C-44*he,300*he),ae=48*he;N.beginPath(),N.roundRect((C-Ae)*.5,L-ae*.5,Ae,ae,10*he),N.fill(),N.stroke(),N.textAlign="center",N.textBaseline="middle",N.fillStyle=Ie.bannerColor,N.font=`900 ${15*he}px Georgia, serif`,N.fillText(Ie.bannerText,C*.5,L-8*he),N.fillStyle="#f4ebd0",N.font=`700 ${10.5*he}px "Helvetica Neue", Arial, sans-serif`,N.fillText(Ie.bannerSub,C*.5,L+11*he),N.restore()}let qt=l.current;if(d.current==="quest"&&qt.active&&ve&&Ie.mode!=="attract"){let B=(L,Ae)=>ve.projectPlayfield(L,Ae,.6);Ie.mode==="playing"&&vp(N,qt,B,he,C,ee,Ie.time),bp(N,qt,he,C,ee,{dashCdMax:2.2,drachmas:h.current.drachmas}),p.current&&Ie.mode==="playing"&&(N.save(),N.fillStyle="rgba(4,5,10,0.45)",N.fillRect(0,0,C,ee),N.textAlign="center",N.textBaseline="middle",N.font="900 "+26*he+"px Georgia, serif",N.fillStyle="#ffe28a",N.fillText("PAUSED",C*.5,ee*.42),N.restore())}if(S.current>0&&(S.current-=1/60,N.save(),N.fillStyle=`rgba(255,244,210,${Math.min(.28,S.current*3.2)})`,N.fillRect(0,0,C,ee),N.restore()),Ie.mode==="attract"||Ie.mode==="gameover"){N.save();let B=ee*.78,L=.78+.22*Math.sin(Ie.time*5.2);N.globalAlpha=L,N.fillStyle="rgba(10, 10, 18, 0.82)",N.strokeStyle="#f0c869",N.lineWidth=1.8*he;let Ae=Math.min(C-48*he,286*he),ae=58*he;N.beginPath(),N.roundRect((C-Ae)*.5,B-ae*.5,Ae,ae,12*he),N.fill(),N.stroke(),N.textAlign="center",N.textBaseline="middle",N.fillStyle="#ffe89e",N.font=`900 ${15*he}px Georgia, serif`,N.fillText(Ie.mode==="gameover"?"TAP TO CLIMB AGAIN":d.current==="quest"?"TAP TO BEGIN THE ODYSSEY":"TAP TO CLIMB OLYMPUS",C*.5,B-10*he),N.fillStyle="#cbd6e8",N.font=`600 ${10.5*he}px "Helvetica Neue", Arial, sans-serif`,N.fillText("Left / Right = All 5 Flipper Tiers \xB7 Top = Nudge",C*.5,B+12*he),N.restore()}},Ls=N=>{let C=Math.min(.033,Math.max(.001,(N-ot)/1e3));ot=N,On(C);let ee=n.current,he={time:ee.time,activeRealm:ee.activeRealm,camY:ee.camY,balls:ee.balls,flippers:ee.flippers,bumperFlash:ee.bumperFlash,targetDown:ee.targetDown,targetFlash:ee.targetFlash,slingFlash:ee.slingFlash,checkpointArmed:ee.checkpointArmed,checkpointFlash:ee.checkpointFlash,rampFlash:ee.rampFlash,godFlash:ee.godFlash,godAttack:{level:ee.godAttack.level,phase:ee.godAttack.phase,progress:ee.godAttack.dur>0?Math.max(0,Math.min(1,1-ee.godAttack.timer/ee.godAttack.dur)):0,originX:ee.godAttack.originX,originY:ee.godAttack.originY,targetX:ee.godAttack.targetX,targetY:ee.godAttack.targetY,projX:ee.godAttack.projX,projY:ee.godAttack.projY},pegasus:ee.pegasus,plungerPull:ee.plungerPull,sisyphusPush:ee.sisyphusPush,sisyphusReturn:ee.sisyphusReturn,prometheusFlash:ee.prometheusFlash,prometheusPeck:ee.prometheusPeck,labyrinthActive:ee.labyrinthActive,labyrinthCooldown:ee.labyrinthCooldown,phalanxFlash:ee.phalanxFlash,labyrinthShield:ee.labyrinthShield,shooterWaiting:ee.balls.some(Ie=>Ie.shooter),odyssey:ee.odyssey,labyrinthSink:yn,achilles:(()=>{let Ie=l.current;return{dashing:d.current==="quest"&&Ie.dashT>0||ee.slashFreeT>0,swingSeq:ee.slashSwingSeq,slashSeq:ee.achillesSlash+(d.current==="quest"?Ie.slashSeq:0)}})(),attractorLabyrinthReady:ee.labyrinthCooldown<=0&&!ee.labyrinthActive,charonSoul:{active:ee.charonSoul.active,t:ee.charonSoul.t,x:ee.charonSoul.x,y:ee.charonSoul.y},camPreset:T.current,quest:(()=>{let Ie=l.current,dt=d.current==="quest"&&Ie.active&&ee.mode!=="attract";return{active:dt,floor:Ie.floor,gateY:Hr(Ie.floor),gateOpen:Ie.gateOpen,gateShatter:Ie.gateShatter,dashReady:Ie.dashCd<=0,fury:Ie.blessings.ares>0,enemies:dt?Ie.enemies.map(oe=>({id:oe.id,name:oe.name,x:oe.x,y:oe.y,boss:oe.boss,alive:oe.alive,flash:oe.flash,deathT:oe.deathT,bob:oe.bob,onBumper:oe.bumper>=0})):[]}})(),lightningFlash:ee.lightningFlash,realmFlash:ee.realmFlash,shakeX:ee.shakeX,shakeY:ee.shakeY};ve?.render(he,C),ve&&(globalThis.__wrathCam={...ve.camDebug}),ve&&(globalThis.__wrathCharon={...ve.v10.charonDebug,seq:{...n.current.charonSoul},banner:n.current.bannerText});{let Ie=n.current;globalThis.__wrathSlash={slashTimer:Ie.slashAnimT,cd:Ie.slashCd,cdMax:Ie.slashCdMax,swingSeq:Ie.slashSwingSeq,count:Ie.slashCount,hits:Ie.slashHits,freeT:Ie.slashFreeT,crescentVisible:Ie.slashAnimT>0}}if(Wa(),ee.labyrinthActive!==r.current&&(r.current=ee.labyrinthActive,_e(ee.labyrinthActive)),yt+=C,yt>=.08){yt=0;let Ie=ee.camY;ee.balls.length>0&&(Ie=Math.min(...ee.balls.map(oe=>oe.y)));let dt=Math.round((3200-Ie)/3200*100);{let oe=l.current,Ct=h.current,Vt=n.current,Yt=Vt.slashCdMax>0?Vt.slashCdMax:vc(d.current==="quest"?Ct.upgrades.dash:0,0),qt=Yt>0?Math.max(0,Math.min(1,1-Vt.slashCd/Yt)):1;Q(B=>{let L=p.current;return B.dashReady===Vt.slashCd<=0&&B.drachmas===Ct.drachmas&&B.floor===oe.floor&&B.phase===oe.phase&&B.mode===ee.mode&&Math.abs(B.dashFrac-qt)<.02&&B.bestFloor===Ct.bestFloor?B:{...B,drachmas:Ct.drachmas,floor:oe.floor,phase:oe.phase,mode:ee.mode,dashFrac:qt,dashReady:Vt.slashCd<=0,bestFloor:Ct.bestFloor}}),d.current==="quest"&&oe.phase==="blessing"&&Z(B=>B||!0)}re({score:ee.score,best:ee.best,ballNum:ee.ballNum,maxBalls:ee.maxBalls,realm:ee.activeRealm,altitude:dt,pegasusCharge:ee.pegasus.charge,pegasusActive:ee.pegasus.active,summits:ee.summits,mult:ee.mult,mode:ee.mode,tilted:ee.tilted,sound:a.current.enabled})}Rt=requestAnimationFrame(Ls)};return Rt=requestAnimationFrame(Ls),()=>{cancelAnimationFrame(Rt),xe.disconnect(),ve?.dispose(),s.current=null}},[ke,we,Ze,Pe]),(0,We.jsxs)("div",{style:{display:"flex",flexDirection:"column",width:"100%",height:"100%",background:"#07070d",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},children:[x!=="quest"&&(0,We.jsx)(PM,{hud:Ne,onStart:ut,onSound:pt,questMode:x,onMode:$,onUpgrades:le,onPause:me,paused:U,drachmas:Y.drachmas,camPreset:b,onCam:v}),(0,We.jsxs)("div",{ref:i,style:{flex:1,minHeight:0,position:"relative",overflow:"hidden",touchAction:"none",WebkitUserSelect:"none",userSelect:"none",WebkitTouchCallout:"none"},onPointerDown:at,onPointerUp:xt,onPointerCancel:xt,onLostPointerCapture:xt,onContextMenu:I=>I.preventDefault(),children:[(0,We.jsx)("canvas",{ref:e,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",touchAction:"none"}}),(0,We.jsx)("canvas",{ref:t,style:{position:"absolute",inset:0,display:"block",width:"100%",height:"100%",pointerEvents:"none",touchAction:"none"}}),E.clip&&(0,We.jsxs)("div",{"data-v15":"story-banner","data-v15-clip":E.clip,"data-v15-visible":E.visible?"1":"0","aria-live":"polite",style:{position:"absolute",left:"50%",top:x==="quest"?96:"27%",transform:"translateX(-50%)",width:"min(86%, 330px)",zIndex:24,pointerEvents:"none",boxSizing:"border-box",padding:"7px 12px 8px",borderRadius:10,background:"linear-gradient(180deg, rgba(10,9,18,0.80), rgba(6,6,12,0.70))",border:"1px solid rgba(222,180,86,0.85)",boxShadow:"0 0 0 1px rgba(0,0,0,0.45), 0 4px 14px rgba(0,0,0,0.45), inset 0 0 18px rgba(212,170,79,0.10)",textAlign:"center",opacity:E.visible?1:0,transition:"opacity 0.55s ease",animation:"wrathStoryIn 0.28s ease-out"},children:[(0,We.jsx)("style",{children:"@keyframes wrathStoryIn{from{opacity:0;transform:translateX(-50%) translateY(-6px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}"}),(0,We.jsx)("div",{"data-v15":"story-speaker",style:{font:'900 11px/1.2 "Helvetica Neue", Arial, sans-serif',letterSpacing:1.4,color:"#ffd76a",textShadow:"0 1px 2px #000"},children:E.speaker}),(0,We.jsx)("div",{"data-v15":"story-quote",style:{marginTop:3,font:'italic 600 13.5px/1.3 Georgia, "Times New Roman", serif',color:"#ffffff",textShadow:"0 1px 3px #000"},children:E.quote})]},E.seq),x==="quest"&&(0,We.jsxs)("div",{"data-v14":"quest-hud",style:{position:"absolute",top:6,left:0,right:0,display:"flex",justifyContent:"center",alignItems:"center",gap:4,zIndex:26,pointerEvents:"none"},children:[(0,We.jsx)("div",{"data-v13":"mode-toggle",onPointerDown:I=>I.stopPropagation(),style:{pointerEvents:"auto",display:"flex",height:24,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",overflow:"hidden",background:"rgba(10,11,18,0.72)",backdropFilter:"blur(3px)"},children:["quest","classic"].map(I=>(0,We.jsx)("button",{type:"button","data-v13-mode":I,onClick:()=>$(I),style:{border:"none",padding:"0 7px",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",color:x===I?"#1a1206":"#d9c28a",background:x===I?"linear-gradient(180deg, #ffe28a, #d9a53a)":"transparent"},children:I==="quest"?"QUEST":"CLASSIC"},I))}),(0,We.jsxs)("button",{type:"button","data-v14":"cam","data-v14-cam":b,onPointerDown:I=>I.stopPropagation(),onClick:v,style:{pointerEvents:"auto",height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.4,cursor:"pointer",whiteSpace:"nowrap"},children:["CAM ",b.toUpperCase()]})]}),x==="quest"&&(0,We.jsxs)("div",{"data-v14":"quest-right",onPointerDown:I=>I.stopPropagation(),style:{position:"absolute",top:6,right:6,display:"flex",alignItems:"center",gap:4,zIndex:26},children:[(0,We.jsxs)("button",{type:"button","data-v13":"upgrades-btn",onClick:le,style:{height:24,padding:"0 7px",borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#ffd75e",font:'800 10.5px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer",whiteSpace:"nowrap"},children:["\u25C9",Y.drachmas]}),Ne.mode==="playing"&&(0,We.jsx)("button",{type:"button","data-v13":"pause-btn",onClick:me,style:{height:24,width:26,padding:0,borderRadius:999,border:"1px solid rgba(201,162,74,0.85)",background:"rgba(10,11,18,0.72)",color:"#f6db8d",font:'800 10px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:U?"\u25B6":"\u275A\u275A"})]}),Ne.mode==="playing"&&(0,We.jsxs)("button",{type:"button","data-v13":"dash","data-v18":"slash","aria-label":"Sword Slash",onPointerDown:I=>{I.preventDefault(),I.stopPropagation(),q()},onTouchStart:I=>{I.stopPropagation()},style:{position:"absolute",left:"50%",bottom:"calc(10px + env(safe-area-inset-bottom))",transform:"translateX(-50%)",width:78,height:78,borderRadius:"50%",border:Y.dashReady?"2.5px solid #ffe28a":"2.5px solid #8a7440",background:Y.dashReady?"radial-gradient(circle at 50% 32%, #ff8a4a 0%, #c8321e 42%, #5e1208 100%)":"radial-gradient(circle at 50% 32%, #4a3a36 0%, #2a2220 60%, #15100f 100%)",color:Y.dashReady?"#fff4d0":"#a89a72",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,boxShadow:Y.dashReady?"0 0 18px rgba(255,120,60,0.8), inset 0 0 0 2px rgba(255,230,160,0.35)":"0 2px 8px rgba(0,0,0,0.6)",zIndex:20,touchAction:"none",cursor:"pointer",padding:0},children:[(0,We.jsxs)("svg",{viewBox:"0 0 78 78",style:{position:"absolute",inset:-2,width:82,height:82,pointerEvents:"none",transform:"rotate(-90deg)"},children:[(0,We.jsx)("circle",{cx:"39",cy:"39",r:"35",fill:"none",stroke:"rgba(0,0,0,0.45)",strokeWidth:"4.5"}),(0,We.jsx)("circle",{cx:"39",cy:"39",r:"35",fill:"none",stroke:Y.dashReady?"#fff6c8":"#ffd75e",strokeWidth:"4.5",strokeLinecap:"round",strokeDasharray:2*Math.PI*35,strokeDashoffset:2*Math.PI*35*(1-Y.dashFrac)})]}),(0,We.jsxs)("svg",{viewBox:"0 0 32 32",style:{position:"relative",display:"block",width:30,height:30,margin:"0 auto",pointerEvents:"none",filter:"drop-shadow(0 1px 1px rgba(0,0,0,0.6))"},children:[(0,We.jsx)("path",{d:"M16 1.5 L19 6 L18.2 19 L13.8 19 L13 6 Z",fill:Y.dashReady?"#fff1b8":"#9a8a62",stroke:"#5a3408",strokeWidth:"0.8"}),(0,We.jsx)("path",{d:"M16 3.5 L16 18.5",stroke:"#c98a2a",strokeWidth:"0.9"}),(0,We.jsx)("rect",{x:"8.5",y:"19",width:"15",height:"2.8",rx:"1.2",fill:Y.dashReady?"#ffd75e":"#8a7440",stroke:"#5a3408",strokeWidth:"0.7"}),(0,We.jsx)("rect",{x:"14.6",y:"21.6",width:"2.8",height:"6",rx:"1",fill:"#6b3d14"}),(0,We.jsx)("circle",{cx:"16",cy:"28.8",r:"2",fill:Y.dashReady?"#ffd75e":"#8a7440",stroke:"#5a3408",strokeWidth:"0.7"})]}),(0,We.jsx)("span",{style:{position:"relative",display:"block",marginTop:1,textShadow:"0 1px 2px rgba(0,0,0,0.7)"},children:"SLASH"})]}),x==="quest"&&(Ne.mode==="attract"||Ne.mode==="gameover")&&!W&&(0,We.jsxs)("div",{"data-v13":"start-menu",onPointerDown:I=>I.stopPropagation(),style:{position:"absolute",left:"50%",top:"calc(50% - 118px)",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,zIndex:22,width:280},children:[(0,We.jsx)("div",{style:{font:"900 20px/1.1 Georgia, serif",letterSpacing:1.5,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"ODYSSEY QUEST"}),(0,We.jsxs)("div",{style:{font:'700 11px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e8dcc0",textAlign:"center",textShadow:"0 1px 3px #000"},children:["10 floors \xB7 Hades \u2192 Zeus \xB7 Best floor ",Y.bestFloor,"/10"]}),(0,We.jsxs)("div",{style:{display:"flex",gap:8},children:[(0,We.jsx)("button",{type:"button","data-v13":"start-quest",onClick:()=>ut(),style:{height:36,padding:"0 18px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:Ne.mode==="gameover"?"NEW RUN":"START QUEST"}),(0,We.jsxs)("button",{type:"button","data-v13":"start-upgrades",onClick:()=>le(),style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.6,cursor:"pointer"},children:["UPGRADES \u25C9",Y.drachmas]})]})]}),U&&Ne.mode==="playing"&&!W&&(0,We.jsxs)("div",{"data-v13":"pause-menu",onPointerDown:I=>I.stopPropagation(),style:{position:"absolute",left:"50%",top:"52%",transform:"translate(-50%,-50%)",display:"flex",gap:8,zIndex:24},children:[(0,We.jsx)("button",{type:"button",onClick:me,style:{height:36,padding:"0 16px",borderRadius:999,border:"1.5px solid #ffe28a",background:"linear-gradient(180deg, #ffe28a, #d99a2b)",color:"#2a1600",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"RESUME"}),x==="quest"&&(0,We.jsx)("button",{type:"button",onClick:le,style:{height:36,padding:"0 14px",borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#ffd75e",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:"pointer"},children:"UPGRADES"})]}),G&&x==="quest"&&(0,We.jsxs)("div",{"data-v13":"blessings","data-grok-keep-colors":"",onPointerDown:I=>I.stopPropagation(),style:{position:"absolute",inset:0,zIndex:30,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12,background:"rgba(4,5,12,0.72)",padding:"0 10px"},children:[(0,We.jsx)("div",{style:{font:"900 19px/1.1 Georgia, serif",letterSpacing:1.2,color:"#ffe9a8",textShadow:"0 2px 0 #6b4408, 0 0 14px rgba(255,200,80,0.6)",textAlign:"center"},children:"CHOOSE A GOD BLESSING"}),(0,We.jsxs)("div",{style:{font:'700 11px/1 "Helvetica Neue", Arial, sans-serif',color:"#d8ccb0"},children:["Floor ",l.current.floor," cleared \xB7 tap a card to climb on"]}),(0,We.jsx)("div",{style:{display:"flex",gap:8,width:"100%",justifyContent:"center"},children:P.map(I=>{let fe=Ec.find(ve=>ve.id===I),Re=l.current.blessings[I];return(0,We.jsxs)("button",{type:"button","data-v13-blessing":I,onClick:()=>Te(I),style:{flex:"1 1 0",maxWidth:118,minHeight:190,borderRadius:14,border:"2px solid "+fe.color,background:"linear-gradient(180deg, #23263a 0%, #12131f 60%, #0a0a12 100%)",boxShadow:"0 0 16px "+fe.color+"66, inset 0 0 0 1px rgba(255,255,255,0.06)",color:"#f4ebd0",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-start",gap:6,padding:"12px 6px 10px",cursor:"pointer",touchAction:"manipulation"},children:[(0,We.jsx)("span",{style:{fontSize:34,lineHeight:1},children:fe.icon}),(0,We.jsx)("span",{style:{font:'900 11px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:1,color:fe.color},children:fe.god}),(0,We.jsx)("span",{style:{font:"900 13px/1.15 Georgia, serif",color:"#fff3c4",textAlign:"center"},children:fe.name}),(0,We.jsx)("span",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#e4dcc8",textAlign:"center"},children:fe.desc}),Re>0&&(0,We.jsxs)("span",{style:{font:'800 9.5px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["OWNED x",Re]})]},I)})})]}),W&&(0,We.jsx)("div",{"data-v13":"upgrades","data-grok-keep-colors":"",onPointerDown:I=>I.stopPropagation(),style:{position:"absolute",inset:0,zIndex:40,background:"rgba(4,5,12,0.78)",display:"flex",alignItems:"center",justifyContent:"center",padding:12},children:(0,We.jsxs)("div",{style:{width:"100%",maxWidth:350,borderRadius:16,border:"2px solid #d4aa4f",background:"linear-gradient(180deg, #1c1a26, #0c0c14)",padding:"14px 12px 12px",boxShadow:"0 0 24px rgba(255,200,80,0.25)"},children:[(0,We.jsxs)("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10},children:[(0,We.jsx)("span",{style:{font:"900 18px/1 Georgia, serif",color:"#ffe9a8",letterSpacing:1},children:"OLYMPIAN UPGRADES"}),(0,We.jsxs)("span",{"data-v13":"upgrade-balance",style:{font:'900 14px/1 "Helvetica Neue", Arial, sans-serif',color:"#ffd75e"},children:["\u25C9 ",Y.drachmas]})]}),yc.map(I=>{let fe=Y.upgrades[I.id],Re=fu(I.id,fe),ve=Re!==null&&Y.drachmas>=Re;return(0,We.jsxs)("div",{"data-v13-upgrade":I.id,style:{display:"flex",alignItems:"center",gap:8,padding:"8px 6px",borderTop:"1px solid rgba(212,170,79,0.25)"},children:[(0,We.jsx)("span",{style:{fontSize:22,width:28,textAlign:"center"},children:I.icon}),(0,We.jsxs)("div",{style:{flex:1,minWidth:0},children:[(0,We.jsxs)("div",{style:{font:'900 13px/1.2 "Helvetica Neue", Arial, sans-serif',color:"#fff3c4"},children:[I.name," ",(0,We.jsxs)("span",{style:{color:"#d9c28a",fontWeight:700},children:["Lv ",fe,"/",I.max]})]}),(0,We.jsx)("div",{style:{font:'600 10.5px/1.3 "Helvetica Neue", Arial, sans-serif',color:"#cfc6b0"},children:I.desc(fe)})]}),(0,We.jsx)("button",{type:"button","data-v13-buy":I.id,onClick:()=>te(I.id),disabled:!ve,style:{minWidth:70,height:32,borderRadius:999,border:"1.5px solid "+(ve?"#ffe28a":"#5a5340"),background:ve?"linear-gradient(180deg, #ffe28a, #d99a2b)":"#1a1a20",color:ve?"#2a1600":"#8a8068",font:'900 12px/1 "Helvetica Neue", Arial, sans-serif',cursor:ve?"pointer":"default"},children:Re===null?"MAX":"\u25C9 "+Re})]},I.id)}),(0,We.jsx)("button",{type:"button","data-v13":"upgrades-close",onClick:ue,style:{marginTop:10,width:"100%",height:36,borderRadius:999,border:"1.5px solid #c9a24a",background:"linear-gradient(180deg, #34373f, #111217)",color:"#f6db8d",font:'900 13px/1 "Helvetica Neue", Arial, sans-serif',letterSpacing:.8,cursor:"pointer"},children:"CLOSE"})]})})]}),de&&(0,We.jsx)(wp,{onExit:tt})]})}export{IM as default};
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
