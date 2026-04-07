/* ══════════════════════════════════════════════════
   COUNTRIES DATA
══════════════════════════════════════════════════ */
const COUNTRIES = [
  {name:'Indonesia',      city:'Jakarta',       flag:'🇮🇩', tz:'Asia/Jakarta',                       lat:-6.2,  lon:106.8, utc:'+7'},
  {name:'Japan',          city:'Tokyo',          flag:'🇯🇵', tz:'Asia/Tokyo',                         lat:35.7,  lon:139.7, utc:'+9'},
  {name:'Singapore',      city:'Singapore',      flag:'🇸🇬', tz:'Asia/Singapore',                     lat:1.3,   lon:103.8, utc:'+8'},
  {name:'China',          city:'Shanghai',       flag:'🇨🇳', tz:'Asia/Shanghai',                      lat:31.2,  lon:121.5, utc:'+8'},
  {name:'South Korea',    city:'Seoul',          flag:'🇰🇷', tz:'Asia/Seoul',                         lat:37.6,  lon:126.9, utc:'+9'},
  {name:'Thailand',       city:'Bangkok',        flag:'🇹🇭', tz:'Asia/Bangkok',                       lat:13.7,  lon:100.5, utc:'+7'},
  {name:'Vietnam',        city:'Ho Chi Minh',    flag:'🇻🇳', tz:'Asia/Ho_Chi_Minh',                   lat:10.8,  lon:106.7, utc:'+7'},
  {name:'Malaysia',       city:'Kuala Lumpur',   flag:'🇲🇾', tz:'Asia/Kuala_Lumpur',                  lat:3.1,   lon:101.7, utc:'+8'},
  {name:'Philippines',    city:'Manila',         flag:'🇵🇭', tz:'Asia/Manila',                        lat:14.6,  lon:121.0, utc:'+8'},
  {name:'India',          city:'New Delhi',      flag:'🇮🇳', tz:'Asia/Kolkata',                       lat:28.6,  lon:77.2,  utc:'+5:30'},
  {name:'Pakistan',       city:'Karachi',        flag:'🇵🇰', tz:'Asia/Karachi',                       lat:24.9,  lon:67.0,  utc:'+5'},
  {name:'UAE',            city:'Dubai',          flag:'🇦🇪', tz:'Asia/Dubai',                         lat:25.2,  lon:55.3,  utc:'+4'},
  {name:'Saudi Arabia',   city:'Riyadh',         flag:'🇸🇦', tz:'Asia/Riyadh',                        lat:24.7,  lon:46.7,  utc:'+3'},
  {name:'Turkey',         city:'Istanbul',       flag:'🇹🇷', tz:'Europe/Istanbul',                    lat:41.0,  lon:28.9,  utc:'+3'},
  {name:'Russia',         city:'Moscow',         flag:'🇷🇺', tz:'Europe/Moscow',                      lat:55.7,  lon:37.6,  utc:'+3'},
  {name:'Egypt',          city:'Cairo',          flag:'🇪🇬', tz:'Africa/Cairo',                       lat:30.0,  lon:31.2,  utc:'+2'},
  {name:'South Africa',   city:'Johannesburg',   flag:'🇿🇦', tz:'Africa/Johannesburg',                lat:-26.2, lon:28.0,  utc:'+2'},
  {name:'Greece',         city:'Athens',         flag:'🇬🇷', tz:'Europe/Athens',                      lat:37.9,  lon:23.7,  utc:'+2'},
  {name:'Germany',        city:'Berlin',         flag:'🇩🇪', tz:'Europe/Berlin',                      lat:52.5,  lon:13.4,  utc:'+1'},
  {name:'France',         city:'Paris',          flag:'🇫🇷', tz:'Europe/Paris',                       lat:48.8,  lon:2.3,   utc:'+1'},
  {name:'Spain',          city:'Madrid',         flag:'🇪🇸', tz:'Europe/Madrid',                      lat:40.4,  lon:-3.7,  utc:'+1'},
  {name:'Italy',          city:'Rome',           flag:'🇮🇹', tz:'Europe/Rome',                        lat:41.9,  lon:12.5,  utc:'+1'},
  {name:'Netherlands',    city:'Amsterdam',      flag:'🇳🇱', tz:'Europe/Amsterdam',                   lat:52.4,  lon:4.9,   utc:'+1'},
  {name:'United Kingdom', city:'London',         flag:'🇬🇧', tz:'Europe/London',                      lat:51.5,  lon:-0.1,  utc:'+0'},
  {name:'Nigeria',        city:'Lagos',          flag:'🇳🇬', tz:'Africa/Lagos',                       lat:6.5,   lon:3.4,   utc:'+1'},
  {name:'Kenya',          city:'Nairobi',        flag:'🇰🇪', tz:'Africa/Nairobi',                     lat:-1.3,  lon:36.8,  utc:'+3'},
  {name:'Brazil',         city:'São Paulo',      flag:'🇧🇷', tz:'America/Sao_Paulo',                  lat:-23.5, lon:-46.6, utc:'-3'},
  {name:'Argentina',      city:'Buenos Aires',   flag:'🇦🇷', tz:'America/Argentina/Buenos_Aires',     lat:-34.6, lon:-58.4, utc:'-3'},
  {name:'Colombia',       city:'Bogotá',         flag:'🇨🇴', tz:'America/Bogota',                     lat:4.7,   lon:-74.1, utc:'-5'},
  {name:'Mexico',         city:'Mexico City',    flag:'🇲🇽', tz:'America/Mexico_City',                lat:19.4,  lon:-99.1, utc:'-6'},
  {name:'USA',            city:'New York',       flag:'🇺🇸', tz:'America/New_York',                   lat:40.7,  lon:-74.0, utc:'-5'},
  {name:'USA',            city:'Chicago',        flag:'🇺🇸', tz:'America/Chicago',                    lat:41.9,  lon:-87.6, utc:'-6'},
  {name:'USA',            city:'Los Angeles',    flag:'🇺🇸', tz:'America/Los_Angeles',                lat:34.0,  lon:-118.2,utc:'-8'},
  {name:'Canada',         city:'Toronto',        flag:'🇨🇦', tz:'America/Toronto',                    lat:43.6,  lon:-79.4, utc:'-5'},
  {name:'Canada',         city:'Vancouver',      flag:'🇨🇦', tz:'America/Vancouver',                  lat:49.3,  lon:-123.1,utc:'-8'},
  {name:'Australia',      city:'Sydney',         flag:'🇦🇺', tz:'Australia/Sydney',                   lat:-33.9, lon:151.2, utc:'+11'},
  {name:'Australia',      city:'Melbourne',      flag:'🇦🇺', tz:'Australia/Melbourne',                lat:-37.8, lon:144.9, utc:'+11'},
  {name:'New Zealand',    city:'Auckland',       flag:'🇳🇿', tz:'Pacific/Auckland',                   lat:-36.9, lon:174.8, utc:'+13'},
  {name:'Hawaii',         city:'Honolulu',       flag:'🇺🇸', tz:'Pacific/Honolulu',                   lat:21.3,  lon:-157.8,utc:'-10'},
];

