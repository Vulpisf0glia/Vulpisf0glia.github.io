import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import subsetFont from 'subset-font';

// 导航、标题、摘要等跨页共享。正文特有的字单独打包，列表页无需下载。
const shared = new Set();
const body = new Set();
function collect(target, text) {
  for (const char of text) {
    if (char.codePointAt(0) > 0xff) target.add(char);
  }
}

for (const dir of ['config', 'layouts', 'content']) {
  for (const file of readdirSync(dir, { recursive: true })) {
    if (!/\.(toml|html|md)$/.test(file)) continue;
    let text = readFileSync(join(dir, file), 'utf8');
    if (dir === 'config') text = text.replace(/^\s*#.*$/gm, '');
    if (dir === 'layouts') text = text.replace(/{{-?\s*\/\*[\s\S]*?\*\/\s*-?}}/g, '');
    if (dir === 'content') {
      const header = text.match(/^(---|\+\+\+)\r?\n[\s\S]*?\r?\n\1(?:\r?\n|$)/)?.[0] ?? '';
      collect(shared, header);
      collect(body, text.slice(header.length));
    } else {
      collect(shared, text);
    }
  }
}
for (const char of shared) body.delete(char);

let css = '// npm run fonts 自动生成，勿手改。\n';
for (const face of ['Sans', 'Serif']) {
  const name = `noto-${face.toLowerCase()}-sc`;
  const path = `@fontsource-variable/${name}/files/${name}-chinese-simplified-wght-normal.woff2`;
  const source = readFileSync(new URL(import.meta.resolve(path)));
  for (const [part, chars] of [['shared', shared], ['body', body]]) {
    if (!chars.size) continue;
    const sorted = [...chars].sort();
    const font = await subsetFont(source, sorted.join(''), { targetFormat: 'woff2' });
    const filename = `${name}-${part}.woff2`;
    writeFileSync(`static/fonts/${filename}`, font);
    const hash = createHash('sha256').update(font).digest('hex').slice(0, 12);
    const ranges = sorted.map(c => 'U+' + c.codePointAt(0).toString(16)).join(',');
    css += `
@font-face {
  font-family: "Noto ${face} SC";
  font-display: swap;
  font-weight: ${face === 'Sans' ? 100 : 200} 900;
  src: url("../fonts/${filename}?v=${hash}") format("woff2");
  unicode-range: ${ranges};
}
`;
  }
}
writeFileSync('assets/scss/_noto.scss', css);
