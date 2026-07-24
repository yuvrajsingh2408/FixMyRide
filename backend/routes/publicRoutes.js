const express = require('express');
const router = express.Router();
const {
  submitLead,
  getBlogPosts,
  getBlogPostBySlug,
  getTestimonials,
  getCmsContent
} = require('../controllers/publicController');

router.post('/lead', submitLead);
router.get('/blog', getBlogPosts);
router.get('/blog/:slug', getBlogPostBySlug);
router.get('/testimonials', getTestimonials);
router.get('/cms', getCmsContent);

module.exports = router;