const MINI_CITIES = [
  {city:'New York',    flag:'🇺🇸', tz:'America/New_York'},
  {city:'London',      flag:'🇬🇧', tz:'Europe/London'},
  {city:'Dubai',       flag:'🇦🇪', tz:'Asia/Dubai'},
  {city:'Tokyo',       flag:'🇯🇵', tz:'Asia/Tokyo'},
  {city:'Sydney',      flag:'🇦🇺', tz:'Australia/Sydney'},
  {city:'São Paulo',   flag:'🇧🇷', tz:'America/Sao_Paulo'},
];

/* ══════════════════════════════════════════════════
   POPULATE SELECT
══════════════════════════════════════════════════ */
const selectEl = document.getElementById('country-select');
COUNTRIES.forEach((c, i) => {
  const opt = document.createElement('option');
  opt.value = i;
  opt.textContent = `${c.flag}  ${c.name} — ${c.city}`;
  selectEl.appendChild(opt);
});

/* ══════════════════════════════════════════════════
   STARS BACKGROUND
══════════════════════════════════════════════════ */
const starsCv = document.getElementById('stars');
const starsCx = starsCv.getContext('2d');
let stars = [];

function resizeStars() {
  starsCv.width = window.innerWidth;
  starsCv.height = window.innerHeight;
  const n = Math.floor(innerWidth * innerHeight / 1800);
  stars = Array.from({length: n}, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.3 + 0.2,
    a: Math.random(),
    sp: Math.random() * 0.008 + 0.002,
    ph: Math.random() * Math.PI * 2,
  }));
}

