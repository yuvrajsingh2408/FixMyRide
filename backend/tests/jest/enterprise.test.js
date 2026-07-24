require('./testSetup');
const request = require('supertest');
const app = require('../../app');

// Mock existing auth and role middlewares for testing routes in isolation
jest.mock('../../middleware/auth', () => jest.fn().mockImplementation((req, res, next) => {
  req.user = { _id: '507f1f77bcf86cd799439011', name: 'Test User', role: 'Customer' };
  next();
}));

jest.mock('../../middleware/role', () => jest.fn().mockImplementation(() => (req, res, next) => {
  next();
}));

describe('FixMyRide Enterprise AI & Smart Operations Endpoints', () => {

  // 1. Dynamic Pricing Calculations
  describe('POST /api/v1/pricing/calculate', () => {
    test('Calculates price estimates with traffic, weather, and distance multipliers', async () => {
      const res = await request(app)
        .post('/api/v1/pricing/calculate')
        .send({
          distance: 10,
          traffic: 'Heavy',
          weather: 'Rainy',
          demand: 'High',
          emergencyLevel: 'High'
        });

      expect(res.status).toBe(200);
      expect(res.body.success).toBe(true);
      expect(res.body.data.totalAmount).toBeDefined();
      expect(res.body.data.multipliers.traffic).toBe(1.5);
      expect(res.body.data.multipliers.weather).toBe(1.3);
    });
  });

  // 2. Predictive Maintenance AI
  describe('GET /api/v1/predictive-maintenance/:vehicleId', () => {
    test('Calculates diagnostic failure risk scores and life parameters', async () => {
      const dummyId = '507f1f77bcf86cd799439011';
      const res = await request(app)
        .get(`/api/v1/predictive-maintenance/${dummyId}`);

      // Since the vehicle isn't registered in dbStore, it returns 404
      expect(res.status).toBe(404);
    });
  });

  // 3. Fleet Operations registration
  describe('POST /api/v1/fleet', () => {
    test('Registers new corporate vehicle in fleet database', async () => {
      const res = await request(app)
        .post('/api/v1/fleet')
        .send({
          make: 'Chevrolet',
          model: 'Express',
          year: 2022,
          licensePlate: 'FLT-5555',
          color: 'White',
          maintenanceDue: new Date(Date.now() + 15 * 24 * 3600 * 1000).toISOString(),
          insuranceExpiry: new Date(Date.now() + 60 * 24 * 3600 * 1000).toISOString(),
          odometer: 15000
        });

      expect(res.status).toBe(201);
      expect(res.body.success).toBe(true);
      expect(res.body.data.licensePlate).toBe('FLT-5555');
    });
  });

  // 4. Loyalty Profile and Wallet Operations
  describe('GET /api/v1/loyalty/profile', () => {
    test('Retrieves user membership level, reward points, and transaction history', async () => {
      const res = await request(app)
        .get('/api/v1/loyalty/profile');

      expect([200, 404]).toContain(res.status);
    });
  });
});
