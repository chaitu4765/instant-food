from pathlib import Path
r=Path(__file__).resolve().parent.parent
for name in ['components/ui/editorial-motion.tsx','framer/EditorialMotion.tsx']:
 p=r/name;s=p.read_text(encoding='utf-8')
 s=s.replace("top:'19%',bottom:mobile?100:'14%'","top:'19%',bottom:'14%'")
 s=s.replace('encodeURIComponent(titles[selected])',"encodeURIComponent(['Idli & dosa batter','Mirchi bajji','Fresh curd'][selected])")
 p.write_text(s,encoding='utf-8')
p=r/'framer/EnquiryForm.tsx';s=p.read_text(encoding='utf-8')
s=s.replace("interface Props{style?:React.CSSProperties}","interface Props{style?:React.CSSProperties}\nconst interests=['Product enquiry','Retail & wholesale','Bulk orders','Idli & dosa batter','Medu vada batter','Classic samosas','Mysore bonda','Mirchi bajji','Fresh curd','Milk','Paneer','Something else']")
s=s.replace("const[result,setResult]=React.useState('');return", "const[result,setResult]=React.useState('');const[interest,setInterest]=React.useState('Product enquiry');React.useEffect(()=>{const p=new URLSearchParams(location.search).get('product');if(p&&interests.includes(p))setInterest(p)},[]);return")
s=s.replace('<select style={field} name="interest"><option>Product enquiry</option><option>Retail & wholesale</option><option>Bulk orders</option><option>Something else</option></select>','<select style={field} name="interest" value={interest} onChange={e=>setInterest(e.target.value)}>{interests.map(p=><option key={p}>{p}</option>)}</select>')
for a,b in [("#b6c6a6","#615d58"),("#fafbf6","#1a191b"),("#293d29","#ece4da"),("#eff2e7","#242225"),("#647257","#c0b8b0"),("#6f8b49","#f59371"),("#425d35","#f59371"),("#bdcbb0","#615d58"),("fontFamily:'Manrope,sans-serif'","fontFamily:'Work Sans,Manrope,sans-serif'"),("fontFamily:'Sora,sans-serif'","fontFamily:'Archivo,Sora,sans-serif'")]:s=s.replace(a,b)
s=s.replace("background:'#ece4da',color:'#fff'","background:'#f59371',color:'#1a191b'")
p.write_text(s,encoding='utf-8')
