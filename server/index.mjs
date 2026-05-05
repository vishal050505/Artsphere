import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import { MongoClient } from 'mongodb';
import Razorpay from 'razorpay';

const app = express();
const port = Number(process.env.API_PORT || 4000);
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017';
const dbName = process.env.MONGODB_DB || 'artsphere';

app.use(cors({ origin: ['http://localhost:3000', 'http://127.0.0.1:3000'] }));
app.use(express.json({ limit: '1mb' }));

const initialArtworks = [
  { id: 'global-1',  title: 'Mona Lisa',                       artist: 'Leonardo da Vinci',    year: 1503, description: 'A Renaissance portrait admired worldwide for its subtle expression and masterful sfumato technique.',                                         category: 'Painting',    price: 240000, imageUrl: 'https://images.unsplash.com/photo-1580136579312-94651dfd596d?auto=format&fit=crop&w=800&q=80',  availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-21', title: 'American Gothic',                  artist: 'Grant Wood',            year: 1930, description: 'An iconic American painting depicting a farmer and his daughter with a Gothic farmhouse, symbolizing rural America.',                      category: 'Painting',    price: 185000, imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-22', title: 'Wanderer Above the Sea of Fog',   artist: 'Caspar David Friedrich',year: 1818, description: 'A Romantic masterpiece of a man gazing over a misty landscape, evoking introspection and sublime beauty.',                                category: 'Painting',    price: 175000, imageUrl: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-23', title: 'The Kiss',                         artist: 'Gustav Klimt',          year: 1908, description: 'A sumptuous Art Nouveau masterpiece with gold leaf, depicting a couple in intimate embrace with ornate robes.',                           category: 'Painting',    price: 205000, imageUrl: 'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-3',  title: 'The Great Wave off Kanagawa',     artist: 'Katsushika Hokusai',    year: 1831, description: 'A Japanese ukiyo-e masterpiece showing a dramatic wave with Mount Fuji in the distance.',                                                  category: 'Sketch',      price: 92000, imageUrl: 'https://images.metmuseum.org/CRDImages/as/original/DP130155.jpg',                                    availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-4',  title: 'Girl with a Pearl Earring',       artist: 'Johannes Vermeer',      year: 1665, description: 'A Dutch Golden Age tronie famous for its luminous gaze, pearl earring, and quiet mystery.',                                               category: 'Painting',    price: 165000, imageUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-9',  title: 'The Scream',                       artist: 'Edvard Munch',          year: 1893, description: 'A powerful image of modern anxiety, recognized around the world for its emotional intensity.',                                             category: 'Painting',    price: 152000, imageUrl: 'https://images.unsplash.com/photo-1533158326339-7f3cf2404354?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-10', title: 'Water Lilies',                     artist: 'Claude Monet',          year: 1906, description: "A serene Impressionist view of light, reflection, and nature from Monet's garden at Giverny.",                                             category: 'Painting',    price: 128000, imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-12', title: 'The Persistence of Memory',       artist: 'Salvador Dali',         year: 1931, description: 'A surreal landscape with melting clocks that reshaped how the world imagines time and dreams.',                                            category: 'Digital Art', price: 172000, imageUrl: 'https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-14', title: 'Sunflowers',                       artist: 'Vincent van Gogh',      year: 1888, description: "A vibrant study of golden sunflowers, one of van Gogh's most recognizable and beloved works.",                                             category: 'Painting',    price: 168000, imageUrl: 'https://images.unsplash.com/photo-1474557157379-8aa74a6ef541?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-18', title: 'Nighthawks',                       artist: 'Edward Hopper',         year: 1942, description: 'A quintessentially American painting of a late-night diner, capturing urban solitude and isolation.',                                       category: 'Painting',    price: 165000, imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-11', title: 'The Night Watch',                  artist: 'Rembrandt van Rijn',    year: 1642, description: 'A grand Dutch Baroque group portrait known for its dramatic light and sense of movement.',                                                  category: 'Painting',    price: 198000, imageUrl: 'https://images.unsplash.com/photo-1552083375-1447ce886485?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-16', title: 'A Sunday on La Grande Jatte',     artist: 'Georges Seurat',        year: 1886, description: 'A pointillist masterpiece depicting Parisians enjoying leisure by the Seine on a Sunday afternoon.',                                       category: 'Painting',    price: 192000, imageUrl: 'https://images.unsplash.com/photo-1569587112025-0d460e81a126?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: 'global-15', title: 'Self-Portrait with Bandaged Ear', artist: 'Vincent van Gogh',      year: 1889, description: 'An iconic self-portrait showing van Gogh in a contemplative mood, wearing a distinctive bandage.',                                          category: 'Painting',    price: 172000, imageUrl: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: '1', title: 'Ethereal Whispers',  artist: 'Elena Rossi',   year: 2019, description: 'A captivating abstract piece exploring the boundary between dreams and reality.',   category: 'Painting',     price:  95000, imageUrl: 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: '2', title: 'Midnight Serenade', artist: 'Marcus Thorne', year: 2021, description: 'A dark yet vibrant digital composition representing urban isolation.',               category: 'Digital Art',  price:  35000, imageUrl: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: '3', title: 'Gilded Silence',    artist: 'Sophia Chen',   year: 2020, description: 'Fine charcoal sketch highlighting the intricate details of a classic bust.',         category: 'Sketch',       price:  25000, imageUrl: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: '4', title: 'Neon Horizon',      artist: 'Liam Volt',     year: 2022, description: 'Futuristic landscape shot using long exposure techniques.',                          category: 'Photography',  price:  65000, imageUrl: 'https://images.unsplash.com/photo-1501472312651-726afe119ff1?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
  { id: '5', title: 'Veridian Flux',     artist: 'Aria Green',    year: 2023, description: 'Organic forms merging in a textured oil on canvas masterpiece.',                    category: 'Painting',     price: 155000, imageUrl: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=800&q=80', availability: 'available', createdAt: new Date().toISOString() },
];

let db;


const hashPassword = (password, salt = crypto.randomBytes(16).toString('hex')) => {
  const hash = crypto.pbkdf2Sync(password, salt, 120000, 64, 'sha512').toString('hex');
  return { salt, hash };
};

const verifyPassword = (password, user) => {
  const { hash } = hashPassword(password, user.passwordSalt);
  return crypto.timingSafeEqual(Buffer.from(hash, 'hex'), Buffer.from(user.passwordHash, 'hex'));
};

const sanitizeUser = (user) => {
  if (!user) return null;
  return {
    id: user.id,
    username: user.username,
    role: user.role,
    createdAt: user.createdAt,
  };
};

const sanitizeDocument = (document) => {
  if (!document) return document;
  const { _id, ...rest } = document;
  return rest;
};

const createId = (prefix) => `${prefix}-${crypto.randomBytes(5).toString('hex').toUpperCase()}`;

const collections = () => ({
  users: db.collection('users'),
  artworks: db.collection('artworks'),
  orders: db.collection('orders'),
  payments: db.collection('payments'),
});

const seedDatabase = async () => {
  const { users, artworks } = collections();
  await users.createIndex({ username: 1 }, { unique: true });
  await artworks.createIndex({ id: 1 }, { unique: true });
  await db.collection('orders').createIndex({ userId: 1, createdAt: -1 });
  await db.collection('payments').createIndex({ orderId: 1 });

  // Delete all existing artworks to ensure fresh load with new order
  await artworks.deleteMany({});
  
  // Insert all artworks in correct order
  const artworksToInsert = initialArtworks.map((art, index) => ({
    ...art,
    order: index  // Add order field to maintain sequence
  }));
  
  if (artworksToInsert.length > 0) {
    await artworks.insertMany(artworksToInsert);
  }

  if (!(await users.findOne({ username: 'admin' }))) {
    const { salt, hash } = hashPassword('admin');
    await users.insertOne({
      id: 'admin-1',
      username: 'admin',
      role: 'admin',
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    });
  }
};

const asyncRoute = (handler) => async (req, res, next) => {
  try {
    await handler(req, res, next);
  } catch (error) {
    next(error);
  }
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, database: dbName });
});

