const fs = require('fs');
async function checkUrls() {
  const content = fs.readFileSync('d:/CPlus_Chi/vndsa/dsa-connect/app/documents/page.tsx', 'utf8');
  const urlRegex = /url:\s*"(https:\/\/[^"]+)"/g;
  let match;
  const urls = [];
  while ((match = urlRegex.exec(content)) !== null) {
    urls.push(match[1]);
  }
  
  console.log('Found ' + urls.length + ' URLs. Checking...');
  
  for (const url of urls) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok && res.status !== 403 && res.status !== 405) {
        console.log('[FAILED] ' + res.status + ': ' + url);
      }
    } catch (e) {
      try {
        const res2 = await fetch(url);
        if (!res2.ok) {
           console.log('[FAILED] ' + res2.status + ': ' + url);
        }
      } catch (err) {
        console.log('[ERROR] ' + url + ' - ' + err.message);
      }
    }
  }
  console.log('Done.');
}
checkUrls();
