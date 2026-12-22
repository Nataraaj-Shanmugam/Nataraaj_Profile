// node build.mjs  -> writes ../NN-name.html, each a single self-contained file.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';
import {partials} from './partials.mjs';import * as C from './content.mjs';
const d=path.dirname(fileURLToPath(import.meta.url)),r=f=>fs.readFileSync(path.join(d,f));
const b64=(f,m)=>`data:${m};base64,${r(f).toString('base64')}`;
const F='../../design-concepts/assets/fonts/';
const fonts={public:['public-sans-latin-wght-normal.woff2','100 900'],geist:['geist-latin-wght-normal.woff2','100 900'],hanken:['hanken-grotesk-latin-wght-normal.woff2','100 900'],archivo:['archivo-latin-wdth-normal.woff2','100 900'],geistmono:['geist-mono-latin-wght-normal.woff2','100 900']};
const img=n=>b64(`img/${n}.webp`,'image/webp');
const P=partials(img);
for(const f of fs.readdirSync(d).filter(f=>/^\d\d-.*\.html$/.test(f))){
  const n=f.slice(0,2),poster=fs.existsSync(path.join(d,`img/poster-${n}.webp`))?img(`poster-${n}`):'data:,';
  const out=r(f).toString().replace(/\{\{(\w+)(?::([\w.-]+))?\}\}/g,(m,k,a)=>{
    if(k==='font')return `@font-face{font-family:"${a}";src:url(${b64(F+fonts[a][0],'font/woff2')}) format("woff2");font-weight:${fonts[a][1]};${a==='archivo'?'font-stretch:62% 125%;':''}font-display:swap}`;
    if(k==='img')return img(a);
    if(k==='poster')return poster;
    if(k==='three')return '<script>/* three.js 0.188, MIT licence, only the parts used */\n'+r('vendor/three-0.188.iife.js').toString().replace(/<\/script/g,'<\\/script')+'</script>';
    if(k==='kit')return '<script>\n'+r('kit.js')+'</script>';
    if(k==='base')return r('base.css').toString();
    if(k==='step')return C.steps[a.split('.')[0]][a.split('.')[1]];
    if(k==='icon')return b64(F+'../icons/'+a,a.endsWith('svg')?'image/svg+xml':'image/png');
    if(P[k]===undefined)throw Error(f+': unknown '+m);return P[k]});
  fs.writeFileSync(path.join(d,'..',f),out);console.log(f,(out.length/1024|0)+' KB');
}
