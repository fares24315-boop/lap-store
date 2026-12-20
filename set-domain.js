// الاستخدام:  node set-domain.js https://your-domain.com
// يستبدل YOUR-DOMAIN في كل الملفات برابط موقعك الحقيقي.
const fs = require('fs');
const arg = (process.argv[2] || '').trim().replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(arg)) {
  console.error('اكتب الدومين بالشكل: node set-domain.js https://your-domain.com');
  process.exit(1);
}
const host = arg.replace('https://', '');
for (const f of ['index.html', '404.html', 'robots.txt', 'sitemap.xml']) {
  if (!fs.existsSync(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  fs.writeFileSync(f, t.split('https://YOUR-DOMAIN').join(arg).split('YOUR-DOMAIN').join(host));
  console.log('تم تحديث', f);
}