app.post('/api/auth/register', asyncRoute(async (req, res) => {
  const { username, password, role = 'user' } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required.' });
  }

  if (!['user', 'admin'].includes(role)) {
    return res.status(400).json({ message: 'Invalid account role.' });
  }

  const { users } = collections();
  const existing = await users.findOne({ username });
  if (existing) {
    return res.status(409).json({ message: 'This username is already taken. Please choose another.' });
  }

  const { salt, hash } = hashPassword(password);
  const user = {
    id: createId(role === 'admin' ? 'ADM' : 'USR'),
    username,
    role,
    passwordSalt: salt,
    passwordHash: hash,
    createdAt: new Date().toISOString(),
  };

  await users.insertOne(user);
  res.status(201).json(sanitizeUser(user));
}));

app.post('/api/auth/login', asyncRoute(async (req, res) => {
  const { username, password } = req.body;
  const user = await collections().users.findOne({ username });

  if (!user || !verifyPassword(password || '', user)) {
    return res.status(401).json({ message: 'Invalid username or password. Please try again.' });
  }

  res.json(sanitizeUser(user));
}));

app.get('/api/users', asyncRoute(async (_req, res) => {
  const users = await collections().users.find({}, { projection: { _id: 0, passwordHash: 0, passwordSalt: 0 } }).sort({ createdAt: -1 }).toArray();
  res.json(users);
}));

