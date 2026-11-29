from pathlib import Path
import json
r=Path(__file__).resolve().parent.parent
stock='https://framerusercontent.com/images/n02LTsocXNMxjofz8dVywrqBs8U.webp'
photos=['https://framerusercontent.com/images/Axx4xQCgJbheuzEdePCx3XzMhIY.webp','https://framerusercontent.com/images/2xKjEUG0XLNiWVBLuJiI9jDY8.webp','https://framerusercontent.com/images/yTwiBvnGcKfezL65yfJvKuUoNY.webp','https://framerusercontent.com/images/kWlMQE7lpmZlpX8BQzdKArDuj8o.webp']
s=(r/'components/ui/food-hero.tsx').read_text(encoding='utf-8').replace("import * as React from 'react'","import * as React from 'react'\nimport {addPropertyControls,ControlType} from 'framer'")
for a,b in [('/images/stock-samosas-1280.webp',stock),('/images/2_ingredient_dosa_batter.webp',photos[3]),('/images/mirchi-bajji-mirapakaya-bajji-swasthi.webp',photos[1]),('/images/fresh-curd-dairy-product.webp',photos[2])]:s=s.replace(a,b)
s+='\naddPropertyControls(FoodHero,{products:{type:ControlType.Array,title:"Foods",control:{type:ControlType.Object,controls:{name:{type:ControlType.String},word:{type:ControlType.String},image:{type:ControlType.String,title:"Photo URL"},color:{type:ControlType.Color},detail:{type:ControlType.String}}},defaultValue:defaults}})\n'
(r/'framer/FoodHero.tsx').write_text(s,encoding='utf-8')
p=r/'framer/ProductBrowser.tsx';s=p.read_text(encoding='utf-8')
for a,b in [("color:'#293d29'","color:'#ece4da'"),("#d5dccd","#615d58"),("#c1ccb5","#615d58"),("filter===c?'#293d29':'transparent'","filter===c?'#f59371':'transparent'"),("filter===c?'#fff':'#293d29'","filter===c?'#1a191b':'#ece4da'"),("height:mobile?190:285","height:mobile?165:245"),("background:'#eff1e8'","background:'#ece4da'"),("borderRadius:8","borderRadius:0"),("color:'#5b6b4f'","color:'#c0b8b0'"),("fontSize:mobile?10:12","fontSize:12"),("fontFamily:'Manrope,sans-serif'","fontFamily:'Work Sans,Manrope,sans-serif'")]:s=s.replace(a,b)
# Keep category lettering dark on paper image surfaces.
s=s.replace("top:16,left:16,fontSize:9","top:16,left:16,color:'#1a191b',fontSize:10").replace("background:'#fafbf6'","background:'#f59371',color:'#1a191b'")
p.write_text(s,encoding='utf-8')
bundle={'hero':(r/'framer/FoodHero.tsx').read_text(encoding='utf-8'),'editorial':(r/'framer/EditorialMotion.tsx').read_text(encoding='utf-8'),'kinetic':(r/'framer/KineticText.tsx').read_text(encoding='utf-8'),'product':s,'scenes':json.loads((r/'src/editorial-scenes.json').read_text()),'photos':photos,'stock':stock}
(r/'framer/bundle.json').write_text(json.dumps(bundle),encoding='utf-8')
