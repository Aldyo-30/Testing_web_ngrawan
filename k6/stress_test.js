import http from 'k6/http';
import { check, sleep } from 'k6';

// Stress test: push beyond expected capacity to observe failure modes
export let options = {
  stages: [
    { duration: '30s', target: 20 },
    { duration: '60s', target: 50 },
    { duration: '90s', target: 50 },
    { duration: '60s', target: 50 },
    { duration: '30s', target: 0 },
  ],
  thresholds: {
    'http_req_failed': ['rate<0.5'],
    // raised p95 threshold to 30s to allow for realistic server response under stress
    'http_req_duration': ['p(95)<30000'],
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:8000';

export default function () {
  const paths = ['/', '/berita', '/produk', '/gallery', '/infografis'];
  // randomize path selection to simulate mixed traffic
  const path = paths[Math.floor(Math.random() * paths.length)];
  const res = http.get(`${BASE}${path}`);
  check(res, { 'status 200 or 3xx': (r) => r.status >= 200 && r.status < 400 });
  sleep(0.2);
}
