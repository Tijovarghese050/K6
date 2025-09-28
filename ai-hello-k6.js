import http from 'k6/http';
import { check } from 'k6';

export const options = {
  vus: 1, // Number of virtual users
  duration: '10s', // Duration of the test
};

export default function () {
  const response = http.get('https://test.k6.io');
  
  // Check if the response status is 200
  check(response, {
    'status is 200': (r) => r.status === 200,
  });
}