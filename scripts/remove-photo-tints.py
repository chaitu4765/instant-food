from pathlib import Path
r=Path(__file__).resolve().parent.parent
for name in ['components/ui/editorial-motion.tsx','components/ui/food-hero.tsx','framer/EditorialMotion.tsx','framer/ProductBrowser.tsx','src/styles.css']:
 p=r/name;s=p.read_text(encoding='utf-8').replace("mixBlendMode:'multiply'","mixBlendMode:'normal'").replace("mixBlendMode:current===1?'multiply':undefined","mixBlendMode:'normal'").replace('mix-blend-mode:multiply','mix-blend-mode:normal')
 p.write_text(s,encoding='utf-8')
