import fs from 'node:fs/promises';import sharp from 'sharp';
const {packs}=JSON.parse(await fs.readFile('public/stickers/manifest.json','utf8'));
const errors:string[]=[];const slugs=new Set<string>();
for(const p of packs){if(slugs.has(p.slug))errors.push('Duplicate '+p.slug);slugs.add(p.slug);if(p.stickers.length<3||p.stickers.length>30)errors.push(p.slug+' count');
for(const f of [p.trayIcon,p.downloads.zip,p.downloads.wastickers])await fs.access('public/'+f);
const tray=await sharp('public/'+p.trayIcon).metadata();if(tray.width!==96||tray.height!==96)errors.push(p.slug+' tray dimensions');
for(const s of p.stickers){for(const f of [s.file,s.png,s.gif].filter(Boolean)){const file='public/'+f;const m=await sharp(file).metadata();if(m.width!==512||(m.pageHeight??m.height)!==512)errors.push(f+' dimensions');if(f===s.file){const size=(await fs.stat(file)).size;if(m.format!=='webp'||size>=(s.style==='animated'?500000:100000))errors.push(f+' format or size');if(s.style==='animated'&&(m.pages??1)<2)errors.push(f+' not animated');}}}}
if(errors.length)throw new Error(errors.join('\n'));console.log('Validated '+packs.length+' packs');
