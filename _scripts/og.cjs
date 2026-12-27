const fs = require('node:fs');
const { chromium } = require('playwright-core');

async function generate() {
  const browser = await chromium.launch({ channel: 'chrome' });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    const font = fs.readFileSync('fonts/inter.woff2', 'base64');
    const index = fs.readFileSync('_site/index.html', 'utf8');
    const { logo, posts } = await page.evaluate(html => {
      const doc = new DOMParser().parseFromString(html, 'text/html');
      return {
        logo: doc.querySelector('.logo').innerHTML,
        posts: Array.from(doc.querySelectorAll('.posts a'), a => a.getAttribute('href')),
      };
    }, index);
    await page.setContent(`
      <style>
        @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${font}); }
        body { margin: 0 84px; height: 100vh; display: flex; flex-direction: column;
               justify-content: center; background: #f5f7f9; font-family: Inter; }
        header { display: flex; align-items: center; gap: 16px; color: #1767ad;
                 font-size: 44px; font-weight: 700; letter-spacing: -.025em; }
        svg { width: 56px; height: 48px; }
        h1 { margin: 40px 0; font-size: 84px; line-height: 1.12;
             letter-spacing: -.035em; text-wrap: balance; color: #1d2630; }
        time { font-size: 34px; color: #616e7c; }
      </style>
      <header>${logo}</header>
      <h1></h1><time></time>
    `);
    await page.evaluate(() => document.fonts.ready);

    for (const file of posts) {
      const path = await page.evaluate(html => {
        const post = new DOMParser().parseFromString(html, 'text/html');
        const meta = name => post.querySelector(`meta[property="og:${name}"]`)?.content;
        const title = document.querySelector('h1');
        title.textContent = meta('title');
        document.querySelector('time').textContent = post.querySelector('.byline time').textContent;
        for (let size = 84; size >= 36; size -= 2) {
          title.style.fontSize = size + 'px';
          if (title.scrollWidth <= title.clientWidth && title.offsetHeight <= 300) {
            return new URL(meta('image')).pathname;
          }
        }
        throw new Error('Title does not fit: ' + title.textContent);
      }, fs.readFileSync('_site' + file, 'utf8'));
      await page.screenshot({ path: '_site' + path });
    }
  } finally {
    await browser.close();
  }
}

generate();
