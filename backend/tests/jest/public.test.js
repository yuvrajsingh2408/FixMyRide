require('./testSetup');
const request = require('supertest');
const app = require('../../app');

describe('FixMyRide Public Marketing & Landing Endpoints', () => {

  // 1. Lead Form Submissions
  describe('POST /api/v1/public/lead', () => {
    test('Saves newsletter and contact form inquiries', async () => {
      const res = await request(app)
        .post('/api/v1/public/lead')
        .send({
          type: 'Newsletter',
          email: 'testnewsletter@fmr.com'
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe('testnewsletter@fmr.com');
    });
  });

  // 2. Blog search filters
  describe('GET /api/v1/public/blog', () => {
    test('Lists published articles in category safety', async () => {
      const res = await request(app)
        .get('/api/v1/public/blog?category=Safety');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
    });
  });

  // 3. Testimonials checks
  describe('GET /api/v1/public/testimonials', () => {
    test('Retrieves positive reviews from clients lists', async () => {
      const res = await request(app)
        .get('/api/v1/public/testimonials');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });
  });

  // 4. CMS content check
  describe('GET /api/v1/public/cms', () => {
    test('Retrieves landing hero copy text block', async () => {
      const res = await request(app)
        .get('/api/v1/public/cms');

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.hero.title).toBeDefined();
    });
  });
});
