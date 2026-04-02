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
      // Update map style
      if (window._map) {
        const style = d === 'dark'
          ? 'https://tiles.openfreemap.org/styles/dark'
          : 'https://tiles.openfreemap.org/styles/bright';
        window._map.setStyle(style);
        // Re-add markers after style load
        window._map.once('style.load', () => {
          addMeasureLayer();
        });
      }
    });
  }
})();

// ===== MAP INIT =====
const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
const map = new maplibregl.Map({
  container: 'map',
  style: isDark
    ? 'https://tiles.openfreemap.org/styles/dark'
    : 'https://tiles.openfreemap.org/styles/bright',
  center: [19.0560, 47.4950],
  zoom: 13,
  attributionControl: true
});
window._map = map;
map.addControl(new maplibregl.NavigationControl(), 'top-right');

// ===== EMOJI MAP =====
const typeEmoji = {
  romkocsma: '🏚️',
  söröző: '🍺',
  borozó: '🍷',
  kocsma: '🍻'
};

const typeColor = {
  romkocsma: '#B8441A',
  söröző: '#1A6FAA',
  borozó: '#8A2090',
  kocsma: '#2E7A1A'
};

// ===== MARKERS =====
let markers = [];
let activePopup = null;
let activeCard = null;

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
  if (theme === 'dark') {
    return { bg: '#22201B', text: '#D8D2C4', muted: '#9A9284', border: '#3D3A33' };
  }
  return { bg: '#FFFDF7', text: '#2A2518', muted: '#7A7262', border: '#D6CEBC' };
}

function openPopup(pub, marker) {
  if (activePopup) activePopup.remove();
  const colors = getPopupColors();
  const googleUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pub.name + ' Budapest')}`;
  const html = `
    <div class="popup-name" style="color:${colors.text}">${pub.name}</div>
    <div class="popup-rating">
      <span class="popup-stars">${createStars(pub.rating)}</span>
      <span class="popup-rating-num">${pub.rating}/5</span>
    </div>
    <div class="popup-address" style="color:${colors.muted}">${pub.address}</div>
    <div class="popup-desc" style="color:${colors.text}">${pub.desc}</div>
    <a href="${googleUrl}" target="_blank" rel="noopener" class="popup-btn">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
      Google Maps
    </a>
  `;
  const popup = new maplibregl.Popup({ offset: 20, maxWidth: '300px' })
    .setLngLat([pub.lng, pub.lat])
    .setHTML(html)
    .addTo(map);
  // Apply theme colors to popup container
  requestAnimationFrame(() => {
    const popupEl = popup.getElement();
    if (popupEl) {
      const content = popupEl.querySelector('.maplibregl-popup-content');
      if (content) {
        content.style.cssText = `background:${colors.bg}!important;color:${colors.text}!important;border:1px solid ${colors.border}!important;border-radius:14px!important;padding:16px!important;min-width:240px;max-width:300px;box-shadow:0 12px 40px rgba(0,0,0,${colors.bg === '#22201B' ? '0.4' : '0.14'})!important;`;
      }
      const tips = popupEl.querySelectorAll('.maplibregl-popup-tip');
      tips.forEach(tip => {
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

let userLat = null, userLng = null;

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
  pubs.forEach((pub, idx) => {
    const card = document.createElement('div');
    card.className = 'pub-card';
    card.dataset.idx = idx;
    let distHtml = '';
    if (userLat !== null) {
      const dist = haversine(userLat, userLng, pub.lat, pub.lng);
      distHtml = `<div class="pub-distance">📍 ${dist < 1 ? (dist * 1000).toFixed(0) + ' m' : dist.toFixed(1) + ' km'} tőled</div>`;
    }
    card.innerHTML = `
      <div class="pub-card-header">
        <span class="pub-name">${pub.name}</span>
        <span class="pub-rating">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
          ${pub.rating}
        </span>
      </div>
      <div class="pub-address">${pub.address}</div>
      <span class="pub-type-badge" data-type="${pub.type}">${pub.type}</span>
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
let currentMinRating = 0;
let currentType = 'all';
let currentSearch = '';

function getFilteredPubs() {
  return PUBS.filter(p => {
    if (p.rating < currentMinRating) return false;
    if (currentType !== 'all' && p.type !== currentType) return false;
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

// Rating filter buttons
document.querySelectorAll('.rating-filter .filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.rating-filter .filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentMinRating = parseFloat(btn.dataset.min);
    applyFilters();
  });
});

// Type filter buttons
document.querySelectorAll('.type-filter .type-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.type-filter .type-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentType = btn.dataset.type;
    applyFilters();
  });
});

// Search
document.getElementById('searchInput').addEventListener('input', (e) => {
  currentSearch = e.target.value;
  applyFilters();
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
      userMarker = new maplibregl.Marker({ element: el })
        .setLngLat([userLng, userLat])
        .addTo(map);
      map.flyTo({ center: [userLng, userLat], zoom: 14, duration: 1000 });
      applyFilters(); // Re-render with distances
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
  if (map.getSource('measure-line')) return;
  map.addSource('measure-line', {
    type: 'geojson',
    data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } }
  });
  map.addLayer({
    id: 'measure-line-layer',
    type: 'line',
    source: 'measure-line',
    paint: {
      'line-color': '#B8441A',
      'line-width': 3,
      'line-dasharray': [3, 2]
    }
  });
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
    map.getSource('measure-line').setData({
      type: 'Feature',
      geometry: { type: 'LineString', coordinates: [] }
    });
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
    const distStr = dist < 1 ? `${(dist * 1000).toFixed(0)} m` : `${dist.toFixed(2)} km`;
    distanceValue.innerHTML = `Távolság: <strong>${distStr}</strong>`;
    // Draw line
    if (map.getSource('measure-line')) {
      map.getSource('measure-line').setData({
        type: 'Feature',
        geometry: { type: 'LineString', coordinates: measurePoints }
      });
    }
  } else {
    distanceValue.textContent = 'Most kattints a második pontra...';
  }
});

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
