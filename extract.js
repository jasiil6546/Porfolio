const html = require('fs').readFileSync('src_sunhung.html', 'utf8'); console.log(Array.from(html.matchAll(/<span[^>]*opacity:0[.]001[^>]*>([^<]*?)<\/span>/g)).map(m=>m[1]).join(''));
