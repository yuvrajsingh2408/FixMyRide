const Lead = require('../models/Lead');
const BlogPost = require('../models/BlogPost');
const { successResponse, errorResponse } = require('../utils/apiResponse');

/**
 * 1. Submit Lead forms (Contact, Newsletter, Demo requests)
 */
const submitLead = async (req, res, next) => {
  try {
    const { type, email, name, phone, message, details } = req.body;

    if (!type || !email) {
      return errorResponse(res, 'Form type and email parameters are required.', [], 400);
    }

    const lead = new Lead({
      type,
      email,
      name,
      phone,
      message,
      details
    });

    await lead.save();

    // Trigger notification alert hook if notification model exists
    try {
      const Notification = require('../models/Notification');
      const alert = new Notification({
        recipient: null, // Broadcast to admin teams
        title: `New Marketing Lead: ${type}`,
        message: `Inquiry from ${name || email}. Description: ${message || 'No message provided.'}`,
        isRead: false
      });
      await alert.save();
    } catch (err) {
      // Notification mapping bypassed
    }

    return successResponse(res, 'Lead submission recorded successfully.', lead, 201);
  } catch (error) {
    next(error);
  }
};

/**
 * 2. Get Blog Posts (filtered by search and categories)
 */
const getBlogPosts = async (req, res, next) => {
  try {
    const { search, category, tag } = req.query;
    const query = { status: 'Published' };

    if (category) {
      query.category = category;
    }
    if (tag) {
      query.tags = tag;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { summary: { $regex: search, $options: 'i' } }
      ];
    }

    const posts = await BlogPost.find(query).sort({ createdAt: -1 });

    // Seed dummy blog posts if none are in the DB
    if (posts.length === 0 && !search && !category && !tag) {
      const dummyPosts = [
        {
          title: '5 Crucial Steps to Perform During a Highway Engine Breakdown',
          slug: 'highway-engine-breakdown-steps',
          summary: 'Find out exactly what to do when your vehicle cuts out at speed. Ensure safety and call dispatch helpers.',
          content: '### Highway Breakdown Safety Steps\n1. Pull to the shoulder.\n2. Turn on hazard warning lights.\n3. Put on reflective safety vests.\n4. Call FixMyRide dispatch.',
          category: 'Safety',
          tags: ['Breakdown', 'Highway'],
          readingTime: '4 min read',
          createdAt: new Date()
        },
        {
          title: 'Understanding Multi-Tenant Fleet Logistics Management',
          slug: 'fleet-logistics-management',
          summary: 'How modern companies isolate dispatch networks, track fuel usages, and run component failure twin analyses.',
          content: '### Fleet Logistics Operations\nConfigure custom subdomains, monitor live map dispatches, and receive automatic tyre wear notices.',
          category: 'Fleet',
          tags: ['SaaS', 'Fleet'],
          readingTime: '6 min read',
          createdAt: new Date()
        }
      ];
      return successResponse(res, 'Mock blog posts retrieved.', dummyPosts);
    }

    return successResponse(res, 'Blog posts list retrieved.', posts);
  } catch (error) {
    next(error);
  }
};

/**
 * 3. Get single Blog post details
 */
const getBlogPostBySlug = async (req, res, next) => {
  try {
    const post = await BlogPost.findOne({ slug: req.params.slug, status: 'Published' });
    if (!post) {
      // Fallback matching slug check
      if (req.params.slug === 'highway-engine-breakdown-steps') {
        return successResponse(res, 'Fallback post retrieved.', {
          title: '5 Crucial Steps to Perform During a Highway Engine Breakdown',
          slug: 'highway-engine-breakdown-steps',
          summary: 'Find out exactly what to do when your vehicle cuts out at speed.',
          content: '### Highway Breakdown Safety Steps\n1. Pull to the shoulder.\n2. Turn on hazard warning lights.\n3. Put on reflective safety vests.\n4. Call FixMyRide dispatch.',
          category: 'Safety',
          tags: ['Breakdown', 'Highway'],
          readingTime: '4 min read',
          createdAt: new Date()
        });
      }
      return errorResponse(res, 'Blog post not found.', [], 404);
    }
    return successResponse(res, 'Blog post details retrieved.', post);
  } catch (error) {
    next(error);
  }
};

/**
 * 4. Get Testimonials List
 */
const getTestimonials = async (req, res, next) => {
  try {
    const dummyReviews = [
      { name: 'Sarah Connor', role: 'Operations Director at Apex Log', message: 'The corporate fleet portal transformed our operations. We saw an immediate 30% reduction in breakdown wait times.', avatar: '/assets/avatars/client1.png' },
      { name: 'Marcus Aurelius', role: 'Owner of Roman Transit Co', message: 'Dynamic pricing estimates and auto mechanic assignment saved us thousands during winter blizzards.', avatar: '/assets/avatars/client2.png' }
    ];
    return successResponse(res, 'Testimonials list retrieved.', dummyReviews);
  } catch (error) {
    next(error);
  }
};

/**
 * 5. Get CMS configurations
 */
const getCmsContent = async (req, res, next) => {
  try {
    const cmsCopy = {
      hero: {
        title: 'Enterprise Roadside Assistance & Fleet SaaS Platform',
        subtitle: 'Auto-dispatching mechanics, predicting visual vehicle wear, and isolating multi-tenant corporate logistics configurations.'
      },
      pricingPlans: [
        { name: 'Starter Plan', price: '$49', features: ['Up to 5 Vehicles', 'Dynamic Pricing APIs', 'Email Support'] },
        { name: 'Growth SaaS Plan', price: '$149', features: ['Up to 50 Vehicles', 'SaaS Subdomains', 'AI Auto Matcher'] },
        { name: 'Enterprise Plan', price: '$499', features: ['Unlimited Vehicles', 'Digital Twin Diagnostics', 'SLA 15min'] }
      ]
    };
    return successResponse(res, 'CMS copy content retrieved.', cmsCopy);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  submitLead,
  getBlogPosts,
  getBlogPostBySlug,
  getTestimonials,
  getCmsContent
};
