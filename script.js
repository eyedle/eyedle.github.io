const container = document.getElementById('blog-container');

async function fetchPosts() {
  const postFiles = ['posts/post300.md', 'posts/post101.md', 'posts/post200.md']; // add more here

  let html = '';

  for (const file of postFiles) {
    try {
      const res = await fetch(file);

      if (!res.ok) {
        throw new Error(`Failed to load ${file}`);
      }

      const text = await res.text();

      // Extract title from the first Markdown heading
      const titleMatch = text.match(/^# (.+)$/m);
      const title = titleMatch ? titleMatch[1] : 'Untitled post';

      // Remove title from preview
      const body = text.replace(/^# .+\n?/, '');

      // Extract iframes
      const iframeMatch = body.match(/<iframe[\s\S]*?<\/iframe>/i);
      const iframe = iframeMatch ? iframeMatch[0] : '';

      // Create a short preview
      const preview = body
        .replace(/<iframe[\s\S]*?<\/iframe>/gi, '') // remove iframes
        .replace(/!\[.*?\]\(.*?\)/g, '') // remove images
        .replace(/\n+/g, ' ')
        .trim()
        .slice(0, 250);

      const postName = file
        .replace('posts/', '')
        .replace('.md', '');

      
      html += `
  <article class="blog-preview">
    <h2>${title}</h2>
    <p>${preview}...</p>
    ${iframe}
    <a href="post.html?post=${postName}">Read more →</a>
  </article>
`;
      // html += `
      //   <article class="blog-preview">
      //     <h2>${title}</h2>
      //     <p>${preview}...</p>
      //     <a href="post.html?post=${postName}">Read more -></a>
      //   </article>
      // `;

    } catch (error) {
      console.error(error);
        html += `
    <article class="blog-preview">
      <h2>Could not load ${file}</h2>
      <p>${error.message}</p>
    </article>
  `;
    }
  }
    // const res = await fetch(file);
    // const text = await res.text();
    // html += `<article>${marked.parse(text)}</article>`;

  console.log('Generated HTML:', html);
  console.log('Number of posts:', postFiles.length);

  container.innerHTML = html;
}

if (container) fetchPosts();

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.danger-toggle');
  const content = document.querySelector('.danger-content');

  if (!toggle || !content) {
    console.warn('Danger zone elements not found', { toggle, content });
    return;
  }

  toggle.addEventListener('click', () => {
    const visible = content.classList.toggle('show');
    // update button text arrow
    toggle.textContent = visible ? '▼ Personal zone' : ' ► Personal zone';
    // maintain aria
    content.setAttribute('aria-hidden', visible ? 'false' : 'true');
  });
});
