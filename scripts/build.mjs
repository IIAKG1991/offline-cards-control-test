import {mkdir,readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {root,sha} from './revision.mjs';
await mkdir(root+'/site',{recursive:true});
const hashes={};
for(const name of await readdir('site')){
 const bytes=await readFile('site/'+name);
 await writeFile(root+'/site/'+name,bytes);
 hashes[name]=createHash('sha256').update(bytes).digest('hex');
}
await writeFile(root+'/manifest.json',JSON.stringify({sha,hashes},null,2)+'\n');
