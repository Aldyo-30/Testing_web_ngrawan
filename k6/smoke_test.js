import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
  vus: 1,
  duration: '15s',
  thresholds: {
    'http_req_failed': ['rate<0.5'],
  },
  httpDebug: 'full',
};

const BASE = __ENV.BASE_URL || 'http://localhost:8000';

export default function () {
  let res = http.get(`${BASE}/`);
  check(res, { 'home is 200': (r) => r.status === 200 });
  sleep(0.5);

  res = http.get(`${BASE}/berita`);
  check(res, { 'berita 200': (r) => r.status === 200 });
  sleep(0.3);

  res = http.get(`${BASE}/produk`);
  check(res, { 'produk 200': (r) => r.status === 200 });
  sleep(0.3);

  res = http.get(`${BASE}/infografis`);
  check(res, { 'infografis 200': (r) => r.status === 200 });
  sleep(0.3);
}
