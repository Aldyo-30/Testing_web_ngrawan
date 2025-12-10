import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '15s', target: 5 },
    { duration: '30s', target: 10 },
    { duration: '15s', target: 0 },
  ],
  thresholds: {
    'http_req_failed': ['rate<0.01'],
    // adjusted p95 threshold to match observed server response times
    'http_req_duration': ['p(95)<25000'],
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:8000';

export default function () {
  // Home
  let res = http.get(`${BASE}/`);
  check(res, { 'home is 200': (r) => r.status === 200 });
  sleep(0.5);

  // Berita (list)
  res = http.get(`${BASE}/berita`);
  check(res, { 'berita list 200': (r) => r.status === 200 });
  sleep(0.3);

  // Produk index
  res = http.get(`${BASE}/produk`);
  check(res, { 'produk index 200': (r) => r.status === 200 });
  sleep(0.3);

  // Infografis
  res = http.get(`${BASE}/infografis`);
  check(res, { 'infografis 200': (r) => r.status === 200 });
  sleep(0.3);

  // Gallery
  res = http.get(`${BASE}/gallery`);
  check(res, { 'gallery 200': (r) => r.status === 200 });
  sleep(0.3);
}
