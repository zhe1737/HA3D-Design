const fs=require("fs"),path=require("path"),root="apps/web/dist/assets/",schema="packages/schema/dist/";
function patch(file,entries,append){
 let src=fs.readFileSync(file,"utf8")
 for(const [a,b] of entries){
 if(src.split(a).length!==2)throw Error("Expected JMGLink 0.1.7: "+a)
 src=src.replace(a,()=>b)
 }
 if(append)src+="\n"+fs.readFileSync(path.join(__dirname,append),"utf8")
 fs.writeFileSync(file,src)
}
patch(schema+"index.js",["device","room","wall"].map(x=>["id: text("+x+".id,", "...(Number.isInteger("+x+".yuDesign)&&"+x+".yuDesign>0&&"+x+".yuDesign<="+(x==="wall"?64:32)+"?{yuDesign:"+x+".yuDesign}:{}),id: text("+x+".id,"]))
patch(schema+"index.js",[['id: text(device.id,','...(Number.isInteger(device.yuCase)&&device.yuCase>=1&&device.yuCase<=12?{yuCase:device.yuCase}:{}),...(Number.isInteger(device.yuWind)&&device.yuWind>=1&&device.yuWind<=3?{yuWind:device.yuWind}:{}),id: text(device.id,']])
patch(schema+"topology.js",[["ceilingMaterialId: match?.ceilingMaterialId,","yuDesign:match?.yuDesign,ceilingMaterialId: match?.ceilingMaterialId,"]])
const wall='t.jsxs("label",{children:[t.jsx("span",{children:s("墙面颜色")})',room='t.jsx("h3",{children:s("房间信息")})',dev='J&&t.jsx(Vl,{compact:!0,entity:J})'
patch(root+"FloorplanEditor-CkCMAbzt.js",[
 ['children:s("正视")})','children:s("正视")}),t.jsx(YuToggle,{})'],
 [wall,'yuWallPicker(R,T,pa,Wa,"牆面材質",[...yuPairs("清水模 粗水泥 微水泥 模板混凝土","象牙 暖灰 冷灰 灰褐 石灰 深灰 墨黑 砂岩"),...yuPairs("直紋木板 橫紋木板 木格柵 寬窄拼木",yuWood)]),'+wall],
 [room,room+',yuMenu(se,"rooms","天花板樣式",yuPairs("平頂 縱向格柵 橫向格柵 方格天花",yuWood),T)'],
 ["ceilingMaterialId:b==null","yuDesign:b?.yuDesign,ceilingMaterialId:b==null"],
 [dev,'(M.kind==="light"||M.modelId?.startsWith("switch.light."))&&!M.modelId?.endsWith(".strip")&&yuMenu(M,"devices","燈具外型",yuPairs("圓筒吸頂 方形吸頂 吊鐘燈 球形吊燈 線型燈 軌道燈 環形吊燈 雙頭筒燈","霧黑 白瓷 黃銅 銀灰"),T),M.kind==="climate"&&(oe?.id??M.modelId??"climate.wall_ac")==="climate.wall_ac"&&t.jsxs("div",{className:"property-section",children:[t.jsx("h3",{children:"冷氣外觀與氣流 · 0.1.7.6"}),yuMenu(M,"devices","冷氣外觀",yuPairs("圓弧薄型 直角金屬 木紋格柵 雙出風口","雪白 石墨黑 香檳金"),T,"yuCase","原版機身"),yuMenu(M,"devices","風量動畫",["小","中","大"],T,"yuWind","跟隨 HA（預設中）"),yuMenu(M,"devices","冷氣導風板",yuPairs("自動擺動","霧黑 白瓷 黃銅 銀灰"),T,"yuDesign","原色擺葉"),t.jsx("small",{children:"開機持續送風，關機停止。動畫設定不會變更實機風速。"})]}),'+dev]
],"editor.txt")
patch(root+"AppSelect-BgziHk7R.js",[
 ['color:j.wallColor,transparent:j.wallOpacity','map:s.yuDesign?yuTexture(s.yuDesign):null,color:s.yuDesign?yuHue(s):o,transparent:j.wallOpacity'],
 ['color:a?j.wallColor:o,roughness:g','map:s.yuDesign?yuTexture(s.yuDesign):null,color:s.yuDesign?yuHue(s):o,roughness:g'],
 ['opacity:a?Math.max(.18,j.wallOpacity','opacity:yuDecorated(s)?(a?.91:.86):a?Math.max(.18,j.wallOpacity'],
 ['l&&Be&&e.jsx(ls,','E.yuDesign?e.jsx(yuRoof,{room:E,height:t.height}):null,l&&Be&&e.jsx(ls,'],
 ['children:P?e.jsx(nr,{modelId:I','children:P&&s.yuDesign&&I!=="light.strip"?e.jsx(yuLamp,{id:s.yuDesign,look:T,offline:y}):P?e.jsx(nr,{modelId:I'],
 ['kind:s.kind,modelId:O.id,bodyColor:N','kind:s.kind,yuCase:s.yuCase,yuWind:s.yuWind,yuID:s.yuDesign,modelId:O.id,bodyColor:N'],
 ['function ti({kind:t,modelId:s','function ti({yuCase,yuWind,yuID,kind:t,modelId:s'],
 ['if(s==="climate.wall_ac"){const x=Pt(h,p==null?void 0:p.attributes.hvac_action,a),','if(s==="climate.wall_ac"){const x=yuRunning(h,a,p),'],
 ['e.jsx(V,{args:[.54,.22,.18],radius:.055','yuCase?e.jsx(YuCase,{id:yuCase}):e.jsx(V,{args:[.54,.22,.18],radius:.055'],
 ['x&&e.jsx(Ua,{color:S})','e.jsx(yuFlap,{active:x,id:yuID||2}),x&&e.jsx(YuWind,{level:yuLevel(yuWind,p),color:h==="heat"?"#ff9944":h==="fan_only"?"#acfad6":"#37bfff"})']
],"render.txt")
patch(schema+"index.js",[
 ['"squat_toilet", "gas_stove"]','"squat_toilet", "gas_stove", "yu_screen", "yu_tv", "yu_chair", "yu_slat"]'],
 ['const size = fallbackSize[kind];','const size = kind==="yu_slat"?{width:2.4,depth:.05,height:.1}:kind==="yu_chair"?{width:.5,depth:.54,height:.88}:kind==="yu_tv"?{width:1.44,depth:.25,height:.9}:kind==="yu_screen"?{width:1.2,depth:0.2,height:2.4}:fallbackSize[kind];'],
 ['id: text(source.id, `furniture-','...(Number.isInteger(source.yuForm)&&source.yuForm>0&&source.yuForm<=(["yu_screen","yu_chair"].includes(kind)?5:4)?{yuForm:source.yuForm}:{}),...(typeof source.yuTint==="string"&&/^#[0-9a-fA-F]{6}$/.test(source.yuTint)?{yuTint:source.yuTint}:{}),id: text(source.id, `furniture-']
])
const heading='t.jsx("h3",{children:s("尺寸与位置")}),[0,1,2].map'
patch(root+"FloorplanEditor-CkCMAbzt.js",[
 ['gas_stove:{get label()', 'yu_slat:{label:"天花格柵 · 單支",width:2.4,depth:.05,height:.1},yu_tv:{label:"電視 · LINYAO",width:1.44,depth:.25,height:.9},yu_chair:{label:"椅子",width:.5,depth:.54,height:.88},yu_screen:{label:"格柵隔屏",width:1.2,depth:.2,height:2.4},gas_stove:{get label()'],
 ['Xr=Object.keys(Nt).filter(n=>!yd.has(n))','Xr=["yu_slat","yu_tv","yu_chair","yu_screen",...Object.keys(Nt).filter(n=>!n.startsWith("yu_"))]'],
 ['function so({kind:n}){','function so({kind:n}){if(["yu_tv","yu_chair"].includes(n))return t.jsx("span",{style:{fontSize:26},children:n==="yu_tv"?"📺":"🪑"});if(n==="yu_slat"||n==="yu_screen")return t.jsx("span",{style:{display:"block",width:36,height:35,border:"2px solid #865f3b",background:"repeating-linear-gradient(90deg,#bd9064 0 3px,transparent 3px 6px)"}});'],
 [heading,'yuFurnitureUI(B,T,N.height),'+heading],
 ['className:`furniture-footprint','style:e.yuTint&&!i?{fill:e.yuTint,fillOpacity:.67}:void 0,className:`furniture-footprint'],
 ['e.kind==="sofa"&&t.jsx("path",{d:', 'e.kind==="yu_screen"&&Array.from({length:10},(_,n)=>t.jsx("line",{x1:(n-4.5)*e.width/10,x2:(n-4.5)*e.width/10,y1:-e.depth*.45,y2:e.depth*.45,stroke:e.yuTint||"#966a41",strokeWidth:.035},n)),e.kind==="sofa"&&t.jsx("path",{d:']
],"furniture-ui.txt")
patch(root+"AppSelect-BgziHk7R.js",[
 ['if(ta(s.kind))','if(ta(s.kind)||["yu_slat","yu_screen","yu_tv","yu_chair"].includes(s.kind))'],
 ['children:e.jsx(sa,{item:s,night:o===','children:s.yuForm||["yu_slat","yu_screen","yu_tv","yu_chair"].includes(s.kind)?e.jsx(YuFurniture,{item:s}):e.jsx(sa,{item:s,night:o==='],
 ['}=ea(o,s),y=', '}=yuColors(ea(o,s),t.yuTint),y=']
],"furniture-3d.txt")

