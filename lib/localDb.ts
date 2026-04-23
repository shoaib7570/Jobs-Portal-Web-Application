import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db.json');

export class LocalDB {
  private data: any = null;

  async init() {
    try {
      const content = await fs.readFile(DB_PATH, 'utf-8');
      this.data = JSON.parse(content);
    } catch {
      this.data = {
        users: {},
        applications: [],
        jobs: [
          {
            _id: '1',
            id: '1',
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
            _id: '2',
            id: '2',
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
            _id: '3',
            id: '3',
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
            _id: '4',
            id: '4',
            title: 'Backend Systems Architect',
            company: 'Google',
            logo: 'https://picsum.photos/seed/google/100/100',
            location: 'Mountain View, CA',
            type: 'Full-time',
            salary: '$180k - $250k',
            postedAt: '5 hours ago',
            category: 'Engineering',
            description: 'Work on the planet-scale infrastructure that powers billions of searches every day.',
            requirements: ['Golang', 'Kubernetes', 'Distributed Systems', 'C++'],
            views: 5600
          },
          {
            _id: '5',
            id: '5',
            title: 'Product Designer',
            company: 'Airbnb',
            logo: 'https://picsum.photos/seed/airbnb/100/100',
            location: 'San Francisco, CA',
            type: 'Full-time',
            salary: '$130k - $180k',
            postedAt: '3 days ago',
            category: 'Design',
            description: 'Define the next generation of travel experiences through design.',
            requirements: ['Visual Design', 'Interaction Design', 'Storytelling'],
            views: 2100
          },
          {
            _id: '6',
            id: '6',
            title: 'Marketing Specialist',
            company: 'HubSpot',
            logo: 'https://picsum.photos/seed/hubspot/100/100',
            location: 'Remote',
            type: 'Full-time',
            salary: '$80k - $120k',
            postedAt: '1 week ago',
            category: 'Marketing',
            description: 'Help millions of organizations grow better through content marketing and SEO.',
            requirements: ['SEO', 'Content Strategy', 'Copywriting'],
            views: 450
          }
        ],
        savedJobs: [],
        follows: []
      };
      await this.save();
    }
  }

  async save() {
    await fs.writeFile(DB_PATH, JSON.stringify(this.data, null, 2));
  }

  getJobs() { return this.data.jobs; }
  getJobById(id: string) { return this.data.jobs.find((j: any) => j._id === id || j.id === id); }
  
  async getUser(email: string) { return this.data.users[email]; }
  async updateUser(email: string, userData: any) {
    this.data.users[email] = { ...this.data.users[email], ...userData, email };
    await this.save();
    return this.data.users[email];
  }

  async addApplication(app: any) {
    const newApp = { ...app, _id: Date.now().toString(), createdAt: new Date().toISOString() };
    this.data.applications.push(newApp);
    await this.save();
    return newApp;
  }
}

export const db = new LocalDB();
