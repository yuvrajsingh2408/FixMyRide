require('./testSetup');
const request = require('supertest');
const app = require('../../app');
const User = require('../../models/User');

describe('FixMyRide Authentication API Endpoints', () => {
  const weakPasswordUser = {
    name: 'Weak User',
    email: 'weak@test.com',
    password: '123',
    role: 'Customer'
  };

  const strongPasswordUser = {
    name: 'Strong User',
    email: 'strong@test.com',
    password: 'SecurePass123!',
    role: 'Customer'
  };

  test('POST /api/v1/auth/register - Rejects weak password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(weakPasswordUser);

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toContain('Validation failed.');
  });

  test('POST /api/v1/auth/register - Succeeds with strong password', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send(strongPasswordUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe(strongPasswordUser.email);
  });

  test('POST /api/v1/auth/login - Increments login attempts and locks account on 5 failures', async () => {
    // 1. Create a user
    const user = new User({
      name: 'Lockout User',
      email: 'lockout@test.com',
      password: 'SecurePass123!',
      isVerified: true
    });
    await user.save();

    // 2. Submit wrong password 5 times
    for (let i = 0; i < 4; i++) {
      const res = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: 'lockout@test.com', password: 'wrong' });
      expect(res.status).toBe(400);
      expect(res.body.message).toBe('Invalid email or password.');
    }

    // 5th attempt locks the account
    const lockRes = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'lockout@test.com', password: 'wrong' });
    expect(lockRes.status).toBe(400);
    expect(lockRes.body.message).toContain('Account locked. Too many failed login attempts.');

    // 6th attempt should block immediately due to lockout duration
    const subsequentRes = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'lockout@test.com', password: 'SecurePass123!' });
    expect(subsequentRes.status).toBe(400);
    expect(subsequentRes.body.message).toContain('Account is temporarily locked');
  });

  test('POST /api/v1/auth/login & /verify-2fa - Handles 2FA OTP prompt & verification', async () => {
    // 1. Create user with 2FA enabled
    const user = new User({
      name: '2FA User',
      email: 'twofactor@test.com',
      password: 'SecurePass123!',
      isVerified: true,
      twoFactorEnabled: true
    });
    await user.save();

    // 2. Log in
    const loginRes = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'twofactor@test.com', password: 'SecurePass123!' });

    expect(loginRes.status).toBe(200);
    expect(loginRes.body.data.twoFactorRequired).toBe(true);
    expect(loginRes.body.data.userId).toBe(user._id.toString());

    // 3. Find the saved OTP in db
    const updatedUser = await User.findById(user._id);
    expect(updatedUser.otpSecret).toBeDefined();

    // 4. Verify OTP
    const verifyRes = await request(app)
      .post('/api/v1/auth/verify-2fa')
      .send({
        userId: user._id.toString(),
        otp: updatedUser.otpSecret
      });

    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.data.accessToken).toBeDefined();
    expect(verifyRes.body.data.user.email).toBe('twofactor@test.com');
  });
});
