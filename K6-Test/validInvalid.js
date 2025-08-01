import http from 'k6/http';
import { check, group, sleep } from 'k6';
import { Rate } from 'k6/metrics';

// Custom metric for login success
export let loginSuccessRate = new Rate('login_success');
export let loginFailureRate = new Rate('login_failure');

export let options = {
  cloud: {
    // Project: Default project
    projectID: 3785788,
    // Test runs with the same name groups test runs together.
    name: 'Valid/Invalid Login Test - K6',
  },
  thresholds: {
    http_req_duration: ['p(95)<500', 'avg<200'],
    http_req_failed: ['rate<0.01'],
    login_success: ['rate>0.99'],
    login_failure: ['rate<0.01'],  // failure rate for invalid logins should be low
  },
  scenarios: {
    default: {
      executor: 'constant-vus',
      vus: 10,
      duration: '30s',
    },
  },
};

const BASE_URL = 'https://opensource-demo.orangehrmlive.com';

// Credentials to test
const validUser = { username: 'user1', password: 'pass1' };
const invalidUser = { username: 'userX', password: 'passX' };

export default function () {
  // Optional: visit login page first
  http.get(`${BASE_URL}/web/index.php/auth/login`);

  // Test valid credentials
  group('Login with valid credentials', function () {
    const payload = JSON.stringify({
      username: validUser.username,
      password: validUser.password,
    });

    const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };

    const res = http.post(`${BASE_URL}/web/index.php/auth/validate`, payload, { headers });

    const success = check(res, {
      'Status is 200': (r) => r.status === 200,
      'Body indicates successful login': (r) => r.body && r.body.includes('<title>OrangeHRM</title>'),
    });

    loginSuccessRate.add(success);
  });

  // Test invalid credentials
  group('Login with invalid credentials', function () {
    const payload = JSON.stringify({
      username: invalidUser.username,
      password: invalidUser.password,
    });

    const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };

    const res = http.post(`${BASE_URL}/web/index.php/auth/validate`, payload, { headers });

    const failure = check(res, {
      'Status is 401': (r) => r.status === 401,
      'Body contains error message': (r) => r.body && r.body.toLowerCase().includes('invalid') || r.body.toLowerCase().includes('unauthorized'),
    });

    loginFailureRate.add(!failure); // track failed invalid login tests as "failures"
  });

  sleep(1);
}
