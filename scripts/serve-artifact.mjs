import http from 'node:http';
import {isAbsolute} from 'node:path';
import {readFile} from 'node:fs/promises';
const dir=process.env.ARTIFACT_DIR;
if(!dir || !isAbsolute(dir))throw Error('Absolute ARTIFACT_DIR required');
const types={html:'text/html',mjs:'text/javascript',css:'text/css'};
http.createServer(async(req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1);
 if(!/^[a-z-]+\.(html|mjs|css)$/.test(file)){res.writeHead(404).end();return}
 try{const data=await readFile(dir+'/'+file);res.writeHead(200,{'Content-Type':types[file.split('.').pop()]+'; charset=utf-8'}).end(data)}
 catch{res.writeHead(404).end()}
}).listen(4173,'127.0.0.1');