patch(root+"AppSelect-BgziHk7R.js",[
 ['j(n?.42:.18)]}),e.jsx(V,{position:[0,-.08,0]','j(n?.42:.18)]}),e.jsx(YuPanel,{width:.47,height:.24,y:.12,z:.033,on:!a&&["on","playing","paused","idle","buffering"].includes(h)}),e.jsx(V,{position:[0,-.08,0]']
])
patch(root+"index--xavvunf.js",[
 ['s&&h==="home"&&a.jsx(Pt,{project:s,entities:B','s&&h==="home"&&a.jsx(YuStorm,{items:B,online:n?.connected&&!n?.mock}),s&&h==="home"&&a.jsx(Pt,{project:s,entities:B']
],"storm.txt")
patch(schema+"index.js",[
 ['id: text(wall.id,','...(typeof wall.yuTint==="string"&&/^#[0-9a-fA-F]{6}$/.test(wall.yuTint)?{yuTint:wall.yuTint}:{}),id: text(wall.id,'],
 ['depth: finite(source.depth, size.depth, 0.2, 20)','depth: finite(source.depth, size.depth, kind==="yu_slat"?.01:.2, 20)'],
 ['height: finite(source.height, size.height, 0.1, 12)','height: finite(source.height, size.height, kind==="yu_slat"?.01:.1, 12)']
])
patch(root+"AppSelect-BgziHk7R.js",[
 ['l&&e.jsx(Oa,{walls:N','l&&e.jsx(YuPlainWalls,{walls:N'],
 ['!a&&e.jsxs("mesh",{position:[0,0,-y/2]','(!a||yuDecorated(s))&&e.jsxs("mesh",{position:[0,0,-y/2]'],
 ['color:ua(s,E.materialId,"#f3f1ed")','color:E.yuTint||ua(s,E.materialId,"#f3f1ed")'],
 ['entities:o},E.id)),t.furniture.map','entities:o},E.id+"-"+(E.yuDesign||0))),t.furniture.map'],
 ['scale:[1,r?os(s.height):1,1],children:s.yuForm','scale:[1,r&&s.kind!=="yu_slat"?os(s.height):1,1],children:s.yuForm']
])
patch(root+"FloorplanEditor-CkCMAbzt.js",[
 ['kind:ds,floorId:N.id','kind:ds,...(ds==="yu_slat"?{elevation:Math.max(0,N.height-p.height),yuTint:"#be8654"}:{}),floorId:N.id'],
 ['{...m,materialId:a}', '{...m,materialId:a,yuTint:e}'],
 ['value:Wa,onChange:e=>ml','value:yuWallColor(R,Wa),onChange:e=>ml'],
 ['children:Wa.toUpperCase()', 'children:yuWallColor(R,Wa).toUpperCase()'],
 ['className:`wall-line ${e.transparent?', 'style:yuWallStyle(e,H,i),className:`wall-line ${e.transparent?'],
 ['lt=Math.max(.2,et?Vs(Math.abs(vt)','lt=Math.max(E.kind==="yu_slat"?.01:.2,et?Vs(Math.abs(vt)'],
 ['a.height*e.scale[1],a.height,.1,12),depth:be(a.depth*e.scale[2],a.depth,.2,20)','a.height*e.scale[1],a.height,a.kind==="yu_slat"?.01:.1,12),depth:be(a.depth*e.scale[2],a.depth,a.kind==="yu_slat"?.01:.2,20)'],
 ['["width","depth","height"].map(e=>t.jsxs("label",{children:[t.jsx("span",{children:{width:s("宽度"),depth:s("深度"),height:s("高度")}[e]})','(B.kind==="yu_slat"?[]:["width","depth","height"]).map(e=>t.jsxs("label",{children:[t.jsx("span",{children:{width:s("宽度"),depth:s("深度"),height:s("高度")}[e]})']
])
patch(schema+"index.js",[
 ["id: text(wall.id,",`...(wall.yuEdge===1||wall.yuEdge===2?{yuEdge:wall.yuEdge,yuRadius:finite(wall.yuRadius,25,1,500),yuEnds:Number.isInteger(wall.yuEnds)&&wall.yuEnds>0&&wall.yuEnds<8?wall.yuEnds:7}:{}),...(Number.isInteger(wall.yuGlass)&&wall.yuGlass>=1&&wall.yuGlass<=4?{yuGlass:wall.yuGlass,yuOpacity:finite(wall.yuOpacity,55,30,90)}:{}),id: text(wall.id,`]
])
patch(root+"AppSelect-BgziHk7R.js",[
 ['e.jsx("extrudeGeometry",{args:[M,a?', 's.yuEdge?e.jsx(YuEdgeMesh,{wall:s,len:p,thick:y,high:n,holes:m}):e.jsx("extrudeGeometry",{args:[M,a?'],
 ['P?e.jsx("meshToonMaterial",{map:s.yuDesign?', 's.yuGlass?e.jsx(YuGlassMaterial,{wall:s}):P?e.jsx("meshToonMaterial",{map:s.yuDesign?'],
 ['color:C,threshold:P?18:g?28:a?26:35,opacity:T','color:s.yuGlass?"#266677":C,threshold:s.yuGlass?24:P?18:g?28:a?26:35,opacity:s.yuGlass?.87:T'],
 ['!a&&L.map((x,S)=>','!a&&!s.yuGlass&&!(s.yuEdge&&(s.yuEnds&3))&&L.map((x,S)=>'],
 ['E.id+"-"+(E.yuDesign||0)', 'E.id+"-"+(E.yuDesign||0)+"-"+(E.yuGlass||0)+"-"+(E.yuEdge?JSON.stringify([E.yuEdge,E.yuRadius,E.yuEnds,E.start,E.end,E.thickness,A(E),G.get(E.id)]):"")']
])
// Keep updated editor chunks distinct from cached files of older Design builds.
const names=["AppSelect-BgziHk7R.js","FloorplanEditor-CkCMAbzt.js","index--xavvunf.js","HomeView-CJUta1Sa.js"]
const dir="apps/web/dist/"
for(const f of ["index.html",...fs.readdirSync(root).filter(f=>f.endsWith(".js")).map(f=>"assets/"+f)]){
 const before=fs.readFileSync(dir+f,"utf8")
 let after=before
 for(const n of names)after=after.replaceAll(n,n.replace(".js","-design176.js"))
 if(before!==after)fs.writeFileSync(dir+f,after)
}
for(const n of names)fs.renameSync(root+n,root+n.replace(".js","-design176.js"))
