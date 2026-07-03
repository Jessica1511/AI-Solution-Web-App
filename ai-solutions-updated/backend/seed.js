require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');
const Enquiry = require('./models/Enquiry');
const Service = require('./models/Service');
const Event = require('./models/Event');
const Portfolio = require('./models/Portfolio');
const Gallery = require('./models/Gallery');
const Registration = require('./models/Registration');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ai-solutions';

const sampleEnquiries = [
  {
    name: 'Sarah Mitchell',
    email: 'sarah.mitchell@techcorp.com',
    phone: '+44 7700 900001',
    companyName: 'TechCorp UK',
    country: 'United Kingdom',
    jobTitle: 'Head of Digital Transformation',
    jobDetails: 'We are looking to implement an AI-powered customer service chatbot integrated with our existing CRM.',
    status: 'new'
  },
  {
    name: 'Ahmad Al-Farsi',
    email: 'ahmad@innovatetech.ae',
    phone: '+971 50 123 4567',
    companyName: 'InnovateTech UAE',
    country: 'United Arab Emirates',
    jobTitle: 'CTO',
    jobDetails: 'Interested in predictive analytics for our supply chain. We process over 50,000 orders daily.',
    status: 'in-progress'
  },
  {
    name: 'Priya Sharma',
    email: 'priya.sharma@finserve.in',
    phone: '+91 98765 43210',
    companyName: 'FinServe India',
    country: 'India',
    jobTitle: 'VP Technology',
    jobDetails: 'We need a fraud detection system using machine learning for our payment processing platform.',
    status: 'resolved'
  }
];

const sampleServices = [
  {
    name: 'Artificial Intelligence Solutions',
    icon: '🤖',
    description: 'Custom AI solutions including machine learning, deep learning, automation, and predictive analytics.',
    price: 'NPR 50,000',
    features: ['Machine Learning Models', 'Business Automation', 'Predictive Analytics', 'AI Consulting'],
    category: 'ai',
    active: true
  },
  {
    name: 'Web Development',
    icon: '💻',
    description: 'Modern and responsive websites built with latest technologies and best practices.',
    price: 'NPR 25,000',
    features: ['Business Websites', 'E-Commerce', 'Admin Dashboard', 'SEO Optimization'],
    category: 'web',
    active: true
  },
  {
    name: 'Mobile App Development',
    icon: '📱',
    description: 'Android and iOS applications designed for performance and scalability.',
    price: 'NPR 75,000',
    features: ['Android Apps', 'iOS Apps', 'Flutter Development', 'App Maintenance'],
    category: 'mobile',
    active: true
  },
  {
    name: 'Cyber Security',
    icon: '🔐',
    description: 'Protect your business with advanced security solutions and assessments.',
    price: 'NPR 40,000',
    features: ['Security Audit', 'Vulnerability Assessment', 'Penetration Testing', 'Security Consulting'],
    category: 'security',
    active: true
  },
  {
    name: 'Cloud Solutions',
    icon: '☁️',
    description: 'Cloud deployment and infrastructure management for modern businesses.',
    price: 'NPR 35,000',
    features: ['AWS Deployment', 'Azure Services', 'Cloud Migration', 'Cloud Security'],
    category: 'cloud',
    active: true
  },
  {
    name: 'Data Analytics',
    icon: '📊',
    description: 'Turn raw data into actionable insights for better business decisions.',
    price: 'NPR 30,000',
    features: ['Business Intelligence', 'Power BI Dashboards', 'Data Visualization', 'Reporting Systems'],
    category: 'data',
    active: true
  }
];

const sampleEvents = [
  {
    name: 'AI Training Bootcamp',
    description: 'Intensive AI and Machine Learning training for students and professionals.',
    date: '2026-07-01',
    time: '09:00 AM',
    status: 'ongoing',
    registrationOpen: true,
    location: 'Kathmandu Tech Hub'
  },
  {
    name: 'Cyber Security Workshop',
    description: 'Learn practical cybersecurity, ethical hacking, and digital defense.',
    date: '2026-07-05',
    time: '10:00 AM',
    status: 'ongoing',
    registrationOpen: true,
    location: 'Online (Zoom)'
  },
  {
    name: 'Web Development Masterclass',
    description: 'Full-stack web development training with React and Node.js.',
    date: '2026-08-14',
    time: '10:00 AM',
    status: 'upcoming',
    registrationOpen: true,
    location: 'AI Solutions Office'
  },
  {
    name: 'Startup & Innovation Summit',
    description: 'Networking event for entrepreneurs, innovators, and technology enthusiasts.',
    date: '2026-09-22',
    time: '09:00 AM',
    status: 'upcoming',
    registrationOpen: true,
    location: 'Kathmandu Convention Center'
  }
];