app.get('/api/artworks', asyncRoute(async (_req, res) => {
  const artworks = await collections().artworks.find({}, { projection: { _id: 0 } }).sort({ order: 1 }).toArray();
  res.json(artworks);
}));

app.get('/api/artworks/:id', asyncRoute(async (req, res) => {
  const artwork = await collections().artworks.findOne({ id: req.params.id }, { projection: { _id: 0 } });
  if (!artwork) return res.status(404).json({ message: 'Artwork not found.' });
  res.json(artwork);
}));

app.post('/api/artworks', asyncRoute(async (req, res) => {
  const artwork = {
    ...req.body,
    id: createId('ART'),
    price: Number(req.body.price || 0),
    availability: req.body.availability || 'available',
    createdAt: new Date().toISOString(),
  };

  await collections().artworks.insertOne(artwork);
  res.status(201).json(sanitizeDocument(artwork));
}));

app.put('/api/artworks/:id', asyncRoute(async (req, res) => {
  const update = {
    title: req.body.title,
    artist: req.body.artist,
    description: req.body.description,
    category: req.body.category,
    price: Number(req.body.price || 0),
    imageUrl: req.body.imageUrl,
    availability: req.body.availability || 'available',
  };

  await collections().artworks.updateOne({ id: req.params.id }, { $set: update });
  const artwork = await collections().artworks.findOne({ id: req.params.id }, { projection: { _id: 0 } });
  res.json(artwork);
}));

app.delete('/api/artworks/:id', asyncRoute(async (req, res) => {
  await collections().artworks.deleteOne({ id: req.params.id });
  res.json({ success: true });
}));

app.get('/api/orders', asyncRoute(async (_req, res) => {
  const orders = await collections().orders.find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
  res.json(orders);
}));

app.get('/api/orders/user/:userId', asyncRoute(async (req, res) => {
  const orders = await collections().orders.find({ userId: req.params.userId }, { projection: { _id: 0 } }).sort({ createdAt: -1 }).toArray();
  res.json(orders);
}));

