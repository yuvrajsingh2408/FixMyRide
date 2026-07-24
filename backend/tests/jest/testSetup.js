process.env.NODE_ENV = 'test';

// Mock bcryptjs globally for plain-text password comparison in tests
jest.mock('bcryptjs', () => ({
  compare: jest.fn().mockImplementation((plain, hash) => Promise.resolve(plain === hash)),
  hash: jest.fn().mockImplementation((pass) => Promise.resolve(pass)),
  genSalt: jest.fn().mockResolvedValue('mock_salt')
}));

const mongoose = require('mongoose');

// Generic In-Memory database store for models
const dbStore = {};

class MockModel {
  constructor(data = {}) {
    Object.assign(this, data);
    this._id = data._id || 'mock_id_' + Math.random().toString(36).substr(2, 9);
    this.createdAt = new Date();
    this.updatedAt = new Date();
    
    // Default schema fields to mock Mongoose defaults
    if (this.loginAttempts === undefined) this.loginAttempts = 0;
    if (this.twoFactorEnabled === undefined) this.twoFactorEnabled = false;
  }

  static findOne(query) {
    const modelName = this.modelName;
    const list = dbStore[modelName] || [];
    const found = list.find(item => {
      return Object.entries(query).every(([key, val]) => {
        if (val && typeof val === 'object' && val.$gt) {
          return item[key] > val.$gt;
        }
        if (item[key] && item[key]._id && val) {
          return item[key]._id.toString() === val.toString();
        }
        return String(item[key]) === String(val);
      });
    });
    return Promise.resolve(found || null);
  }

  static findById(id) {
    const modelName = this.modelName;
    const list = dbStore[modelName] || [];
    const found = list.find(item => item._id.toString() === id.toString());
    return Promise.resolve(found || null);
  }

  static find(query) {
    const modelName = this.modelName;
    const list = dbStore[modelName] || [];
    return {
      populate: function() { return this; },
      sort: function() { return this; },
      skip: function() { return this; },
      limit: function() { return this; },
      then: function(resolve, reject) {
        return Promise.resolve(list).then(resolve, reject);
      }
    };
  }

  static countDocuments() {
    return Promise.resolve(0);
  }

  async save() {
    const modelName = this.constructor.modelName;
    if (!dbStore[modelName]) {
      dbStore[modelName] = [];
    }
    const list = dbStore[modelName];
    const idx = list.findIndex(item => item._id.toString() === this._id.toString());
    if (idx >= 0) {
      list[idx] = this;
    } else {
      list.push(this);
    }
    return Promise.resolve(this);
  }
}

jest.mock('mongoose', () => {
  const actualMongoose = jest.requireActual('mongoose');
  return {
    ...actualMongoose,
    connect: jest.fn().mockResolvedValue(true),
    disconnect: jest.fn().mockResolvedValue(true),
    connection: {
      readyState: 1,
      host: 'mock-mongodb-cluster',
      collections: {}
    },
    model: jest.fn().mockImplementation((name, schema) => {
      const CustomMock = class extends MockModel {};
      CustomMock.modelName = name;
      if (schema && schema.methods) {
        Object.keys(schema.methods).forEach(method => {
          CustomMock.prototype[method] = schema.methods[method];
        });
      }
      return CustomMock;
    })
  };
});

// Set global Jest timeout
jest.setTimeout(15000);

afterEach(() => {
  // Clear all collections
  for (const key in dbStore) {
    dbStore[key] = [];
  }
});

// Mock external services
jest.mock('../../services/emailService', () => ({
  sendSignupVerification: jest.fn().mockResolvedValue({ success: true }),
  sendVerificationEmail: jest.fn().mockResolvedValue({ success: true }),
  sendPasswordReset: jest.fn().mockResolvedValue({ success: true }),
  send2FaOtp: jest.fn().mockResolvedValue({ success: true }),
  sendMail: jest.fn().mockResolvedValue({ success: true }),
  getBaseTemplate: jest.fn().mockReturnValue('Template content')
}));

jest.mock('../../services/smsService', () => ({
  sendOtp: jest.fn().mockResolvedValue({ success: true, simulated: true }),
  sendSms: jest.fn().mockResolvedValue({ success: true, simulated: true })
}));

jest.mock('../../services/paymentService', () => ({
  createStripeSession: jest.fn().mockResolvedValue({ id: 'cs_test_123', url: 'https://checkout.stripe.com/pay/cs_test_123' }),
  createRazorpayOrder: jest.fn().mockResolvedValue({ id: 'order_test_123', amount: 10000 })
}));

module.exports = {
  dbStore
};
