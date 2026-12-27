const fs=require('node:fs'),path=require('node:path'),cp=require('node:child_process'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'../..'),manifest=JSON.parse(fs.readFileSync(__dirname+'/sources.json')),map=JSON.parse(fs.readFileSync(__dirname+'/support-map.json')),tag='<script defer src="../../../jafla/vecka4/launcher.js" data-jafla-vecka4></script>';
// Later didactic edits to Fy1 are pinned per source, independently of the launcher hashes.
const revisions={
 'fy1/kapitel-9/fusion-och-fission/lektion.js':'9f8fa4de0e6b91122777d53146058941ebae1d3e',
 'fy1/kapitel-9/medicinska-metoder/lektion.js':'2e0c2bd74f1f62b0ebeb012dfc0821a9f8da2ccf'
};
let files=0,slides=0;for(const [id,versions]of Object.entries(manifest.versions)){
 for(const source of versions){const current=fs.readFileSync(path.join(root,source.path),'utf8'),original=cp.execFileSync('git',['show',(revisions[source.path]||manifest.base)+':'+source.path],{cwd:root,encoding:'utf8'});assert.equal(current.replace(tag,''),original,'Pinned teaching preserved: '+source.path);assert.equal(crypto.createHash('sha256').update(original).digest('hex'),source.sha256);if(source.path.endsWith('/index.html'))assert.equal(current.split(tag).length,2);files++}
 assert(map[id].every((r,i)=>r.index===i&&r.focus&&r.title&&r.sourcePath));assert(map[id].at(-1).protected);slides+=map[id].length;
}assert.equal(slides,98);console.log('PASS',files,'source files match their pinned revisions;',slides,'explicit slide mappings; exact source fingerprints');

const launcher=fs.readFileSync(__dirname+'/launcher.js','utf8');assert(launcher.includes(fs.readFileSync(__dirname+'/source-hash.js','utf8')),'Inline source-hash implementation in sync');assert.deepEqual(JSON.parse(launcher.match(/const versions=(\{[^\n]+\});/)[1]),manifest.versions,'Runtime fingerprints in sync');
