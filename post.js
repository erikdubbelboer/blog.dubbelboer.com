const game = document.querySelector('.game');
if (game) {
  // All the examples share the article width and the same internal resolution.
  new ResizeObserver(([entry]) => {
    const scale = entry.contentRect.width / game.querySelector('iframe').width;
    document.querySelector('main').style.setProperty('--game-scale', scale);
  }).observe(game);
}

function loadComments() {
  const script = document.createElement('script');
  script.src = 'https://erikscode.disqus.com/embed.js';
  document.head.append(script);
}

if (!('IntersectionObserver' in window) || location.hash.startsWith('#comment-')) {
  loadComments();
} else {
  const comments = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      comments.disconnect();
      loadComments();
    }
  }, { rootMargin: '600px 0px' });
  comments.observe(document.getElementById('disqus_thread'));
}

document.querySelectorAll('main :is(h1, h2, h3, h4, h5, h6)[id]').forEach(heading => {
  const link = document.createElement('a');
  link.className = 'section-link';
  link.href = '#' + encodeURIComponent(heading.id);
  if (heading.querySelector('a')) {
    link.setAttribute('aria-label', 'Link to ' + heading.textContent);
  } else {
    link.append(...heading.childNodes);
  }
  heading.append(link);
});

if (navigator.clipboard) {
  document.querySelectorAll('main pre').forEach(pre => {
    const block = document.createElement('div');
    block.className = 'code-block';
    pre.before(block);
    pre.tabIndex = 0;

    const button = document.createElement('button');
    button.type = 'button';
    button.title = 'Copy code';
    button.setAttribute('aria-label', 'Copy code');
    button.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
      <rect x="8" y="8" width="13" height="13" rx="2"/>
      <path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>
    </svg>`;
    block.append(pre, button);

    const icon = button.firstElementChild;
    let reset;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(pre.textContent);
      } catch {
        window.getSelection().selectAllChildren(pre);
        return;
      }
      button.classList.add('copied');
      button.setAttribute('aria-label', 'Copied');
      button.textContent = '✓';
      clearTimeout(reset);
      reset = setTimeout(() => {
        button.classList.remove('copied');
        button.setAttribute('aria-label', 'Copy code');
        button.replaceChildren(icon);
      }, 1500);
    });
  });
}