const samplePortfolio = [
  {
    name: 'AutoVision QC System',
    icon: '🏭',
    description: 'A real-time computer-vision quality control system deployed on the production line, catching defects as parts move down the belt.',
    client: 'Tier-1 Automotive Supplier',
    category: 'AI',
    tags: ['PyTorch', 'OpenCV', 'NVIDIA Jetson', 'TensorRT'],
    stats: [{ num: '78%', lbl: 'Faster inspection' }, { num: '31%', lbl: 'Lower scrap rate' }],
    active: true
  },
  {
    name: 'FraudGuard ML',
    icon: '🏦',
    description: 'A streaming fraud-detection pipeline that scores every transaction in real time as it flows through the payments system.',
    client: 'UK Fintech',
    category: 'AI',
    tags: ['XGBoost', 'Kafka', 'AWS SageMaker', 'Evidently AI'],
    stats: [{ num: '99.3%', lbl: 'Precision' }, { num: '£18M', lbl: 'Saved (yr 1)' }],
    active: true
  },
  {
    name: 'RetailIQ Demand Engine',
    icon: '🛒',
    description: 'A demand-forecasting platform covering thousands of SKUs across hundreds of stores.',
    client: 'National UK Retailer',
    category: 'Analytics',
    tags: ['Prophet', 'BigQuery', 'Looker', 'dbt'],
    stats: [{ num: '14,000', lbl: 'SKUs forecast' }, { num: '£4.2M', lbl: 'Saved annually' }],
    active: true
  },
  {
    name: 'ClinicalRead NLP',
    icon: '🏥',
    description: 'An NLP system that automatically extracts structured clinical codes from free-text doctor notes.',
    client: 'NHS Trust',
    category: 'AI',
    tags: ['spaCy', 'BERT', 'Azure', 'HL7 FHIR'],
    stats: [{ num: '12M', lbl: 'Notes processed' }, { num: '65%', lbl: 'Less coding time' }],
    active: true
  }
];

const sampleGallery = [
  {
    title: 'AI Training Bootcamp Session',
    imageUrl: 'image/image.png',
    description: 'Participants at the AI Training Bootcamp learning machine learning fundamentals.',
    category: 'events'
  },
  {
    title: 'Cyber Security Workshop',
    imageUrl: 'image/image copy.png',
    description: 'Hands-on cybersecurity workshop with practical exercises.',
    category: 'events'
  },
  {
    title: 'Team Collaboration',
    imageUrl: 'image/image copy 2.png',
    description: 'Our team working together on a client project.',
    category: 'office'
  },
  {
    title: 'Client Presentation',
    imageUrl: 'image/image copy 3.png',
    description: 'Presenting AI solutions to a potential client.',
    category: 'events'
  },
  {
    title: 'Innovation Summit',
    imageUrl: 'image/image copy 4.png',
    description: 'Our booth at the Startup & Innovation Summit.',
    category: 'events'
  },
  {
    title: 'Office Building',
    imageUrl: 'image/image copy 5.png',
    description: 'AI Solutions Ltd headquarters in Kathmandu.',
    category: 'office'
  }
];

const sampleRegistrations = [
  {
    name: 'Rajesh Kumar',
    email: 'rajesh@example.com',
    phone: '+977 9841234567',
    program: 'AI Training Bootcamp',
    status: 'confirmed'
  },
  {
    name: 'Sita Sharma',
    email: 'sita@example.com',
    phone: '+977 9851234567',
    program: 'Cyber Security Workshop',
    status: 'pending'
  },
  {
    name: 'Amit Patel',
    email: 'amit@example.com',
    phone: '+91 9876543210',
    program: 'Web Development Masterclass',
    status: 'pending'
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    await Admin.deleteMany({});
    await Enquiry.deleteMany({});
    await Service.deleteMany({});
    await Event.deleteMany({});
    await Portfolio.deleteMany({});
    await Gallery.deleteMany({});
    await Registration.deleteMany({});
    console.log('🗑️  Cleared all existing data');

    await Admin.create({
      username: 'admin',
      email: 'admin@ai-solutions.co.uk',
      password: 'Admin@12345'
    });
    console.log('👤 Admin created: admin / Admin@12345');

    await Enquiry.insertMany(sampleEnquiries);
    console.log(`📋 Created ${sampleEnquiries.length} sample enquiries`);

    await Service.insertMany(sampleServices);
    console.log(`🛠️  Created ${sampleServices.length} sample services`);

    await Event.insertMany(sampleEvents);
    console.log(`📅 Created ${sampleEvents.length} sample events`);

    await Portfolio.insertMany(samplePortfolio);
    console.log(`📁 Created ${samplePortfolio.length} sample portfolio items`);

    await Gallery.insertMany(sampleGallery);
    console.log(`🖼️  Created ${sampleGallery.length} sample gallery images`);

    await Registration.insertMany(sampleRegistrations);
    console.log(`📝 Created ${sampleRegistrations.length} sample registrations`);

    console.log('\n✨ Database seeded successfully!');
    console.log('   Login: admin / Admin@12345');
  } catch (err) {
    console.error('❌ Seed error:', err.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

seed();
