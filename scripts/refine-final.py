from pathlib import Path
r=Path(__file__).resolve().parent.parent
for name in ['components/ui/editorial-motion.tsx','framer/EditorialMotion.tsx']:
 p=r/name;s=p.read_text(encoding='utf-8').replace("left:'6%',right:'6%',bottom:mobile?100:'14%'","left:'6%',right:'6%',bottom:100")
 p.write_text(s,encoding='utf-8')
p=r/'components/ui/food-hero.tsx';s=p.read_text(encoding='utf-8').replace('.manna-food-hero a{font-family:inherit}', '.manna-food-hero a{font-family:inherit;color:inherit}')
p.write_text(s,encoding='utf-8')
