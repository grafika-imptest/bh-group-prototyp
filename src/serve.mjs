// Jednoduchý statický server pro náhled: node src/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');
const T = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.svg': 'image/svg+xml' };
const port = +process.argv[2] || 5330;
createServer(async (req, res) => {
	let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
	if (p.endsWith('/')) p += 'index.html';
	const f = join(ROOT, p);
	if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
	try {
		const s = await stat(f); const buf = await readFile(f); const type = T[extname(f)] || 'application/octet-stream';
		const range = req.headers.range;
		if (range && type === 'video/mp4') {
			const [a, b] = range.replace('bytes=', '').split('-'); const start = +a, end = b ? +b : s.size - 1;
			res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${s.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
			return res.end(buf.subarray(start, end + 1));
		}
		res.writeHead(200, { 'Content-Type': type, 'Content-Length': s.size, 'Accept-Ranges': 'bytes' }); res.end(buf);
	} catch { const nf = await readFile(join(ROOT, '404.html')); res.writeHead(404, { 'Content-Type': T['.html'] }); res.end(nf); }
}).listen(port, () => console.log(`http://localhost:${port}/`));
