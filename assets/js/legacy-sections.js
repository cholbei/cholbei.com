(() => {
  const pages = {products:'products',solutions:'services',work:'portfolio',ownership:'ownership',process:'process',packages:'packages'};
  const redirect = () => {
    const slug = pages[window.location.hash.slice(1)];
    if (!slug) return;
    const base = new URL('./', window.location.href);
    const target = new URL(slug + '/', base);
    target.search = window.location.search;
    window.location.replace(target.href);
  };
  redirect();
  window.addEventListener('hashchange', redirect);
})();
