import {bundle} from '@remotion/bundler'
import {selectComposition,renderMedia,renderStill} from '@remotion/renderer'
import {mkdir} from 'node:fs/promises'
await mkdir('motion/samosa-opening/rendered',{recursive:true})
const browserExecutable='C:/Users/LAVANYA/AppData/Local/ms-playwright/chromium-1254/chrome-win64/chrome.exe'
const serveUrl=await bundle({entryPoint:'motion/Opening.tsx',publicDir:'public'})
for(const id of ['MannaOpening','MannaOpeningMobile']){
 const composition=await selectComposition({serveUrl,id,browserExecutable,chromiumOptions:{gl:'angle'}})
 const suffix=id.endsWith('Mobile')?'-mobile':''
 await renderStill({serveUrl,composition,browserExecutable,chromiumOptions:{gl:'angle'},frame:65,output:'motion/samosa-opening/rendered/opening'+suffix+'.jpg',imageFormat:'jpeg'})
 await renderMedia({serveUrl,composition,browserExecutable,chromiumOptions:{gl:'angle'},codec:'h264',crf:25,pixelFormat:'yuv420p',outputLocation:'motion/samosa-opening/rendered/opening'+suffix+'.mp4',concurrency:2,onProgress:({progress})=>{if(Math.round(progress*100)%20===0)process.stdout.write(id+' '+Math.round(progress*100)+'%\n')}})
 console.log('Rendered '+id)
}
