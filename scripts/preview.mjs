import fs from 'node:fs/promises';
import path from 'node:path';
import http from 'node:http';
import {createReadStream} from 'node:fs';

const root = path.resolve('dist');
const port = Number(process.env.PORT || 4173);
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.mjs':'text/javascript; charset=utf-8', '.svg':'image/svg+xml', '.woff2':'font/woff2', '.webp':'image/webp', '.json':'application/json', '.xml':'application/xml', '.txt':'text/plain' };
types['.mp4']='video/mp4';
http.createServer(async (request,response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url,'http://localhost').pathname); } catch { response.writeHead(400).end(); return; }
  const filename = path.resolve(root, `.${pathname}`);
  if (!filename.startsWith(`${root}${path.sep}`) && filename!==root) { response.writeHead(403).end(); return; }
  try {
    let target = filename;
    if ((await fs.stat(filename)).isDirectory()) target = path.join(filename,'index.html');
    if(path.extname(target)==='.mp4'){
      const {size}=await fs.stat(target),range=request.headers.range;
      if(range){const match=/^bytes=(\d+)-(\d*)$/.exec(range);if(!match){response.writeHead(416,{'content-range':`bytes */${size}`}).end();return;}const start=Number(match[1]),end=Math.min(match[2]?Number(match[2]):size-1,size-1);if(start>end){response.writeHead(416,{'content-range':`bytes */${size}`}).end();return;}response.writeHead(206,{'content-type':'video/mp4','accept-ranges':'bytes','content-range':`bytes ${start}-${end}/${size}`,'content-length':end-start+1});createReadStream(target,{start,end}).pipe(response);return;}
      response.writeHead(200,{'content-type':'video/mp4','accept-ranges':'bytes','content-length':size});createReadStream(target).pipe(response);return;
    }
    const body = await fs.readFile(target);
    response.writeHead(200,{ 'content-type': types[path.extname(target)] || 'application/octet-stream', 'cache-control':'no-cache' });
    response.end(body);
  } catch { response.writeHead(404,{'content-type':'text/plain'}).end('Not found'); }
}).listen(port,'0.0.0.0',()=>console.log(`BYRO preview http://localhost:${port}/ru/`));
