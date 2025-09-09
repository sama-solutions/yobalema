// Mini SPA router + bootstrapping (4 écrans + routes dynamiques)
import { mountSearch } from './pages/search.js';
import { mountSearchResults } from './pages/search-results.js';
import { mountTripDetails } from './pages/trip-details.js';
import { mountConfirm } from './pages/confirm.js';

const routes = {
  '#/search': mountSearch,
  '#/results': mountSearchResults,
  '#/confirm': mountConfirm,
};

function parseRoute(hash) {
  // Supporte routes dynamiques: #/trip/:id
  if (hash.startsWith('#/trip/')) {
    const id = decodeURIComponent(hash.split('#/trip/')[1] || '');
    return { name: 'trip', params: { id } };
  }
  return { name: hash || '#/search', params: {} };
}

function render() {
  const outlet = document.getElementById('app');
  outlet.innerHTML = '';
  const hash = window.location.hash || '#/search';
  const r = parseRoute(hash);
  if (r.name === 'trip') return mountTripDetails(outlet, r.params);
  const page = routes[r.name] || routes['#/search'];
  page(outlet);
}

window.addEventListener('hashchange', render);
window.addEventListener('load', () => {
  render();
  // PWA registration
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/app/src/sw.js').catch(console.warn);
  }
});