import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';
import { SharedArray } from 'k6/data';

//  Load users from external JSON
const users = new SharedArray('users', function () {
  return JSON.parse(open('./users.json')); // 🔁 path relative to script
});

//  Custom metric for login success
export let loginSuccessRate = new Rate('login_success');

//  Options
export let options = {
  cloud: {
    // Project: Default project
    projectID: 3785788,
    // Test runs with the same name groups test runs together.
    name: 'Login Test - K6',
  },
  thresholds: {
    http_req_duration: ['p(95)<2000'],
    http_req_failed: ['rate<0.01'],
    login_success: ['rate>0.99'],
  },
  scenarios: {
    default: {
      executor: 'constant-vus',
      vus: 10,
      duration: '30s',
    },
  },
};

export default function () {
  const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

  //  Pick a random user for this VU iteration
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
