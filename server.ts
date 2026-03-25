import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const PORT = 3000;

// Initialize SQLite Database
const dbDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir);
}
const db = new Database(path.join(dbDir, 'database.sqlite'));

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS items (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    data TEXT NOT NULL,
    createdAt TEXT NOT NULL
  )
`);

// Seed default data
const seedData = () => {
  console.log('Checking database for seeding...');
  const checkStmt = db.prepare('SELECT count(*) as count FROM items WHERE type = ?');
  
  // Seed Members
  const memberCount = (checkStmt.get('members') as any).count;
  console.log(`Current member count: ${memberCount}`);
  if (memberCount === 0) {
    console.log('Seeding default members...');
    const defaultMembers = [
      { name: 'Sachin Mane', role: 'Sarpanch', contact: '+91 9876543210', photoUrl: 'https://picsum.photos/seed/sachin/200/200' },
      { name: 'Pratik Yadav', role: 'Deputy Sarpanch', contact: '+91 9876543220', photoUrl: 'https://picsum.photos/seed/pratik/200/200' },
      { name: 'Sunita Deshmukh', role: 'Gram Sevak', contact: '+91 9876543230', photoUrl: 'https://picsum.photos/seed/sunita/200/200' },
      { name: 'Arun Jadhav', role: 'Upa-Sarpanch', contact: '+91 9876543240', photoUrl: 'https://picsum.photos/seed/arun/200/200' },
      { name: 'Laxmi Pawar', role: 'Panch Member (Women)', contact: '+91 9876543240', photoUrl: 'https://picsum.photos/seed/laxmi/200/200' },
      { name: 'Vijay Patil', role: 'Panch Member', contact: '+91 9876543210', photoUrl: 'https://picsum.photos/seed/vijay/200/200' },
    ];
    
    const insertStmt = db.prepare('INSERT INTO items (id, type, data, createdAt) VALUES (?, ?, ?, ?)');
    defaultMembers.forEach((m, i) => {
      const id = `default-member-${i}`;
      const createdAt = new Date().toISOString();
      insertStmt.run(id, 'members', JSON.stringify(m), createdAt);
    });
  }

  // Seed Schemes
  const schemeCount = (checkStmt.get('schemes') as any).count;
  console.log(`Current scheme count: ${schemeCount}`);
  if (schemeCount === 0) {
    console.log('Seeding default schemes...');
    const defaultSchemes = [
      {
        title: "Pradhan Mantri Awas Yojana (PMAY)",
        category: "Central",
        description: "Provides affordable housing for the rural poor with financial assistance for house construction.\n\nBenefits: Financial assistance of ₹1.2 Lakh in plains and ₹1.3 Lakh in hilly areas.\n\nEligibility: Families without a pucca house, SC/ST, and marginalized groups.",
        date: "2024-01-01"
      },
      {
        title: "Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA)",
        category: "Central",
        description: "Guarantees 100 days of wage employment in a financial year to every rural household.\n\nBenefits: Guaranteed wage employment and creation of durable community assets.\n\nEligibility: All rural households whose adult members volunteer to do unskilled manual work.",
        date: "2024-01-01"
      },
      {
        title: "Pradhan Mantri Jan Dhan Yojana (PMJDY)",
        category: "Central",
        description: "National Mission for Financial Inclusion to ensure access to financial services.\n\nBenefits: Zero balance bank account, accident insurance cover, and overdraft facility.\n\nEligibility: Any individual above 10 years of age can open an account.",
        date: "2024-01-01"
      },
      {
        title: "Majhi Ladki Bahin Yojana",
        category: "State",
        description: "A state welfare scheme providing financial assistance to women for their empowerment and health.\n\nBenefits: Monthly financial assistance of ₹1,500 directly into the bank accounts of eligible women.\n\nEligibility: Women residents of the state aged between 21 to 65 years with family income below ₹2.5 Lakh.",
        date: "2024-01-01"
      },
      {
        title: "Shetkari Sanman Nidhi Yojana",
        category: "State",
        description: "State level scheme to provide additional financial support to farmers in the state.\n\nBenefits: Annual financial assistance of ₹6,000 in addition to the central PM-KISAN benefits.\n\nEligibility: Small and marginal farmers holding agricultural land in the state.",
        date: "2024-01-01"
      },
      {
        title: "Jalyukt Shivar Abhiyan",
        category: "State",
        description: "A mission to make the state drought-free by implementing water conservation projects.\n\nBenefits: Improved groundwater levels, rejuvenated water bodies, and better irrigation facilities.\n\nEligibility: Villages facing water scarcity and drought-like conditions.",
        date: "2024-01-01"
      }
    ];
    
    const insertStmt = db.prepare('INSERT INTO items (id, type, data, createdAt) VALUES (?, ?, ?, ?)');
    defaultSchemes.forEach((s, i) => {
      const id = `default-scheme-${i}`;
      const createdAt = new Date().toISOString();
      insertStmt.run(id, 'schemes', JSON.stringify(s), createdAt);
    });
  }

  // Seed Gallery
  const galleryCount = (checkStmt.get('gallery') as any).count;
  console.log(`Current gallery count: ${galleryCount}`);
  if (galleryCount === 0) {
    console.log('Seeding default gallery...');
    const defaultGallery = [
      { title: 'Gram Panchayat Office', category: 'Infrastructure', url: 'https://picsum.photos/seed/gram-panchayat/800/600' },
      { title: 'Village Primary School', category: 'Education', url: 'https://picsum.photos/seed/school/800/600' },
      { title: 'Health Center', category: 'Health', url: 'https://picsum.photos/seed/health/800/600' },
      { title: 'Village Temple', category: 'Culture', url: 'https://picsum.photos/seed/temple/800/600' },
      { title: 'Community Hall', category: 'Infrastructure', url: 'https://picsum.photos/seed/hall/800/600' },
      { title: 'Village Lake', category: 'Nature', url: 'https://picsum.photos/seed/lake/800/600' },
    ];
    
    const insertStmt = db.prepare('INSERT INTO items (id, type, data, createdAt) VALUES (?, ?, ?, ?)');
    defaultGallery.forEach((g, i) => {
      const id = `default-gallery-${i}`;
      const createdAt = new Date().toISOString();
      insertStmt.run(id, 'gallery', JSON.stringify(g), createdAt);
    });
  }
};

seedData();

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  app.get('/api/items/:type', (req, res) => {
    const { type } = req.params;
    try {
      const stmt = db.prepare('SELECT * FROM items WHERE type = ? ORDER BY createdAt DESC');
      const rows = stmt.all(type) as any[];
      const items = rows.map(row => ({
        ...JSON.parse(row.data),
        id: row.id,
        createdAt: row.createdAt
      }));
      res.json(items);
    } catch (error) {
      console.error('Error fetching items:', error);
      res.status(500).json({ error: 'Failed to fetch items' });
    }
  });

  app.post('/api/items/:type', (req, res) => {
    const { type } = req.params;
    const itemData = req.body;
    const id = Date.now().toString();
    const createdAt = new Date().toISOString();
    
    try {
      const stmt = db.prepare('INSERT INTO items (id, type, data, createdAt) VALUES (?, ?, ?, ?)');
      stmt.run(id, type, JSON.stringify(itemData), createdAt);
      
      res.status(201).json({
        ...itemData,
        id,
        createdAt
      });
    } catch (error) {
      console.error('Error adding item:', error);
      res.status(500).json({ error: 'Failed to add item' });
    }
  });

  app.put('/api/items/:type/:id', (req, res) => {
    const { type, id } = req.params;
    const itemData = req.body;
    
    try {
      const stmt = db.prepare('UPDATE items SET data = ? WHERE type = ? AND id = ?');
      stmt.run(JSON.stringify(itemData), type, id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error updating item:', error);
      res.status(500).json({ error: 'Failed to update item' });
    }
  });

  app.delete('/api/items/:type/:id', (req, res) => {
    const { type, id } = req.params;
    try {
      const stmt = db.prepare('DELETE FROM items WHERE type = ? AND id = ?');
      stmt.run(type, id);
      res.json({ success: true });
    } catch (error) {
      console.error('Error deleting item:', error);
      res.status(500).json({ error: 'Failed to delete item' });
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

startServer().catch(console.error);
