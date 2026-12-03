const app = document.querySelector('#app');
const blogName = 'Embroidery Design and Ideas';
const homeSections = ['projects', 'supplies'];
const navLinks = document.querySelectorAll('[data-nav]');

function renderHome() {
  app.replaceChildren(document.querySelector('#home').content.cloneNode(true));
  document.querySelector('#project-grid').innerHTML = posts.map(post => `
    <article class="project">
      <a class="project-image" href="#${post.id}" tabindex="-1">
        <img src="${post.image}" width="1280" height="853" alt="${post.alt}" loading="lazy">
      </a>
      <div class="project-copy">
        ${projectMeta(post)}
        <h3><a href="#${post.id}">${post.title}</a></h3>
        <div class="project-excerpt">${post.excerpt}</div>
      </div>
    </article>
  `).join('');
}

function projectMeta(post) {
  return `<p class="project-meta"><span class="label">${post.category}</span><time datetime="${post.datetime}">${post.date}</time></p>`;
}

function renderPost(post) {
  app.innerHTML = `
    <article class="wrap reading">
      <div class="reading-header">
        <a class="back" href="#projects">All projects</a>
        ${projectMeta(post)}
        <h1>${post.title}</h1>
        <img class="cover" src="${post.image}" width="1280" height="853" alt="${post.alt}" fetchpriority="high">
      </div>
      <div class="prose">${post.content}</div>
    </article>`;
}

function renderPage(page) {
  app.innerHTML = `
    <article class="wrap reading">
      <div class="reading-header">
        <a class="back" href="#">Back to home</a>
        <h1>${page.title}</h1>
      </div>
      <div class="prose"><div class="policy-copy">${page.content}</div></div>
    </article>`;
}

let activeView;
function route(moveFocus = false) {
  const rawHash = location.hash.slice(1);
  const hash = rawHash === 'app' ? '' : rawHash;

  const section = homeSections.includes(hash);
  const view = !hash || section ? 'home' : hash;
  const post = posts.find(entry => entry.id === view);
  const page = Object.hasOwn(pages, view) ? pages[view] : null;
  if (activeView !== view) {
    if (view === 'home') renderHome();
    else if (post) renderPost(post);
    else renderPage(page || { title: 'Page not found', content: '<p>Browse the journal to find another project.</p>' });
    activeView = view;
  }

  const title = post?.title || page?.title;
  document.title = title ? `${title} | ${blogName}` : blogName;
  for (const link of navLinks) {
    if (link.dataset.nav === hash) link.setAttribute('aria-current', section ? 'location' : 'page');
    else link.removeAttribute('aria-current');
  }

  if (section) {
    const target = document.getElementById(hash);
    if (moveFocus) target.focus({ preventScroll: true });
    target.scrollIntoView();
  } else if (moveFocus || view !== 'home') {
    if (moveFocus) app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}
document.querySelector('.skip-link').addEventListener('click', event => {
  event.preventDefault();
  app.focus();
});
window.addEventListener('hashchange', () => route(true));
route();
