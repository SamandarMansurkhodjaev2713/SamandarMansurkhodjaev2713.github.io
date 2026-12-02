import {readFileSync} from 'node:fs';
export const media=JSON.parse(readFileSync(new URL('./media-manifest.json',import.meta.url),'utf8'));
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function imageHTML(name,alt='',eager=false,cls='',sizes='100vw',deferred=false){
 const m=media[name],src=m?.src||`/assets/media/${name}.webp`;
 const responsive=m?.srcSet?`${deferred?'data-srcset':'srcset'}="${m.srcSet}" sizes="${sizes}"`:'';
 return `<img class="${cls}" ${deferred?'data-src':'src'}="${src}" ${responsive} alt="${escape(alt)}" width="${m?.width||1400}" height="${m?.height||934}" loading="${eager?'eager':'lazy'}" decoding="async" ${eager?'fetchpriority="high"':''}>${deferred?`<noscript><img src="${src}" ${m?.srcSet?`srcset="${m.srcSet}" sizes="${sizes}"`:''} alt="${escape(alt)}" width="${m?.width||1400}" height="${m?.height||934}" loading="lazy"></noscript>`:''}`;
}