app.post('/api/orders', asyncRoute(async (req, res) => {
  const { user, items = [], totalPrice, payment = {} } = req.body;

  if (!user?.id || !user?.username) {
    return res.status(400).json({ message: 'A signed-in user is required for checkout.' });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ message: 'Your acquisition list is empty.' });
  }

  if (!['credit_card', 'debit_card', 'upi'].includes(payment.method)) {
    return res.status(400).json({ message: 'Please choose a valid payment method.' });
  }

  const now = new Date().toISOString();
  const orderId = createId('ORD');
  const transactionId = createId('PAY');
  const cardNumber = String(payment.cardNumber || '').replace(/\D/g, '');

  const paymentRecord = {
    id: transactionId,
    orderId,
    userId: user.id,
    username: user.username,
    method: payment.method,
    status: 'completed',
    amount: Number(totalPrice || 0),
    currency: 'INR',
    transactionId,
    paidAt: now,
    cardLast4: payment.method === 'upi' ? undefined : cardNumber.slice(-4),
    upiId: payment.method === 'upi' ? payment.upiId : undefined,
  };

  const order = {
    id: orderId,
    userId: user.id,
    username: user.username,
    items,
    totalPrice: Number(totalPrice || 0),
    status: 'completed',
    payment: paymentRecord,
    createdAt: now,
  };

  const { artworks, orders, payments } = collections();
  await orders.insertOne(order);
  await payments.insertOne(paymentRecord);
  await artworks.updateMany(
    { id: { $in: items.map((item) => item.id) } },
    { $set: { availability: 'sold' } },
  );

  res.status(201).json(sanitizeDocument(order));
}));

app.delete('/api/orders/:id', asyncRoute(async (req, res) => {
  const orderId = req.params.id;
  const { artworks, orders, payments } = collections();
  
  // Get the order to find which paintings to free up
  const order = await orders.findOne({ id: orderId });
  
  if (!order) {
    return res.status(404).json({ message: 'Order not found.' });
  }
  
  // Mark paintings as available again
  if (order.items && order.items.length > 0) {
    await artworks.updateMany(
      { id: { $in: order.items.map((item) => item.id) } },
      { $set: { availability: 'available' } },
    );
  }
  
  // Delete the order and associated payment
  await orders.deleteOne({ id: orderId });
  await payments.deleteOne({ orderId });
  
  res.json({ success: true, message: 'Order deleted and paintings released for acquisition.' });
}));

app.delete('/api/users/:id', asyncRoute(async (req, res) => {
  const userId = req.params.id;
  const { users, orders, payments, artworks } = collections();
  
  // Find all orders for this user
  const userOrders = await orders.find({ userId }).toArray();
  
  // Free up all paintings from user orders
  for (const order of userOrders) {
    if (order.items && order.items.length > 0) {
      await artworks.updateMany(
        { id: { $in: order.items.map((item) => item.id) } },
        { $set: { availability: 'available' } },
      );
    }
  }
  
  // Delete all orders for this user
  await orders.deleteMany({ userId });
  
  // Delete all payments for this user
  await payments.deleteMany({ userId });
  
  // Delete the user
  await users.deleteOne({ id: userId });
  
  res.json({ success: true, message: 'User deleted, orders cancelled, and paintings released for acquisition.' });
}));

// Ã¢â€â‚¬Ã¢â€â‚¬ Razorpay Endpoints Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || '',
  key_secret: process.env.RAZORPAY_KEY_SECRET || '',
});

// Expose public key to frontend
app.get('/api/razorpay/key', (_req, res) => {
  res.json({ key: process.env.RAZORPAY_KEY_ID || '' });
});

// Create a Razorpay order
app.post('/api/razorpay/order', asyncRoute(async (req, res) => {
  const { amount, currency = 'INR', receipt } = req.body;
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: 'Invalid amount.' });
  }
  const order = await razorpay.orders.create({
    amount: Math.round(amount), // in paise
    currency,
    receipt: receipt || `rcpt_${Date.now()}`,
  });
  res.json(order);
}));

// Verify Razorpay payment signature
app.post('/api/razorpay/verify', asyncRoute(async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
  const body = razorpay_order_id + '|' + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || '')
    .update(body)
    .digest('hex');
  const isAuthentic = expectedSignature === razorpay_signature;
  if (isAuthentic) {
    res.json({ success: true, message: 'Payment verified successfully.' });
  } else {
    res.status(400).json({ success: false, message: 'Payment signature mismatch.' });
  }
}));
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: 'Server error. Please check the API console for details.' });
});

const client = new MongoClient(mongoUri);
await client.connect();
db = client.db(dbName);
await seedDatabase();

app.listen(port, () => {
  console.log(`ArtSphere API running on http://localhost:${port}`);
  console.log(`MongoDB database: ${dbName}`);
});
