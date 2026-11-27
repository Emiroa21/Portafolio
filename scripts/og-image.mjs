// Genera public/og.png (1200x630) para Open Graph a partir de un SVG.
// Uso: node scripts/og-image.mjs
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/og.png', import.meta.url));

const grid = Array.from({ length: 26 }, (_, i) => `<path d="M${i * 48} 0V630" />`).join('') +
  Array.from({ length: 14 }, (_, i) => `<path d="M0 ${i * 48}H1200" />`).join('');

const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#131A28"/>
  <g stroke="rgba(122,150,156,0.10)" stroke-width="1">${grid}</g>
  <rect x="80" y="80" width="96" height="64" rx="12" fill="none" stroke="#7A969C" stroke-width="2"/>
  <text x="128" y="121" text-anchor="middle" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="20" fill="#7A969C">&lt;EA/&gt;</text>
  <text x="80" y="214" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="24" fill="#7A969C">// Desarrollador web · Web developer</text>
  <text x="80" y="318" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="84" fill="#F5F7F9">Emiro Andrés</text>
  <text x="80" y="410" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="84" fill="#B3BBC5">Avila Piñeiro</text>
  <text x="80" y="492" font-family="'Segoe UI', Arial, sans-serif" font-size="30" fill="#F5F7F9">WordPress · JavaScript · React · TypeScript · Supabase</text>
  <text x="80" y="550" font-family="Consolas, 'DejaVu Sans Mono', monospace" font-size="22" fill="#B3BBC5">Ciudad de México · github.com/Emiroa21</text>
  <rect x="0" y="622" width="1200" height="8" fill="#7A969C"/>
</svg>`;

await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toFile(out);
console.log('OG image written to', out);
