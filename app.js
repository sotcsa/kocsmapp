// ===== STATE & HELPERS =====
let currentMinRating = 0;
let currentType = 'all';
let currentPrice = 'all';
let currentSearch = '';
let currentFavOnly = false;
let currentOpenOnly = false;
let userLat = null, userLng = null;
let markers = [];
let activePopup = null;
let activeCard = null;
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';

function getFavorites() {
  return JSON.parse(localStorage.getItem('kocsmapp_favorites') || '[]');
}
function toggleFavorite(name, e) {
  if (e) e.stopPropagation();
  let favs = getFavorites();
  if (favs.includes(name)) favs = favs.filter(f => f !== name);
  else favs.push(name);
  localStorage.setItem('kocsmapp_favorites', JSON.stringify(favs));
  applyFilters();
  // If popup is open for this pub, it will re-render in applyFilters? Better to close and reopen or just applyFilters which re-renders list. 
  // Let's close active popup to be safe or just let it be handled later.
}

function isOpen(pub, currentHour) {
  if (!pub.hours) return true;
  if (pub.hours.open < pub.hours.close) {
    return currentHour >= pub.hours.open && currentHour < pub.hours.close;
  } else {
    return currentHour >= pub.hours.open || currentHour < pub.hours.close;
  }
}

// ===== THEME ===== 
(function(){
  const t = document.querySelector('[data-theme-toggle]');
  const r = document.documentElement;
  let d = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  r.setAttribute('data-theme', d);
  function updateIcon() {
    if (!t) return;
    t.innerHTML = d === 'dark'
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  }
  updateIcon();
  if (t) {
    t.addEventListener('click', () => {
      d = d === 'dark' ? 'light' : 'dark';
      r.setAttribute('data-theme', d);
      updateIcon();
      if (window._map) {
        const style = d === 'dark'
          ? 'https://tiles.openfreemap.org/styles/dark'
          : 'https://tiles.openfreemap.org/styles/bright';
        window._map.setStyle(style);
        window._map.once('style.load', () => {
          addMeasureLayer();
          drawCrawlLine();
        });
      }
      applyFilters(); // Re-render popups/cards with right theme colors
    });
  }
})();

// ===== MAP INIT =====
const map = new maplibregl.Map({
  container: 'map',
  style: document.documentElement.getAttribute('data-theme') === 'dark'
    ? 'https://tiles.openfreemap.org/styles/dark'
    : 'https://tiles.openfreemap.org/styles/bright',
  center: [19.0560, 47.4950],
  zoom: 13,
  attributionControl: true
});
window._map = map;
map.addControl(new maplibregl.NavigationControl(), 'top-right');

const typeEmoji = { romkocsma: '🏚️', söröző: '🍺', borozó: '🍷', kocsma: '🍻' };
const typeColor = { romkocsma: '#B8441A', söröző: '#1A6FAA', borozó: '#8A2090', kocsma: '#2E7A1A' };

// ===== MARKERS =====
function createStars(rating) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  let s = '';
  for (let i = 0; i < full; i++) s += '★';
  if (half) s += '½';
  return s;
}

function createMarkerEl(pub) {
  const wrapper = document.createElement('div');
  wrapper.className = 'custom-marker-wrapper';
  const el = document.createElement('div');
  el.className = 'custom-marker';
  el.style.background = typeColor[pub.type] || '#B8441A';
  el.innerHTML = `<span class="custom-marker-inner">${typeEmoji[pub.type] || '🍻'}</span>`;
  wrapper.appendChild(el);
  return wrapper;
}

function getPopupColors() {
  const theme = document.documentElement.getAttribute('data-theme');
  return theme === 'dark'
    ? { bg: '#22201B', text: '#D8D2C4', muted: '#9A9284', border: '#3D3A33' }
    : { bg: '#FFFDF7', text: '#2A2518', muted: '#7A7262', border: '#D6CEBC' };
}

