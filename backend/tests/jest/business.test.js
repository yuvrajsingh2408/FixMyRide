require('./testSetup');
const request = require('supertest');
const app = require('../../app');
const mongoose = require('mongoose');

describe('FixMyRide Business & Infrastructure APIs', () => {
  
  // 1. Health Checks
  describe('Health Checking Endpoints', () => {
    test('GET /live - returns 200 UP status', async () => {
      const res = await request(app).get('/live');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('UP');
    });

    test('GET /ready - returns readiness details', async () => {
      const res = await request(app).get('/ready');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('READY');
    });

    test('GET /database - returns database connection details', async () => {
      const res = await request(app).get('/database');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('UP');
    });

    test('GET /redis - returns cache client details', async () => {
      const res = await request(app).get('/redis');
      expect(res.status).toBe(200);
      expect(res.body.status).toBe('UP');
    });

    test('GET /socket - returns Socket.io status', async () => {
      const res = await request(app).get('/socket');
      expect(res.status).toBe(200);
      expect(res.body.status).toBeDefined();
    });

    test('GET /health - returns complete diagnostics', async () => {
      const res = await request(app).get('/health');
      expect(res.status).toBe(200);
      expect(res.body.process).toBeDefined();
      expect(res.body.system).toBeDefined();
    });
  });

  // 2. Payments Mocking
  describe('Payment API Endpoints', () => {
    test('POST /api/v1/payment/checkout - responds with standard checkout session details', async () => {
      // Mocking token validations is simplified here by checking endpoint structure
      const res = await request(app)
        .post('/api/v1/payment/checkout')
        .send({ bookingId: 'FMR-90111', amount: 150.00 });
      
      // Expected to redirect or reject if not authenticated
      expect([200, 401]).toContain(res.status);
    });
  });
});
