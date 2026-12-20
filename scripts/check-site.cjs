'use strict';
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const root=path.resolve(__dirname,'..');
const source=fs.readFileSync(path.join(root,'app.js'),'utf8');
const data=source.match(/const CHARACTERS = (\[[\s\S]*?\]);\s*const MODEL_SLUGS/);
assert.ok(data,'Character data must exist');
const characters=vm.runInNewContext('('+data[1]+')',{});
const slugs=JSON.parse(source.match(/const MODEL_SLUGS = (\[[^\n;]+\]);/)[1].replaceAll("'",'"'));
assert.equal(characters.length,20);assert.equal(slugs.length,20);
assert.equal(new Set(characters.map(c=>c.name)).size,20);assert.equal(new Set(slugs).size,20);
assert.equal(characters.filter(c=>c.gender==='male').length,6);assert.equal(characters.filter(c=>c.gender==='female').length,14);
for(let i=0;i<20;i++){
 const c=characters[i];assert.equal(c.name.length,c.alias.length);assert.equal(c.name.length,c.initials.length);
 const glb=fs.readFileSync(path.join(root,'assets',slugs[i]+'.glb'));
 assert.equal(glb.toString('ascii',0,4),'glTF');assert.equal(glb.readUInt32LE(4),2);assert.equal(glb.readUInt32LE(8),glb.length);
 const png=fs.readFileSync(path.join(root,'assets',slugs[i]+'.png'));assert.equal(png.toString('hex',0,8),'89504e470d0a1a0a');assert.ok(png.readUInt32BE(16)>=256);assert.ok(png.readUInt32BE(20)>=512);
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
for(const match of html.matchAll(/(?:src|href)="([^"]+)"/g)){
 const file=match[1];if(file==='./'||/^(?:data:|https?:|#)/.test(file))continue;assert.ok(fs.existsSync(path.join(root,file)),`Missing entry asset: ${file}`);
}
for(const file of ['LICENSE','.nojekyll','licenses/model-viewer-LICENSE.txt','licenses/animejs-MIT.txt','licenses/mint-models-CC0.txt','assets/sources.json'])assert.ok(fs.existsSync(path.join(root,file)),`Missing required file: ${file}`);
console.log('PASS: 20 character records, 20 valid GLB models, 20 PNG previews, entry assets and licenses.');