function animateStars() {
  starsCx.clearRect(0, 0, starsCv.width, starsCv.height);
  const t = performance.now() / 1000;
  stars.forEach(s => {
    const a = s.a * (0.4 + 0.6 * Math.sin(t * s.sp * 6 + s.ph));
    starsCx.beginPath();
    starsCx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    starsCx.fillStyle = `rgba(255,255,255,${a})`;
    starsCx.fill();
  });
  requestAnimationFrame(animateStars);
}
resizeStars();
animateStars();

/* ══════════════════════════════════════════════════
   THREE.JS GLOBE
══════════════════════════════════════════════════ */
const wrap = document.getElementById('globe-canvas-wrap');
const W = wrap.offsetWidth || 460;

const scene   = new THREE.Scene();
const camera  = new THREE.PerspectiveCamera(40, 1, 0.1, 1000);
camera.position.z = 2.6;

const renderer = new THREE.WebGLRenderer({antialias: true, alpha: true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(W, W);
renderer.setClearColor(0x000000, 0);
wrap.appendChild(renderer.domElement);

// Lights
scene.add(new THREE.AmbientLight(0x223355, 1.2));
const sun = new THREE.DirectionalLight(0x99bbff, 1.5);
sun.position.set(4, 2, 5);
scene.add(sun);
const fill = new THREE.DirectionalLight(0x00d4ff, 0.25);
fill.position.set(-3, -1, -3);
scene.add(fill);

// Globe mesh
const globeGeo = new THREE.SphereGeometry(1, 72, 72);
const globeMat = new THREE.MeshPhongMaterial({color: 0x1a3a72, specular: 0x334466, shininess: 25});
const globe    = new THREE.Mesh(globeGeo, globeMat);
scene.add(globe);

// Atmosphere shader (rim glow)
const atmosMat = new THREE.ShaderMaterial({
  vertexShader:`
    varying vec3 vNormal;
    void main(){vNormal=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`
    varying vec3 vNormal;
    void main(){
      float i=pow(max(0.,0.65-dot(vNormal,vec3(0.,0.,1.))),2.);
      gl_FragColor=vec4(0.1,0.5,1.0,i*.9);
    }`,
  blending: THREE.AdditiveBlending,
  side: THREE.BackSide,
  transparent: true,
  depthWrite: false,
});
const atmos = new THREE.Mesh(new THREE.SphereGeometry(1.14, 64, 64), atmosMat);
scene.add(atmos);

// Inner atmosphere
const innerAtm = new THREE.Mesh(
  new THREE.SphereGeometry(1.04, 64, 64),
  new THREE.MeshPhongMaterial({color: 0x0055cc, transparent:true, opacity:.06, depthWrite:false})
);
scene.add(innerAtm);

// Load earth texture
(function loadTexture(){
  const urls = [
    'https://unpkg.com/three-globe@2.31.2/example/img/earth-blue-marble.jpg',
    'https://cdn.jsdelivr.net/npm/three-globe/example/img/earth-day.jpg',
  ];
  let idx = 0;
  const loader = new THREE.TextureLoader();
  function tryLoad(){
    if(idx >= urls.length) return;
    loader.load(urls[idx],(tex)=>{
      globeMat.map = tex;
      globeMat.color.set(0xffffff);
      globeMat.needsUpdate = true;
    },undefined,()=>{idx++;tryLoad();});
  }
  tryLoad();
})();

// Marker
const markerGroup = new THREE.Group();
markerGroup.add(new THREE.Mesh(
  new THREE.SphereGeometry(0.022, 12, 12),
  new THREE.MeshBasicMaterial({color:0x00d4ff})
));
const ringMesh = new THREE.Mesh(
  new THREE.TorusGeometry(0.044, 0.007, 8, 32),
  new THREE.MeshBasicMaterial({color:0x00d4ff, transparent:true, opacity:.55})
);
markerGroup.add(ringMesh);
const outerRing = new THREE.Mesh(
  new THREE.TorusGeometry(0.07, 0.004, 8, 32),
  new THREE.MeshBasicMaterial({color:0x00d4ff, transparent:true, opacity:.25})
);
markerGroup.add(outerRing);
scene.add(markerGroup);

// Lat/lon → local sphere position (matching THREE.SphereGeometry UV mapping)
function latLonTo3D(lat, lon, r) {
  const u   = (lon + 180) / 360;
  const v   = (90 - lat) / 180;
  const phi = u * Math.PI * 2;
  const tht = v * Math.PI;
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.sin(tht),
     r * Math.cos(tht),
     r * Math.cos(phi) * Math.sin(tht)
  );
}

// Globe rotation target (bring lat/lon to face camera at +Z)
// From UV mapping: lon=±180 is at +Z by default
// targetRotY = -(lon+180)*PI/180  brings lon to face camera
// targetRotX = lat*PI/180          tilts lat toward camera
let tRotX = 0, tRotY = 0;
let autoRotate = true;
let autoTimer  = null;
let pulseT     = 0;
let currentIdx = 0;

function setTarget(lat, lon) {
  // Normalize current rotation before snapping
  globe.rotation.x = ((globe.rotation.x + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI;
  globe.rotation.y = ((globe.rotation.y + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI;

  tRotX = lat * Math.PI / 180;
  tRotY = -(lon + 180) * Math.PI / 180;

  // Normalize target to [-PI, PI]
  tRotX = ((tRotX + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI;
  tRotY = ((tRotY + Math.PI) % (Math.PI*2) + Math.PI*2) % (Math.PI*2) - Math.PI;

  autoRotate = false;
  clearTimeout(autoTimer);
  autoTimer = setTimeout(()=>{ autoRotate = true; }, 9000);
}

function lerpAngle(a, b, t) {
  let d = b - a;
  while(d > Math.PI)  d -= Math.PI*2;
  while(d < -Math.PI) d += Math.PI*2;
  return a + d * t;
}

function animate3D() {
  requestAnimationFrame(animate3D);

  if(autoRotate) tRotY += 0.0008;

  globe.rotation.x = lerpAngle(globe.rotation.x, tRotX, 0.038);
  globe.rotation.y = lerpAngle(globe.rotation.y, tRotY, 0.038);
  atmos.rotation.copy(globe.rotation);

  // Update marker world position
  const c = COUNTRIES[currentIdx];
  const lp = latLonTo3D(c.lat, c.lon, 1.025);
  lp.applyEuler(globe.rotation);
  markerGroup.position.copy(lp);
  markerGroup.lookAt(camera.position);

  // Pulse
  pulseT += 0.055;
  const ps = 1 + Math.sin(pulseT) * 0.45;
  ringMesh.scale.setScalar(ps);
  ringMesh.material.opacity = 0.55 - Math.sin(pulseT) * 0.25;
  outerRing.scale.setScalar(1 + Math.sin(pulseT - 0.8) * 0.5);
  outerRing.material.opacity = 0.25 - Math.sin(pulseT - 0.8) * 0.15;

  // Hide marker if on far side
  const dot = lp.clone().normalize().dot(new THREE.Vector3(0,0,1));
  markerGroup.visible = dot > 0.05;

  renderer.render(scene, camera);
}
animate3D();

/* ══════════════════════════════════════════════════
   MINI CLOCKS BUILD
══════════════════════════════════════════════════ */
const miniGrid = document.getElementById('mini-grid');
MINI_CITIES.forEach((m, i) => {
  miniGrid.insertAdjacentHTML('beforeend', `
    <div class="mini-card">
      <div class="mini-flag">${m.flag}</div>
      <div class="mini-time" id="mt${i}">--:--</div>
      <div class="mini-city">${m.city}</div>
    </div>`);
});

/* ══════════════════════════════════════════════════
   CLOCK ENGINE
══════════════════════════════════════════════════ */
let tzAbbrev = {};  // cache: tz → abbreviation from API

function fmtZone(tz) {
  const n = new Date();
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour:'2-digit', minute:'2-digit', second:'2-digit', hour12:true,
    year:'numeric', month:'long', day:'numeric', weekday:'long',
  }).formatToParts(n);
  const get = t => parts.find(p=>p.type===t)?.value ?? '';
  let h = get('hour'); if(h==='24')h='00';
  return {
    h12:  h,
    min:  get('minute'),
    sec:  get('second'),
    ampm: get('dayPeriod').toUpperCase(),
    h24:  new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'2-digit',hour12:false}).format(n).padStart(2,'0'),
    date: `${get('weekday')}, ${get('day')} ${get('month')} ${get('year')}`,
  };
}

function updateClock() {
  const c  = COUNTRIES[currentIdx];
  const ft = fmtZone(c.tz);
  document.getElementById('time-main').textContent = `${ft.h12}:${ft.min}`;
  document.getElementById('time-sec').textContent  = ft.sec;
  document.getElementById('ampm').textContent      = ft.ampm;
  document.getElementById('clock-date').textContent= ft.date;
  const abbr = tzAbbrev[c.tz] ? `${tzAbbrev[c.tz]} · ` : '';
  document.getElementById('tz-label').textContent  = `${abbr}${c.city} · UTC${c.utc}`;

  // UTC bar
  const u = new Date();
  const uh = String(u.getUTCHours()).padStart(2,'0');
  const um = String(u.getUTCMinutes()).padStart(2,'0');
  const us = String(u.getUTCSeconds()).padStart(2,'0');
  document.getElementById('utc-now').textContent = `UTC ${uh}:${um}:${us}`;

  // Mini clocks
  MINI_CITIES.forEach((m,i)=>{
    const t = new Intl.DateTimeFormat('en-US',{timeZone:m.tz,hour:'2-digit',minute:'2-digit',hour12:false}).format(u);
    const el = document.getElementById(`mt${i}`);
    if(el) el.textContent = t==='24:00'?'00:00':t;
  });
}

/* ══════════════════════════════════════════════════
   WORLD TIME API
══════════════════════════════════════════════════ */
async function fetchTZInfo(tz) {
  try {
    const r = await fetch(`https://worldtimeapi.org/api/timezone/${tz}`, {signal: AbortSignal.timeout(5000)});
    if(!r.ok) return;
    const d = await r.json();
    if(d.abbreviation) tzAbbrev[tz] = d.abbreviation;
  } catch(e) { /* API unavailable, use Intl fallback */ }
}

/* ══════════════════════════════════════════════════
   COUNTRY CHANGE
══════════════════════════════════════════════════ */
function changeCountry(idx) {
  currentIdx = idx;
  const c = COUNTRIES[idx];

  // Update badge
  document.getElementById('badge-flag').textContent = c.flag;
  document.getElementById('badge-name').textContent = c.name;
  document.getElementById('badge-city').textContent = `${c.city} · UTC${c.utc}`;

  // Coordinates
  const latStr = Math.abs(c.lat).toFixed(1) + (c.lat>=0?'°N':'°S');
  const lonStr = Math.abs(c.lon).toFixed(1) + (c.lon>=0?'°E':'°W');
  document.getElementById('coord-display').textContent = `${latStr} · ${lonStr}`;

  // Animate time flash
  document.getElementById('time-main').classList.add('flash');
  setTimeout(()=>document.getElementById('time-main').classList.remove('flash'), 300);

  // Move globe
  setTarget(c.lat, c.lon);

  // Fetch API info (non-blocking)
  fetchTZInfo(c.tz);

  updateClock();
}

selectEl.addEventListener('change', e => changeCountry(+e.target.value));

/* ══════════════════════════════════════════════════
   INIT
══════════════════════════════════════════════════ */
changeCountry(0);
setInterval(updateClock, 1000);

/* ══════════════════════════════════════════════════
   RESIZE
══════════════════════════════════════════════════ */
window.addEventListener('resize', () => {
  resizeStars();
  const sz = wrap.offsetWidth;
  renderer.setSize(sz, sz);
});
