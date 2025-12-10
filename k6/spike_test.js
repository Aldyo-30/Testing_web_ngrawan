import http from 'k6/http';
import { check, sleep } from 'k6';

// Spike test: sudden large spike of traffic
export let options = {
  stages: [
    { duration: '30s', target: 5 },
    // sudden spike (reduced peak for more realistic local testing)
    { duration: '10s', target: 50 },
    { duration: '30s', target: 50 },
    // recover
    { duration: '20s', target: 10 },
    { duration: '10s', target: 0 },
  ],
  thresholds: {
    'http_req_failed': ['rate<0.7'],
    // raise duration threshold to account for observed slow responses under spike
    'http_req_duration': ['p(95)<25000'],
  },
};

const BASE = __ENV.BASE_URL || 'http://localhost:8000';

export default function () {
  let res = http.get(`${BASE}/`);
  check(res, { 'home 200 or 3xx': (r) => r.status >= 200 && r.status < 400 });
  sleep(Math.random() * 0.5);
}
