import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
const root=process.cwd();const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.wav':'audio/wav'};
const server=http.createServer((req,res)=>{const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const relative=pathname==='/'?'index.html':(pathname.startsWith('/')?pathname.slice(1):pathname);const file=path.resolve(root,relative);if(!file.startsWith(root+path.sep)){res.writeHead(403);res.end('Forbidden');return}fs.readFile(file,(error,data)=>{if(error){res.writeHead(404);res.end('Not found');return}res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff'});res.end(data)})});
const port=Number(process.env.PORT||4173);server.listen(port,'0.0.0.0',()=>console.log('Tikora Ringtones available at http://localhost:'+port));
