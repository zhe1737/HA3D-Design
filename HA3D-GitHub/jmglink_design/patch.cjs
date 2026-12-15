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
patch(schema+"topology.js",[["ceilingMaterialId: match?.ceilingMaterialId,","yuDesign:match?.yuDesign,ceilingMaterialId: match?.ceilingMaterialId,"]])
const wall='t.jsxs("label",{children:[t.jsx("span",{children:s("墙面颜色")})',room='t.jsx("h3",{children:s("房间信息")})',dev='J&&t.jsx(Vl,{compact:!0,entity:J})'
patch(root+"FloorplanEditor-CkCMAbzt.js",[
 ['children:s("正视")})','children:s("正视")}),t.jsx(YuToggle,{})'],
 [wall,'yuMenu(R,"walls","牆面材質",[...yuPairs("清水模 粗水泥 微水泥 模板混凝土","象牙 暖灰 冷灰 灰褐 石灰 深灰 墨黑 砂岩"),...yuPairs("直紋木板 橫紋木板 木格柵 寬窄拼木",yuWood)],T),'+wall],
 [room,room+',yuMenu(se,"rooms","天花板樣式",yuPairs("平頂 縱向格柵 橫向格柵 方格天花",yuWood),T)'],
 ["ceilingMaterialId:b==null","yuDesign:b?.yuDesign,ceilingMaterialId:b==null"],
 [dev,'(M.kind==="light"||M.modelId?.startsWith("switch.light."))&&!M.modelId?.endsWith(".strip")&&yuMenu(M,"devices","燈具外型",yuPairs("圓筒吸頂 方形吸頂 吊鐘燈 球形吊燈 線型燈 軌道燈 環形吊燈 雙頭筒燈","霧黑 白瓷 黃銅 銀灰"),T),M.kind==="climate"&&(oe?.id??M.modelId??"climate.wall_ac")==="climate.wall_ac"&&yuMenu(M,"devices","冷氣導風板",yuPairs("自動擺動","霧黑 白瓷 黃銅 銀灰"),T),'+dev]
],"editor.txt")
patch(root+"AppSelect-BgziHk7R.js",[
 ['color:j.wallColor,transparent:j.wallOpacity','map:s.yuDesign?yuTexture(s.yuDesign):null,color:s.yuDesign?"white":j.wallColor,transparent:j.wallOpacity'],
 ['color:a?j.wallColor:o,roughness:g','map:s.yuDesign?yuTexture(s.yuDesign):null,color:s.yuDesign?"white":a?j.wallColor:o,roughness:g'],
 ['opacity:a?Math.max(.18,j.wallOpacity','opacity:s.yuDesign&&!a?.84:a?Math.max(.18,j.wallOpacity'],
 ['l&&Be&&e.jsx(ls,','E.yuDesign?e.jsx(yuRoof,{room:E,height:t.height}):null,l&&Be&&e.jsx(ls,'],
 ['children:P?e.jsx(nr,{modelId:I','children:P&&s.yuDesign&&I!=="light.strip"?e.jsx(yuLamp,{id:s.yuDesign,look:T,offline:y}):P?e.jsx(nr,{modelId:I'],
 ['kind:s.kind,modelId:O.id,bodyColor:N','kind:s.kind,yuID:s.yuDesign,modelId:O.id,bodyColor:N'],
 ['function ti({kind:t,modelId:s','function ti({yuID,kind:t,modelId:s'],
 ['x&&e.jsx(Ua,{color:S})','yuID&&e.jsx(yuFlap,{active:x,id:yuID}),x&&e.jsx(Ua,{color:S})']
],"render.txt")