function openPopup(pub, marker) {
  if (activePopup) activePopup.remove();
  const colors = getPopupColors();
  const googleUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pub.name + ' Budapest')}`;
  
  const hr = new Date().getHours();
  const open = isOpen(pub, hr);
  const isFav = getFavorites().includes(pub.name);
  const priceStr = '$'.repeat(pub.price || 1);

  const html = `
    ${pub.image ? `<img src="${pub.image}" class="popup-img" alt="${pub.name}" />` : ''}
    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
      <div class="popup-name" style="color:${colors.text}">${pub.name}</div>
      <span class="fav-btn-card ${isFav ? 'active' : ''}" style="position:static; opacity:1" onclick="window.toggleFavorite('${pub.name.replace(/'/g,"\\'")}')">
        ${isFav ? '❤️' : '🤍'}
      </span>
    </div>
    <div class="popup-rating">
      <span class="popup-stars">${createStars(pub.rating)}</span>
      <span class="popup-rating-num">${pub.rating}/5</span>
      <span class="pub-price" style="margin-left: 8px;">${priceStr}</span>
      <span class="pub-status ${open ? 'open' : 'closed'}">${open ? 'Nyitva' : 'Zárva'}</span>
    </div>
    <div class="popup-address" style="color:${colors.muted}">${pub.address}</div>
    <div class="popup-desc" style="color:${colors.text}">${pub.desc}</div>
    <div class="actions-row">
      <a href="${googleUrl}" target="_blank" rel="noopener" class="popup-btn">Google Maps</a>
      <button class="popup-btn secondary" onclick="window.addToCrawl('${pub.name.replace(/'/g,"\\'")}')">+ Túrához</button>
      <button class="popup-btn secondary" onclick="window.routeTo(${pub.lat}, ${pub.lng})">📍 Útvonal</button>
    </div>
  `;
  const popup = new maplibregl.Popup({ offset: 20, maxWidth: '300px' })
    .setLngLat([pub.lng, pub.lat])
    .setHTML(html)
    .addTo(map);
    
  requestAnimationFrame(() => {
    const popupEl = popup.getElement();
    if (popupEl) {
      const content = popupEl.querySelector('.maplibregl-popup-content');
      if (content) {
        content.style.cssText = `background:${colors.bg}!important;color:${colors.text}!important;border:1px solid ${colors.border}!important;border-radius:14px!important;padding:16px!important;min-width:260px;max-width:320px;box-shadow:0 12px 40px rgba(0,0,0,${colors.bg === '#22201B' ? '0.4' : '0.14'})!important;`;
      }
      popupEl.querySelectorAll('.maplibregl-popup-tip').forEach(tip => {
        tip.style.cssText = `border-top-color:${colors.bg}!important;border-bottom-color:${colors.bg}!important;`;
      });
    }
  });
  activePopup = popup;
  popup.on('close', () => {
    activePopup = null;
    if (activeCard) { activeCard.classList.remove('active'); activeCard = null; }
  });
}

// Ensure these functions can be called directly from popup HTML string (they need to be in window object)
window.toggleFavorite = toggleFavorite;
window.addToCrawl = addToCrawl;
window.routeTo = routeTo;

function addMarkers(pubs) {
  markers.forEach(m => m.remove());
  markers = [];
  pubs.forEach((pub, idx) => {
    const el = createMarkerEl(pub);
    const marker = new maplibregl.Marker({ element: el })
      .setLngLat([pub.lng, pub.lat])
      .addTo(map);
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      openPopup(pub, marker);
      highlightCard(idx);
    });
    markers.push(marker);
  });
}

// ===== SIDEBAR LIST =====
const pubList = document.getElementById('pubList');
const pubCount = document.getElementById('pubCount');

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon/2) * Math.sin(dLon/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
}

function renderList(pubs) {
  pubList.innerHTML = '';
  pubCount.textContent = `${pubs.length} hely`;
  const hr = new Date().getHours();
  const favs = getFavorites();

  pubs.forEach((pub, idx) => {
    const card = document.createElement('div');
    card.className = 'pub-card';
    card.dataset.idx = idx;
    
    let distHtml = '';
    if (userLat !== null) {
      const dist = haversine(userLat, userLng, pub.lat, pub.lng);
      distHtml = `<div class="pub-distance">📍 ${dist < 1 ? (dist * 1000).toFixed(0) + ' m' : dist.toFixed(1) + ' km'} tőled</div>`;
    }

    const open = isOpen(pub, hr);
    const isFav = favs.includes(pub.name);
    const priceStr = '$'.repeat(pub.price || 1);

    card.innerHTML = `
      <span class="fav-btn-card ${isFav ? 'active' : ''}" onclick="window.toggleFavorite('${pub.name.replace(/'/g,"\\'")}', event)">${isFav ? '❤️' : '🤍'}</span>
      ${pub.image ? `<img src="${pub.image}" class="pub-list-img" loading="lazy" />` : ''}
      <div class="pub-card-header">
        <span class="pub-name">${pub.name}</span>
        <span class="pub-rating" style="flex-shrink:0;">★ ${pub.rating}</span>
      </div>
      <div class="pub-address">${pub.address}</div>
      <div style="display:flex; align-items:center; flex-wrap:wrap; margin-top:4px;">
        <span class="pub-type-badge" data-type="${pub.type}">${pub.type}</span>
        <span class="pub-status ${open ? 'open' : 'closed'}">${open ? 'Nyitva' : 'Zárva'}</span>
        <span class="pub-price">${priceStr}</span>
      </div>
      ${distHtml}
    `;
    card.addEventListener('click', () => {
      map.flyTo({ center: [pub.lng, pub.lat], zoom: 16, duration: 800 });
      openPopup(pub);
      if (activeCard) activeCard.classList.remove('active');
      card.classList.add('active');
      activeCard = card;
    });
    pubList.appendChild(card);
  });
  addMarkers(pubs);
}

function highlightCard(idx) {
  const cards = pubList.querySelectorAll('.pub-card');
  if (activeCard) activeCard.classList.remove('active');
  if (cards[idx]) {
    cards[idx].classList.add('active');
    cards[idx].scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    activeCard = cards[idx];
  }
}

// ===== FILTERING =====
function getFilteredPubs() {
  const hr = new Date().getHours();
  const favs = getFavorites();
  return PUBS.filter(p => {
    if (p.rating < currentMinRating) return false;
    if (currentType !== 'all' && p.type !== currentType) return false;
    if (currentPrice !== 'all' && p.price !== parseInt(currentPrice)) return false;
    if (currentFavOnly && !favs.includes(p.name)) return false;
    if (currentOpenOnly && !isOpen(p, hr)) return false;
    if (currentSearch) {
      const q = currentSearch.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.address.toLowerCase().includes(q)) return false;
    }
    return true;
  });
}

function applyFilters() {
  const pubs = getFilteredPubs();
  renderList(pubs);
}

document.querySelectorAll('.rating-filter .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.rating-filter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMinRating = parseFloat(btn.dataset.min);
    applyFilters();
  });
});

document.querySelectorAll('.type-filter .type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-filter .type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentType = btn.dataset.type;
    applyFilters();
  });
});

document.querySelectorAll('.price-filter .price-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.price-filter .price-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentPrice = btn.dataset.price;
    applyFilters();
  });
});

document.getElementById('favFilterBtn').addEventListener('click', (e) => {
  currentFavOnly = !currentFavOnly;
  e.target.classList.toggle('active', currentFavOnly);
  applyFilters();
});

document.getElementById('openFilterBtn').addEventListener('click', (e) => {
  currentOpenOnly = !currentOpenOnly;
  e.target.classList.toggle('active', currentOpenOnly);
  applyFilters();
});

document.getElementById('searchInput').addEventListener('input', (e) => {
  currentSearch = e.target.value;
  applyFilters();
});

// Districts
const districts = {
  all: [19.0560, 47.4950],
  5: [19.051, 47.498],
  6: [19.062, 47.509],
  7: [19.068, 47.502],
  8: [19.076, 47.492],
  9: [19.080, 47.476],
  11: [19.030, 47.470],
  14: [19.100, 47.515]
};
document.getElementById('districtSelect').addEventListener('change', (e) => {
  const val = e.target.value;
  if(districts[val]) {
    map.flyTo({ center: districts[val], zoom: val === 'all' ? 13 : 14.5, duration: 1200 });
  }
});

// ===== GEOLOCATION =====
let userMarker = null;
document.getElementById('geolocateBtn').addEventListener('click', () => {
  if (!navigator.geolocation) {
    alert('A böngésző nem támogatja a helymeghatározást.');
    return;
  }
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      userLat = pos.coords.latitude;
      userLng = pos.coords.longitude;
      if (userMarker) userMarker.remove();
      const el = document.createElement('div');
      el.className = 'user-marker';
      userMarker = new maplibregl.Marker({ element: el }).setLngLat([userLng, userLat]).addTo(map);
      map.flyTo({ center: [userLng, userLat], zoom: 14, duration: 1000 });
      applyFilters();
    },
    () => alert('Nem sikerült meghatározni a pozíciót.'),
    { enableHighAccuracy: true }
  );
});

// ===== DISTANCE MEASURE =====
let measuring = false;
let measurePoints = [];
let measureMarkers = [];

const measureToggle = document.getElementById('measureToggle');
const distancePanel = document.getElementById('distancePanel');
const distanceValue = document.getElementById('distanceValue');

function addMeasureLayer() {
  if (!map.getSource('measure-line')) {
    map.addSource('measure-line', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } } });
    map.addLayer({ id: 'measure-line-layer', type: 'line', source: 'measure-line', paint: { 'line-color': '#B8441A', 'line-width': 3, 'line-dasharray': [3, 2] } });
  }
}

map.on('load', () => {
  addMeasureLayer();
  renderList(PUBS);
});

measureToggle.addEventListener('click', () => {
  measuring = !measuring;
  measureToggle.classList.toggle('active', measuring);
  distancePanel.classList.toggle('visible', measuring);
  if (measuring) {
    map.getCanvas().style.cursor = 'crosshair';
    distanceValue.textContent = 'Kattints két pontra a térképen';
  } else {
    map.getCanvas().style.cursor = '';
    clearMeasure();
  }
});

document.getElementById('closeMeasure').addEventListener('click', () => {
  measuring = false;
  measureToggle.classList.remove('active');
  distancePanel.classList.remove('visible');
  map.getCanvas().style.cursor = '';
  clearMeasure();
});

document.getElementById('clearMeasure').addEventListener('click', clearMeasure);

function clearMeasure() {
  measurePoints = [];
  measureMarkers.forEach(m => m.remove());
  measureMarkers = [];
  distanceValue.textContent = 'Kattints két pontra a térképen';
  if (map.getSource('measure-line')) {
    map.getSource('measure-line').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: [] } });
  }
}

map.on('click', (e) => {
  if (!measuring) return;
  if (measurePoints.length >= 2) clearMeasure();
  const pt = [e.lngLat.lng, e.lngLat.lat];
  measurePoints.push(pt);
  const el = document.createElement('div');
  el.className = 'measure-marker';
  const m = new maplibregl.Marker({ element: el }).setLngLat(pt).addTo(map);
  measureMarkers.push(m);
  if (measurePoints.length === 2) {
    const dist = haversine(measurePoints[0][1], measurePoints[0][0], measurePoints[1][1], measurePoints[1][0]);
    distanceValue.innerHTML = `Távolság: <strong>${dist < 1 ? `${(dist * 1000).toFixed(0)} m` : `${dist.toFixed(2)} km`}</strong>`;
    if (map.getSource('measure-line')) {
      map.getSource('measure-line').setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: measurePoints } });
    }
  } else {
    distanceValue.textContent = 'Most kattints a második pontra...';
  }
});

// ===== PUB CRAWL =====
let crawlPubs = [];
const crawlPanel = document.getElementById('crawlPanel');
const crawlList = document.getElementById('crawlList');

function addToCrawl(name) {
  const pub = PUBS.find(p => p.name === name);
  if (pub && !crawlPubs.find(p => p.name === name)) {
    crawlPubs.push(pub);
    updateCrawlUI();
    crawlPanel.classList.add('visible'); // Show panel if newly added
  }
}

window.removeFromCrawl = function(name) {
  crawlPubs = crawlPubs.filter(p => p.name !== name);
  updateCrawlUI();
};

function updateCrawlUI() {
  if (crawlPubs.length === 0) {
    crawlList.innerHTML = 'Nincs hely kiválasztva';
  } else {
    crawlList.innerHTML = crawlPubs.map((p, i) => `
      <div class="crawl-item">
        <span class="crawl-item-name">${i+1}. ${p.name}</span>
        <span class="crawl-item-remove" onclick="window.removeFromCrawl('${p.name.replace(/'/g,"\\'")}')">&times; eltávolít</span>
      </div>
    `).join('');
  }
  drawCrawlLine();
}

function drawCrawlLine() {
  if (!map.getSource('crawl-line')) {
    map.addSource('crawl-line', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } } });
    map.addLayer({
      id: 'crawl-line-layer',
      type: 'line',
      source: 'crawl-line',
      paint: { 'line-color': '#1A6FAA', 'line-width': 4, 'line-dasharray': [2, 2] }
    });
  }
  map.getSource('crawl-line').setData({
    type: 'Feature',
    geometry: { type: 'LineString', coordinates: crawlPubs.map(p => [p.lng, p.lat]) }
  });
}

document.getElementById('clearCrawl').addEventListener('click', () => {
  crawlPubs = [];
  updateCrawlUI();
});
document.getElementById('closeCrawl').addEventListener('click', () => {
  crawlPanel.classList.remove('visible');
});

// ===== OSRM ROUTING =====
async function routeTo(lat, lng) {
  if (userLat === null || userLng === null) {
    alert('Saját pozíció ismeretlen! Kérlek előbb használd a Helyzetem gombot.');
    return;
  }
  const url = \`https://router.project-osrm.org/route/v1/foot/\${userLng},\${userLat};\${lng},\${lat}?geometries=geojson\`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    if (data.routes && data.routes.length > 0) {
      const coords = data.routes[0].geometry.coordinates;
      if (!map.getSource('route-line')) {
        map.addSource('route-line', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } } });
        map.addLayer({
          id: 'route-line-layer',
          type: 'line',
          source: 'route-line',
          paint: { 'line-color': '#8A2090', 'line-width': 5 }
        });
      }
      map.getSource('route-line').setData({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: coords }
      });
      // Center map on path
      const bounds = coords.reduce((b, coord) => b.extend(coord), new maplibregl.LngLatBounds(coords[0], coords[0]));
      map.fitBounds(bounds, { padding: 60, maxZoom: 16 });
    } else {
      alert("Nem sikerült útvonalat tervezni.");
    }
  } catch (e) {
    console.error(e);
    alert('Hiba történt az útvonal lekérésekor.');
  }
}

// ===== SHARE =====
const shareModal = document.getElementById('shareModal');
const shareLink = document.getElementById('shareLink');
const copyConfirm = document.getElementById('copyConfirm');

document.getElementById('shareBtn').addEventListener('click', () => {
  shareLink.value = window.location.href;
  shareModal.classList.add('visible');
});

document.getElementById('closeModal').addEventListener('click', () => {
  shareModal.classList.remove('visible');
});

shareModal.addEventListener('click', (e) => {
  if (e.target === shareModal) shareModal.classList.remove('visible');
});

document.getElementById('copyBtn').addEventListener('click', () => {
  shareLink.select();
  navigator.clipboard.writeText(shareLink.value).then(() => {
    copyConfirm.classList.add('show');
    setTimeout(() => copyConfirm.classList.remove('show'), 2000);
  }).catch(() => {
    document.execCommand('copy');
    copyConfirm.classList.add('show');
    setTimeout(() => copyConfirm.classList.remove('show'), 2000);
  });
});
