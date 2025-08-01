import http from 'k6/http'; 
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { SharedArray } from 'k6/data';

// Load users from external JSON file (users.json)
const users = new SharedArray('users', function () {
  return JSON.parse(open('./users.json'));
});

// Custom metric for login success
export let loginSuccessRate = new Rate('login_success');

export let options = {
  cloud: {
    // Project: Default project
    projectID: 3785788,
    // Test runs with the same name groups test runs together.
    name: 'K6 ramping-test',
  },
  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.01'],
    login_success: ['rate>0.99'],
  },
  scenarios: {
    // Ramping VUs from 1 to 50 over 2 minutes, then ramp down to 0 in 1 minute
    ramping: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '2m', target: 50 },  // ramp up to 50 users
        { duration: '1m', target: 0 },   // ramp down to 0 users
      ],
      gracefulRampDown: '30s',
    },

    // Spike test: start at 1 VU, spike instantly to 100 VUs for 30s, then drop to 0
    spike: {
      executor: 'ramping-vus',
      startVUs: 1,
      stages: [
        { duration: '10s', target: 1 },
        { duration: '30s', target: 100 },
        { duration: '20s', target: 0 },
      ],
      gracefulRampDown: '30s',
      startTime: '4m', // starts after ramping test
    },

    // Endurance test (soak): steady 20 VUs for 5 minutes
    endurance: {
      executor: 'constant-vus',
      vus: 20,
      duration: '5m',
      startTime: '5.5m', // starts after spike test
    },
  },
};

export default function () {
  const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

  // Random user selection
  const user = users[Math.floor(Math.random() * users.length)];

  group('Visit login page (optional)', function () {
    http.get(`${BASE_URL}/web/index.php/auth/login`);
  });

  group('Submit login form', function () {
    const payload = JSON.stringify({
      username: user.username,
      password: user.password,
    });

    const headers = {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    };

    const res = http.post(`${BASE_URL}/web/index.php/auth/validate`, payload, { headers });

    const success = check(res, {
      'Status is 200': (r) => r.status === 200,
      'Logged in: HTML includes app shell': (r) =>
        r.body && r.body.includes('<title>OrangeHRM</title>'),
    });

    loginSuccessRate.add(success);
  });

  sleep(1);
}
