from pathlib import Path
r=Path(__file__).resolve().parent.parent
for name in ['components/ui/editorial-motion.tsx','framer/EditorialMotion.tsx']:
 p=r/name;s=p.read_text(encoding='utf-8')
 s=s.replace("mode==='wall'?width*.62","mode==='wall'?(mobile?540:width*.62)")
 s=s.replace("bottom:'14%'","bottom:mobile?100:'14%'")
 s=s.replace("gridTemplateColumns:'repeat(3,minmax(0,1fr))',gridTemplateRows:'repeat(2,minmax(0,1fr))'","gridTemplateColumns:mobile?'repeat(2,minmax(0,1fr))':'repeat(3,minmax(0,1fr))',gridTemplateRows:mobile?'repeat(3,minmax(0,1fr))':'repeat(2,minmax(0,1fr))'")
 s=s.replace("['GOOD FOOD','GOOD MOOD','GOOD FOOD'].map","[heading==='EVERYDAY FAVOURITES'?'GOOD FOOD':heading,'GOOD MOOD',heading==='EVERYDAY FAVOURITES'?'GOOD FOOD':heading].map")
 # A small scroll tilt restores the collage's authored motion without clipping its product images.
 s=s.replace("].map(([src,title],i)=><a key={title}","].map(([src,title],i)=><motion.a key={title}")
 s=s.replace("transform:'rotate('+(i%2?1:-1)+'deg)'","rotate:reduced?0:i%2?rotation:1")
 s=s.replace("{title}</span></a>)}</div>}","{title}</span></motion.a>)}</div>}")
 p.write_text(s,encoding='utf-8')
p=r/'components/ui/food-hero.tsx';s=p.read_text(encoding='utf-8').replace("objectFit:current===1?'contain':'cover'","objectFit:'cover'")
p.write_text(s,encoding='utf-8')
# Other editorial scenes use the sharper samosa photograph too.
p=r/'src/editorial-home.tsx';s=p.read_text(encoding='utf-8').replace('https://framerusercontent.com/images/Axx4xQCgJbheuzEdePCx3XzMhIY.webp','/images/stock-samosas-1920.webp')
p.write_text(s,encoding='utf-8')
for name in ['components/ui/editorial-motion.tsx','framer/EditorialMotion.tsx']:
 p=r/name;s=p.read_text(encoding='utf-8').replace('https://framerusercontent.com/images/Axx4xQCgJbheuzEdePCx3XzMhIY.webp','https://framerusercontent.com/images/n02LTsocXNMxjofz8dVywrqBs8U.webp')
 p.write_text(s,encoding='utf-8')
