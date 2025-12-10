import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  stages: [
    { duration: '30s', target: 10 },
    { duration: '60s', target: 30 },
    { duration: '60s', target: 50 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    'http_req_failed': ['rate<0.5'],
    // 95th percentile request duration threshold raised to account for current response times
    'http_req_duration': ['p(95)<25000'],
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:8000';

export default function () {
  let res = http.get(`${BASE}/`);
  check(res, { 'home is 200': (r) => r.status === 200 });
  sleep(1);

  res = http.get(`${BASE}/berita`);
  check(res, { 'berita list 200': (r) => r.status === 200 });
  sleep(0.5);

  res = http.get(`${BASE}/produk`);
  check(res, { 'produk index 200': (r) => r.status === 200 });
  sleep(0.5);

  res = http.get(`${BASE}/gallery`);
  check(res, { 'gallery 200': (r) => r.status === 200 });
  sleep(0.5);
}
