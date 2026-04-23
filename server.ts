import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import { JobModel } from './models/Job';
import { FollowModel } from './models/Follow';
import { AlertModel } from './models/Alert';
import { SavedJobModel } from './models/SavedJob';
import { ApplicationModel } from './models/Application';
import { UserModel } from './models/User';
import dotenv from 'dotenv';
import { db as localDb } from './lib/localDb';


dotenv.config();

console.log("MONGO CHECK:", process.env.MONGODB_URI);

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('MONGODB_URI not found in environment variables. Falling back to mock data.');
    return false;
  }
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB');
    
    // Seed initial data if empty
    const count = await JobModel.countDocuments();
    if (count === 0) {
      await JobModel.insertMany([
        {
          title: 'Senior Frontend Engineer',
          company: 'Microsoft',
          logo: 'https://picsum.photos/seed/microsoft/100/100',
          location: 'Redmond, WA',
          type: 'Full-time',
          salary: '$150k - $200k',
          postedAt: '2 days ago',
          category: 'Engineering',
          description: 'Join our core platform team to build the future of productivity.',
          requirements: ['React', 'TypeScript', 'Node.js'],
          views: 1250
        },
        {
          title: 'Senior UX/UI Designer',
          company: 'Apple',
          logo: 'https://picsum.photos/seed/apple/100/100',
          location: 'Cupertino, CA',
          type: 'Full-time',
          salary: '$140k - $190k',
          postedAt: '1 day ago',
          category: 'Design',
          description: 'Design beautiful and intuitive experiences for millions of users.',
          requirements: ['Figma', 'User Research', 'Prototyping'],
          views: 3400
        },
        {
          title: 'Full Stack Software Developer',
          company: 'Stripe',
          logo: 'https://picsum.photos/seed/stripe/100/100',
          location: 'San Francisco, CA',
          type: 'Full-time',
          salary: '$160k - $210k',
          postedAt: 'Just now',
          category: 'Engineering',
          description: 'Build economic infrastructure for the internet. Work on complex payment systems and global APIs.',
          requirements: ['Ruby on Rails', 'React', 'Go', 'Distributed Systems'],
          views: 890
        },
        {
          title: 'Backend Software Developer',
          company: 'Netflix',
          logo: 'https://picsum.photos/seed/netflix/100/100',
          location: 'Los Gatos, CA',
          type: 'Remote',
          salary: '$180k - $250k',
          postedAt: '3 hours ago',
          category: 'Engineering',
          description: 'Help us scale our streaming infrastructure to hundreds of millions of users globally.',
          requirements: ['Java', 'Spring Boot', 'AWS', 'Microservices'],
          views: 5600
        },
        {
          title: 'Software Developer (Systems)',
          company: 'Google',
          logo: 'https://picsum.photos/seed/google/100/100',
          location: 'Mountain View, CA',
          type: 'Full-time',
          salary: '$170k - $230k',
          postedAt: '6 hours ago',
          category: 'Engineering',
          description: 'Work on the low-level systems that power Googles search and cloud infrastructure.',
          requirements: ['C++', 'Rust', 'Operating Systems', 'Networking'],
          views: 4200
        },
        {
          title: 'React Native Developer',
          company: 'Airbnb',
          logo: 'https://picsum.photos/seed/airbnb/100/100',
          location: 'San Francisco, CA',
          type: 'Contract',
          salary: '$100/hr - $150/hr',
          postedAt: '12 hours ago',
          category: 'Engineering',
          description: 'Help us build seamless mobile experiences for travelers around the world.',
          requirements: ['React Native', 'JavaScript', 'Mobile UI/UX'],
          views: 1500
        },
        {
          title: 'Frontend Developer',
          company: 'HubSpot',
          logo: 'https://picsum.photos/seed/hubspot/100/100',
          location: 'Cambridge, MA',
          type: 'Full-time',
          salary: '$130k - $170k',
          postedAt: '1 day ago',
          category: 'Engineering',
          description: 'Build powerful marketing tools that help small businesses grow.',
          requirements: ['Vue.js', 'CSS', 'Accessibility'],
          views: 2100
        },
        {
          title: 'Software Developer (AI/ML)',
          company: 'OpenAI',
          logo: 'https://picsum.photos/seed/openai/100/100',
          location: 'San Francisco, CA',
          type: 'Full-time',
          salary: '$200k - $300k',
          postedAt: '4 hours ago',
          category: 'Engineering',
          description: 'Build the systems that train and serve the worlds most advanced AI models.',
          requirements: ['Python', 'PyTorch', 'CUDA', 'Distributed Computing'],
          views: 9800
        },
        {
          title: 'Growth Marketing Manager',
          company: 'HubSpot',
          logo: 'https://picsum.photos/seed/hubspot/100/100',
          location: 'Remote',
          type: 'Full-time',
          salary: '$110k - $150k',
          postedAt: '2 days ago',
          category: 'Marketing',
          description: 'Drive user acquisition and expansion for our global CRM products.',
          requirements: ['SEO', 'Content Strategy', 'Analytics'],
          views: 430
        },
        {
          title: 'Customer Support Lead',
          company: 'Airbnb',
          logo: 'https://picsum.photos/seed/airbnb/100/100',
          location: 'Dublin, Ireland',
          type: 'Full-time',
          salary: '$80k - $110k',
          postedAt: '1 day ago',
          category: 'Support',
          description: 'Provide exceptional help to our community of hosts and travelers.',
          requirements: ['Empathy', 'Communication', 'Conflict Resolution'],
          views: 670
        },
        {
          title: 'Email Marketing Specialist',
          company: 'Stripe',
          logo: 'https://picsum.photos/seed/stripe/100/100',
          location: 'New York, NY',
          type: 'Contract',
          salary: '$60/hr - $90/hr',
          postedAt: '1 week ago',
          category: 'Marketing',
          description: 'Design and execute sophisticated email drip campaigns for global segments.',
          requirements: ['HTML', 'Copywriting', 'A/B Testing'],
          views: 200
        },
        {
          title: 'Technical Support Engineer',
          company: 'Microsoft',
          logo: 'https://picsum.photos/seed/microsoft/100/100',
          location: 'Prague, CZ',
          type: 'Full-time',
          salary: '$90k - $130k',
          postedAt: '12 hours ago',
          category: 'Support',
          description: 'Solve complex technical issues for Azure enterprise customers.',
          requirements: ['Cloud Computing', 'Troubleshooting', 'Customer Service'],
          views: 1100
        }
      ]);
      console.log('Seeded initial job data to MongoDB');
    }
    return true;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    return false;
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  // Initialize Local DB for persistence fallback
  await localDb.init();
  
  const isDBConnected = await connectDB();

  app.use(express.json());

  // API Routes
  app.get('/api/health', (req, res) => {
    res.json({ 
      status: 'ok', 
      database: isDBConnected ? 'connected' : 'mock_fallback',
      databaseType: isDBConnected ? 'mongodb' : 'in_memory',
      message: isDBConnected ? 'Connected to live MongoDB' : 'No MONGODB_URI found. Using in-memory mock data.',
      timestamp: new Date().toISOString() 
    });
  });

  app.get('/api/jobs', async (req, res) => {
    const { title, location, category, company } = req.query;
    
    if (isDBConnected) {
      try {
        let query: any = {};
        if (title) query.title = { $regex: title, $options: 'i' };
        if (location) query.location = { $regex: location, $options: 'i' };
        if (category) query.category = { $regex: category, $options: 'i' };
        if (company) query.company = { $regex: company, $options: 'i' };
        
        const jobs = await JobModel.find(query).sort({ createdAt: -1 });
        res.json(jobs);
      } catch (error) {
        res.status(500).json({ error: 'Failed to fetch jobs from database' });
      }
    } else {
      // Local persistent DB fallback
      let allJobs = localDb.getJobs();
      
      if (title) {
        allJobs = allJobs.filter((j: any) => j.title.toLowerCase().includes((title as string).toLowerCase()) || j.company.toLowerCase().includes((title as string).toLowerCase()));
      }
      if (location) {
        allJobs = allJobs.filter((j: any) => j.location.toLowerCase().includes((location as string).toLowerCase()));
      }
      if (category) {
        allJobs = allJobs.filter((j: any) => j.category.toLowerCase() === (category as string).toLowerCase());
      }
      if (company) {
        allJobs = allJobs.filter((j: any) => j.company.toLowerCase().includes((company as string).toLowerCase()));
      }

      res.json(allJobs);
    }
  });

  app.get('/api/jobs/:id', async (req, res) => {
    const { id } = req.params;
    
    if (isDBConnected) {
      try {
        const job = await JobModel.findById(id);
        if (!job) return res.status(404).json({ error: 'Job not found' });
        res.json(job);
      } catch (error) {
        // Fallback for mock IDs if they look like ObjectIds or just fail
        res.status(404).json({ error: 'Job not found' });
      }
    } else {
      const found = localDb.getJobById(id);
      if (found) res.json(found);
      else res.status(404).json({ error: 'Job not found' });
    }
  });

  app.get('/api/companies', async (req, res) => {
    // In a production app, we would have a CompanyModel.
    // For now, we derive unique companies from the jobs for consistency.
    if (isDBConnected) {
      try {
        const jobs = await JobModel.find().lean();
        const companiesMap = new Map();
        
        jobs.forEach((job: any) => {
          if (!companiesMap.has(job.company)) {
            companiesMap.set(job.company, {
              name: job.company,
              location: job.location,
              industry: job.category === 'Engineering' ? 'Technology' : job.category,
              logo: job.logo || `https://picsum.photos/seed/${job.company}/100/100`,
              jobs: jobs.filter((j: any) => j.company === job.company).length,
              employees: '10k+' // Placeholder
            });
          }
        });
        
        res.json(Array.from(companiesMap.values()));
      } catch (error) {
        res.status(500).json({ error: 'Failed to fetch companies' });
      }
    } else {
      res.json([
        { name: 'Google', location: 'Mountain View, CA', industry: 'Technology', employees: '100k+', jobs: 45, logo: 'https://picsum.photos/seed/google/100/100' },
        { name: 'Microsoft', location: 'Redmond, WA', industry: 'Software', employees: '150k+', jobs: 28, logo: 'https://picsum.photos/seed/microsoft/100/100' },
        { name: 'Airbnb', location: 'San Francisco, CA', industry: 'Travel', employees: '5k+', jobs: 12, logo: 'https://picsum.photos/seed/airbnb/100/100' },
        { name: 'HubSpot', location: 'Cambridge, MA', industry: 'Marketing', employees: '4k+', jobs: 8, logo: 'https://picsum.photos/seed/hubspot/100/100' },
        { name: 'Stripe', location: 'San Francisco, CA', industry: 'Fintech', employees: '8k+', jobs: 31, logo: 'https://picsum.photos/seed/stripe/100/100' },
        { name: 'Netflix', location: 'Los Gatos, CA', industry: 'Entertainment', employees: '10k+', jobs: 19, logo: 'https://picsum.photos/seed/netflix/100/100' },
        { name: 'Tata Consultancy Services', location: 'Delhi, India', industry: 'Technology', employees: '600k+', jobs: 15, logo: 'https://picsum.photos/seed/tcs/100/100' },
        { name: 'Zomato', location: 'New Delhi, India', industry: 'Technology', employees: '5k+', jobs: 22, logo: 'https://picsum.photos/seed/zomato/100/100' }
      ]);
    }
  });

  app.post('/api/follows', async (req, res) => {
    const { userId, companyName } = req.body;
    if (!userId || !companyName) {
      return res.status(400).json({ error: 'User ID and Company Name are required' });
    }

    if (isDBConnected) {
      try {
        const follow = await FollowModel.findOneAndUpdate(
          { userId, companyName },
          { userId, companyName },
          { upsert: true, new: true }
        );
        res.json(follow);
      } catch (error) {
        res.status(500).json({ error: 'Failed to store follow in database' });
      }
    } else {
      res.json({ mock: true, userId, companyName, status: 'followed' });
    }
  });

  app.post('/api/alerts', async (req, res) => {
    const { userId, companyName, email } = req.body;
    if (!userId || !companyName) {
      return res.status(400).json({ error: 'User ID and Company Name are required' });
    }

    if (isDBConnected) {
      try {
        const alert = await AlertModel.create({ userId, companyName, email });
        res.json(alert);
      } catch (error) {
        res.status(500).json({ error: 'Failed to store alert in database' });
      }
    } else {
      res.json({ mock: true, userId, companyName, email, status: 'alert_set' });
    }
  });

  app.post('/api/saved-jobs', async (req, res) => {
    const { jobId, userEmail } = req.body;
    if (!jobId || !userEmail) {
      return res.status(400).json({ error: 'Job ID and User Email are required' });
    }

    if (isDBConnected) {
      try {
        const saved = await SavedJobModel.findOneAndUpdate(
          { jobId, userEmail },
          { jobId, userEmail },
          { upsert: true, new: true }
        );
        res.json(saved);
      } catch (error) {
        res.status(500).json({ error: 'Failed to save job in database' });
      }
    } else {
      res.json({ mock: true, jobId, userEmail, status: 'saved' });
    }
  });

  app.post('/api/applications', async (req, res) => {
    const { jobId, applicantName, applicantEmail, coverLetter } = req.body;
    
    if (!jobId || !applicantName || !applicantEmail) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (isDBConnected) {
      try {
        const application = await ApplicationModel.create({
          jobId,
          applicantName,
          applicantEmail,
          coverLetter,
          status: 'pending'
        });
        res.json(application);
      } catch (error) {
        console.error('Application error:', error);
        res.status(500).json({ error: 'Failed to submit application to database' });
      }
    } else {
      const app = await localDb.addApplication({ jobId, applicantName, applicantEmail, coverLetter });
      res.json(app);
    }
  });

  app.get('/api/users/:email', async (req, res) => {
    const { email } = req.params;
    if (isDBConnected) {
      try {
        let user = await UserModel.findOne({ email });
        if (!user) {
          // Create a default one if it doesn't exist
          user = await UserModel.create({ 
            email, 
            name: email.split('@')[0],
            role: 'Software Developer',
            location: 'Remote',
            skills: ['React', 'JavaScript']
          });
        }
        res.json(user);
      } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user' });
      }
    } else {
      let user = await localDb.getUser(email);
      if (!user) {
        user = await localDb.updateUser(email, {
          name: email.split('@')[0],
          role: 'Professional Professional',
          location: 'Virtual Office',
          skills: ['Adaptability']
        });
      }
      res.json(user);
    }
  });

  app.put('/api/users/:email', async (req, res) => {
    const { email } = req.params;
    const updateData = req.body;
    if (isDBConnected) {
      try {
        const user = await UserModel.findOneAndUpdate({ email }, updateData, { upsert: true, new: true });
        res.json(user);
      } catch (error) {
        res.status(500).json({ error: 'Failed to update user' });
      }
    } else {
      const user = await localDb.updateUser(email, updateData);
      res.json(user);
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
