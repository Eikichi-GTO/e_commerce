const mongoose = require('mongoose');
require('dotenv').config();
const Product = require('./models/Product');
const Category = require('./models/Category');
const User = require('./models/User');

const categories = [
  { name: 'Mobiles', description: 'Smartphones and mobile accessories' },
  { name: 'Laptops', description: 'Work, study, and gaming laptops' },
  { name: 'Audio', description: 'Headphones, speakers, and audio gear' },
  { name: 'Accessories', description: 'Chargers, storage, and peripherals' },
  { name: 'Cameras', description: 'Cameras and action cams' },
  { name: 'Gaming', description: 'Consoles and gaming gear' },
  { name: 'Tablets', description: 'Tablets and e-readers' },
  { name: 'Smart Home', description: 'Home automation and smart devices' },
  { name: 'Networking', description: 'Routers and network equipment' },
  { name: 'Wearables', description: 'Smartwatches and fitness trackers' }
];

const products = [
  {
    name: 'iPhone 15 Pro',
    category: 'Mobiles',
    price: 149000,
    stock: 18,
    rating: 4.7,
    topSelling: true,
    offer: '10% off',
    description: 'Apple flagship with A17 Pro chip.',
    image: 'https://example.com/iphone15pro.jpg'
  },
  {
    name: 'Samsung Galaxy S24',
    category: 'Mobiles',
    price: 129000,
    stock: 22,
    rating: 4.6,
    topSelling: true,
    offer: '',
    description: 'Premium Samsung smartphone with AMOLED display.',
    image: 'https://example.com/galaxy-s24.jpg'
  },
  {
    name: 'Google Pixel 8',
    category: 'Mobiles',
    price: 99000,
    stock: 14,
    rating: 4.5,
    topSelling: false,
    offer: '5% off',
    description: 'Clean Android experience with great camera.',
    image: 'https://example.com/pixel-8.jpg'
  },
  {
    name: 'OnePlus 12',
    category: 'Mobiles',
    price: 98000,
    stock: 20,
    rating: 4.4,
    topSelling: false,
    offer: '',
    description: 'Fast performance with smooth display.',
    image: 'https://example.com/oneplus-12.jpg'
  },
  {
    name: 'Sony Xperia 1 V',
    category: 'Mobiles',
    price: 139000,
    stock: 10,
    rating: 4.2,
    topSelling: false,
    offer: '',
    description: 'Cinematic display with pro camera features.',
    image: 'https://example.com/xperia-1v.jpg'
  },
  {
    name: 'ASUS ROG Phone 7',
    category: 'Mobiles',
    price: 119000,
    stock: 9,
    rating: 4.3,
    topSelling: false,
    offer: '8% off',
    description: 'Gaming phone with high refresh rate.',
    image: 'https://example.com/rog-phone-7.jpg'
  },
  {
    name: 'Dell XPS 15',
    category: 'Laptops',
    price: 219000,
    stock: 8,
    rating: 4.7,
    topSelling: false,
    offer: '12% off',
    description: 'Premium laptop for creators.',
    image: 'https://example.com/dell-xps-15.jpg'
  },
  {
    name: 'MacBook Air M3',
    category: 'Laptops',
    price: 168000,
    stock: 15,
    rating: 4.8,
    topSelling: true,
    offer: '',
    description: 'Lightweight laptop with M3 chip.',
    image: 'https://example.com/macbook-air-m3.jpg'
  },
  {
    name: 'Lenovo ThinkPad X1 Carbon',
    category: 'Laptops',
    price: 199000,
    stock: 7,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'Business laptop with durable build.',
    image: 'https://example.com/thinkpad-x1.jpg'
  },
  {
    name: 'HP Spectre x360',
    category: 'Laptops',
    price: 189000,
    stock: 9,
    rating: 4.5,
    topSelling: false,
    offer: '10% off',
    description: 'Convertible laptop with touchscreen.',
    image: 'https://example.com/hp-spectre-x360.jpg'
  },
  {
    name: 'ASUS ROG Zephyrus G14',
    category: 'Laptops',
    price: 229000,
    stock: 6,
    rating: 4.7,
    topSelling: true,
    offer: '',
    description: 'Portable gaming laptop with powerful GPU.',
    image: 'https://example.com/rog-g14.jpg'
  },
  {
    name: 'Acer Swift 3',
    category: 'Laptops',
    price: 99000,
    stock: 12,
    rating: 4.2,
    topSelling: false,
    offer: '7% off',
    description: 'Affordable laptop for students.',
    image: 'https://example.com/acer-swift-3.jpg'
  },
  {
    name: 'Sony WH-1000XM5',
    category: 'Audio',
    price: 45000,
    stock: 28,
    rating: 4.8,
    topSelling: true,
    offer: '5% off',
    description: 'Noise-canceling over-ear headphones.',
    image: 'https://example.com/sony-wh1000xm5.jpg'
  },
  {
    name: 'Bose QuietComfort 45',
    category: 'Audio',
    price: 38000,
    stock: 20,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'Comfortable ANC headphones.',
    image: 'https://example.com/bose-qc45.jpg'
  },
  {
    name: 'Apple AirPods Pro 2',
    category: 'Audio',
    price: 36000,
    stock: 30,
    rating: 4.7,
    topSelling: true,
    offer: '',
    description: 'In-ear ANC earbuds with spatial audio.',
    image: 'https://example.com/airpods-pro-2.jpg'
  },
  {
    name: 'Sennheiser Momentum 4',
    category: 'Audio',
    price: 42000,
    stock: 14,
    rating: 4.5,
    topSelling: false,
    offer: '',
    description: 'Hi-fi wireless headphones.',
    image: 'https://example.com/momentum-4.jpg'
  },
  {
    name: 'JBL Flip 6',
    category: 'Audio',
    price: 16000,
    stock: 40,
    rating: 4.4,
    topSelling: false,
    offer: '10% off',
    description: 'Portable Bluetooth speaker.',
    image: 'https://example.com/jbl-flip-6.jpg'
  },
  {
    name: 'Audio-Technica ATH-M50x',
    category: 'Audio',
    price: 18000,
    stock: 22,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'Studio monitor headphones.',
    image: 'https://example.com/ath-m50x.jpg'
  },
  {
    name: 'Anker PowerCore 20000',
    category: 'Accessories',
    price: 9000,
    stock: 35,
    rating: 4.5,
    topSelling: false,
    offer: '5% off',
    description: 'High-capacity power bank.',
    image: 'https://example.com/anker-20000.jpg'
  },
  {
    name: 'Belkin MagSafe Charger',
    category: 'Accessories',
    price: 6000,
    stock: 25,
    rating: 4.3,
    topSelling: false,
    offer: '',
    description: 'Magnetic wireless charger.',
    image: 'https://example.com/belkin-magsafe.jpg'
  },
  {
    name: 'Logitech MX Master 3S',
    category: 'Accessories',
    price: 14000,
    stock: 18,
    rating: 4.8,
    topSelling: true,
    offer: '',
    description: 'Ergonomic productivity mouse.',
    image: 'https://example.com/mx-master-3s.jpg'
  },
  {
    name: 'SanDisk Extreme SSD 1TB',
    category: 'Accessories',
    price: 15000,
    stock: 26,
    rating: 4.6,
    topSelling: false,
    offer: '12% off',
    description: 'Portable high-speed SSD.',
    image: 'https://example.com/sandisk-extreme-1tb.jpg'
  },
  {
    name: 'Samsung T7 SSD 1TB',
    category: 'Accessories',
    price: 14000,
    stock: 20,
    rating: 4.7,
    topSelling: false,
    offer: '',
    description: 'Compact external SSD.',
    image: 'https://example.com/samsung-t7-1tb.jpg'
  },
  {
    name: 'UGREEN USB-C Hub',
    category: 'Accessories',
    price: 5000,
    stock: 30,
    rating: 4.2,
    topSelling: false,
    offer: '',
    description: 'Multi-port hub for laptops.',
    image: 'https://example.com/ugreen-hub.jpg'
  },
  {
    name: 'Canon EOS R10',
    category: 'Cameras',
    price: 118000,
    stock: 9,
    rating: 4.5,
    topSelling: false,
    offer: '6% off',
    description: 'Mirrorless camera for creators.',
    image: 'https://example.com/canon-r10.jpg'
  },
  {
    name: 'Sony Alpha a6400',
    category: 'Cameras',
    price: 110000,
    stock: 7,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'Compact mirrorless camera.',
    image: 'https://example.com/sony-a6400.jpg'
  },
  {
    name: 'Nikon Z50',
    category: 'Cameras',
    price: 98000,
    stock: 6,
    rating: 4.4,
    topSelling: false,
    offer: '',
    description: 'Lightweight mirrorless camera.',
    image: 'https://example.com/nikon-z50.jpg'
  },
  {
    name: 'GoPro HERO12',
    category: 'Cameras',
    price: 62000,
    stock: 15,
    rating: 4.7,
    topSelling: true,
    offer: '',
    description: 'Action camera for outdoor filming.',
    image: 'https://example.com/gopro-hero12.jpg'
  },
  {
    name: 'DJI Osmo Action 4',
    category: 'Cameras',
    price: 59000,
    stock: 12,
    rating: 4.6,
    topSelling: false,
    offer: '5% off',
    description: 'Action cam with stabilized video.',
    image: 'https://example.com/osmo-action-4.jpg'
  },
  {
    name: 'Fujifilm X-S20',
    category: 'Cameras',
    price: 145000,
    stock: 5,
    rating: 4.7,
    topSelling: false,
    offer: '',
    description: 'Hybrid camera for photo and video.',
    image: 'https://example.com/fujifilm-xs20.jpg'
  },
  {
    name: 'PlayStation 5',
    category: 'Gaming',
    price: 79800,
    stock: 16,
    rating: 4.8,
    topSelling: true,
    offer: '',
    description: 'Next-gen console for immersive gaming.',
    image: 'https://example.com/ps5.jpg'
  },
  {
    name: 'Xbox Series X',
    category: 'Gaming',
    price: 79900,
    stock: 14,
    rating: 4.7,
    topSelling: false,
    offer: '',
    description: 'High-performance gaming console.',
    image: 'https://example.com/xbox-series-x.jpg'
  },
  {
    name: 'Nintendo Switch OLED',
    category: 'Gaming',
    price: 39900,
    stock: 20,
    rating: 4.6,
    topSelling: true,
    offer: '5% off',
    description: 'Portable console with OLED display.',
    image: 'https://example.com/switch-oled.jpg'
  },
  {
    name: 'Steam Deck',
    category: 'Gaming',
    price: 69000,
    stock: 10,
    rating: 4.5,
    topSelling: false,
    offer: '',
    description: 'Handheld PC gaming device.',
    image: 'https://example.com/steam-deck.jpg'
  },
  {
    name: 'Logitech G Pro X Keyboard',
    category: 'Gaming',
    price: 18000,
    stock: 18,
    rating: 4.4,
    topSelling: false,
    offer: '',
    description: 'Mechanical keyboard for esports.',
    image: 'https://example.com/logitech-gpro-keyboard.jpg'
  },
  {
    name: 'Razer DeathAdder V3',
    category: 'Gaming',
    price: 14000,
    stock: 22,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'Lightweight gaming mouse.',
    image: 'https://example.com/razer-deathadder-v3.jpg'
  },
  {
    name: 'iPad Air 5',
    category: 'Tablets',
    price: 98000,
    stock: 16,
    rating: 4.7,
    topSelling: true,
    offer: '',
    description: 'Powerful tablet with M1 chip.',
    image: 'https://example.com/ipad-air-5.jpg'
  },
  {
    name: 'Samsung Galaxy Tab S9',
    category: 'Tablets',
    price: 118000,
    stock: 12,
    rating: 4.6,
    topSelling: false,
    offer: '8% off',
    description: 'Android tablet with AMOLED display.',
    image: 'https://example.com/tab-s9.jpg'
  },
  {
    name: 'Lenovo Tab P12',
    category: 'Tablets',
    price: 48000,
    stock: 14,
    rating: 4.3,
    topSelling: false,
    offer: '',
    description: 'Large-screen tablet for media.',
    image: 'https://example.com/lenovo-tab-p12.jpg'
  },
  {
    name: 'Microsoft Surface Go 4',
    category: 'Tablets',
    price: 78000,
    stock: 9,
    rating: 4.2,
    topSelling: false,
    offer: '',
    description: 'Compact Windows tablet.',
    image: 'https://example.com/surface-go-4.jpg'
  },
  {
    name: 'Amazon Fire HD 10',
    category: 'Tablets',
    price: 24000,
    stock: 25,
    rating: 4.1,
    topSelling: false,
    offer: '15% off',
    description: 'Affordable tablet for entertainment.',
    image: 'https://example.com/fire-hd-10.jpg'
  },
  {
    name: 'Xiaomi Pad 6',
    category: 'Tablets',
    price: 52000,
    stock: 11,
    rating: 4.4,
    topSelling: false,
    offer: '',
    description: 'Mid-range tablet with strong value.',
    image: 'https://example.com/xiaomi-pad-6.jpg'
  },
  {
    name: 'Amazon Echo Dot 5',
    category: 'Smart Home',
    price: 7500,
    stock: 30,
    rating: 4.4,
    topSelling: false,
    offer: '10% off',
    description: 'Compact smart speaker with Alexa.',
    image: 'https://example.com/echo-dot-5.jpg'
  },
  {
    name: 'Google Nest Hub 2',
    category: 'Smart Home',
    price: 12000,
    stock: 20,
    rating: 4.3,
    topSelling: false,
    offer: '',
    description: 'Smart display for home control.',
    image: 'https://example.com/nest-hub-2.jpg'
  },
  {
    name: 'Philips Hue Starter Kit',
    category: 'Smart Home',
    price: 24000,
    stock: 13,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'Smart lighting starter kit.',
    image: 'https://example.com/hue-starter-kit.jpg'
  },
  {
    name: 'TP-Link Kasa Smart Plug',
    category: 'Smart Home',
    price: 3500,
    stock: 40,
    rating: 4.2,
    topSelling: false,
    offer: '',
    description: 'Wi-Fi smart plug for appliances.',
    image: 'https://example.com/kasa-smart-plug.jpg'
  },
  {
    name: 'Ring Video Doorbell',
    category: 'Smart Home',
    price: 18000,
    stock: 12,
    rating: 4.3,
    topSelling: false,
    offer: '5% off',
    description: 'Smart doorbell with camera.',
    image: 'https://example.com/ring-doorbell.jpg'
  },
  {
    name: 'Roborock S8',
    category: 'Smart Home',
    price: 89000,
    stock: 6,
    rating: 4.7,
    topSelling: false,
    offer: '',
    description: 'Robot vacuum with strong suction.',
    image: 'https://example.com/roborock-s8.jpg'
  },
  {
    name: 'TP-Link Archer AX73',
    category: 'Networking',
    price: 18000,
    stock: 20,
    rating: 4.5,
    topSelling: false,
    offer: '',
    description: 'Wi-Fi 6 router for fast speeds.',
    image: 'https://example.com/archer-ax73.jpg'
  },
  {
    name: 'ASUS RT-AX88U',
    category: 'Networking',
    price: 32000,
    stock: 9,
    rating: 4.6,
    topSelling: false,
    offer: '',
    description: 'High-end Wi-Fi 6 router.',
    image: 'https://example.com/rt-ax88u.jpg'
  },
  {
    name: 'Netgear Nighthawk RAX50',
    category: 'Networking',
    price: 26000,
    stock: 11,
    rating: 4.4,
    topSelling: false,
    offer: '8% off',
    description: 'Gaming-friendly Wi-Fi 6 router.',
    image: 'https://example.com/nighthawk-rax50.jpg'
  },
  {
    name: 'Google Nest Wifi Pro',
    category: 'Networking',
    price: 38000,
    stock: 7,
    rating: 4.3,
    topSelling: false,
    offer: '',
    description: 'Mesh Wi-Fi system for homes.',
    image: 'https://example.com/nest-wifi-pro.jpg'
  },
  {
    name: 'Apple Watch Series 9',
    category: 'Wearables',
    price: 52000,
    stock: 18,
    rating: 4.6,
    topSelling: true,
    offer: '',
    description: 'Smartwatch with health tracking.',
    image: 'https://example.com/apple-watch-9.jpg'
  },
  {
    name: 'Samsung Galaxy Watch 6',
    category: 'Wearables',
    price: 38000,
    stock: 15,
    rating: 4.4,
    topSelling: false,
    offer: '5% off',
    description: 'Android smartwatch with fitness tools.',
    image: 'https://example.com/galaxy-watch-6.jpg'
  },
  {
    name: 'Fitbit Charge 6',
    category: 'Wearables',
    price: 18000,
    stock: 25,
    rating: 4.2,
    topSelling: false,
    offer: '',
    description: 'Fitness tracker with heart rate.',
    image: 'https://example.com/fitbit-charge-6.jpg'
  },
  {
    name: 'Garmin Forerunner 255',
    category: 'Wearables',
    price: 42000,
    stock: 10,
    rating: 4.5,
    topSelling: false,
    offer: '',
    description: 'Running watch with GPS.',
    image: 'https://example.com/forerunner-255.jpg'
  },
  {
    name: 'Amazfit GTR 4',
    category: 'Wearables',
    price: 26000,
    stock: 14,
    rating: 4.3,
    topSelling: false,
    offer: '7% off',
    description: 'Smartwatch with long battery life.',
    image: 'https://example.com/amazfit-gtr-4.jpg'
  },
  {
    name: 'Oura Ring Gen3',
    category: 'Wearables',
    price: 50000,
    stock: 8,
    rating: 4.1,
    topSelling: false,
    offer: '',
    description: 'Sleep and wellness tracking ring.',
    image: 'https://example.com/oura-ring-gen3.jpg'
  }
];

const adminUser = {
  name: process.env.ADMIN_NAME || 'Admin User',
  email: process.env.ADMIN_EMAIL || 'admin@example.com',
  password: process.env.ADMIN_PASSWORD || 'Admin123!',
  role: 'admin'
};

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');

    await Category.deleteMany({});
    await Product.deleteMany({});

    await Category.insertMany(categories);
    await Product.insertMany(products);

    const existingAdmin = await User.findOne({ email: adminUser.email });
    if (!existingAdmin) {
      await User.create(adminUser);
      console.log('Admin user created');
    } else {
      console.log('Admin user already exists');
    }

    console.log('Sample data inserted');
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.connection.close();
    process.exit();
  }
};

seed();
