require('dotenv').config();
const mongoose = require('mongoose');
const { User, Vendor } = require('./models');
const bcrypt = require('bcryptjs');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Vendor.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create vendor users for different categories
    const vendorPassword = await bcrypt.hash('vendor123', 10);
    const vendor1 = await User.create({
      email: 'aura@studio.com',
      password: vendorPassword,
      name: 'Aura Clicks Studio',
      role: 'vendor',
    });

    const vendor2 = await User.create({
      email: 'luxe@glamor.com',
      password: vendorPassword,
      name: 'Luxe Glamor',
      role: 'vendor',
    });

    const vendor3 = await User.create({
      email: 'feast@craft.com',
      password: vendorPassword,
      name: 'FeastCraft Catering',
      role: 'vendor',
    });

    const vendor4 = await User.create({
      email: 'royal@tent.com',
      password: vendorPassword,
      name: 'Royal Tent & Decor',
      role: 'vendor',
    });

    const vendor5 = await User.create({
      email: 'elegance@salon.com',
      password: vendorPassword,
      name: 'Elegance Hair Studio',
      role: 'vendor',
    });

    const vendor6 = await User.create({
      email: 'bride@treasures.com',
      password: vendorPassword,
      name: 'Bride\'s Treasures',
      role: 'vendor',
    });

    const vendor7 = await User.create({
      email: 'invite@creations.com',
      password: vendorPassword,
      name: 'Invitation Creations',
      role: 'vendor',
    });

    const vendor8 = await User.create({
      email: 'event@pro.com',
      password: vendorPassword,
      name: 'Event Management Pro',
      role: 'vendor',
    });

    // Create vendors with locations in Kashmir/Srinagar
    const vendors = [
      {
        owner: vendor1._id,
        name: 'Aura Clicks Studio',
        category: 'Photographer',
        price: 36000,
        rating: 4.8,
        location: 'Srinagar',
        images: [
          'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1519764626500-86f6adf12dd6?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1498013200121-9195a595f136?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Cinematic wedding photography with candid storytelling and premium album design.',
        packages: [
          { name: 'Silver', price: 28000, details: '6 hours coverage, 2 photographers' },
          { name: 'Gold', price: 36000, details: '8 hours coverage, 3 photographers, highlight video' },
          { name: 'Platinum', price: 50000, details: 'Full day coverage, drone, photobook' },
        ],
      },
      {
        owner: vendor1._id,
        name: 'Kashmir Weddings Photography',
        category: 'Photographer',
        price: 28000,
        rating: 4.5,
        location: 'Anantnag',
        images: [
          'https://images.unsplash.com/photo-1519074069444-1ba904df4d38?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1500877442673-b965f8210667?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1511379938547-c1f69b13d835?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Traditional Kashmir wedding documentation with modern touch.',
        packages: [
          { name: 'Basic', price: 18000, details: '4 hours, 1 photographer' },
          { name: 'Standard', price: 28000, details: '8 hours, 2 photographers' },
        ],
      },
      {
        owner: vendor2._id,
        name: 'Luxe Glamor',
        category: 'Makeup Artist',
        price: 22000,
        rating: 4.7,
        location: 'Srinagar',
        images: [
          'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1514277003298-4c4e5264e3f8?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Bridal makeup specialist with trial sessions and 50+ glow looks.',
        packages: [
          { name: 'Basic', price: 12000, details: 'Bridal + 1 guests' },
          { name: 'Premium', price: 22000, details: 'Bridal + 3 guests + trial' },
          { name: 'Deluxe', price: 30000, details: 'Bridal + 5 guests + trial + sangeet look' },
        ],
      },
      {
        owner: vendor2._id,
        name: 'Bridal Dreams Makeup',
        category: 'Makeup Artist',
        price: 18000,
        rating: 4.4,
        location: 'Pulwama',
        images: [
          'https://images.unsplash.com/photo-1487412947147-c937e205dc27?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Special bridal makeup with HD and airbrush techniques.',
        packages: [
          { name: 'Bridal', price: 18000, details: 'Bridal makeup + 1 trial' },
          { name: 'Family Package', price: 25000, details: 'Bridal + 2 family members' },
        ],
      },
      {
        owner: vendor3._id,
        name: 'FeastCraft Catering',
        category: 'Catering',
        price: 48000,
        rating: 4.6,
        location: 'Srinagar',
        images: [
          'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1567521464027-f127ff144326?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1555939594-58d7cb561341?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Custom menus, live counters and plated dining for 100+ guests.',
        packages: [
          { name: 'Veg Silver', price: 350, details: 'Per head, 3 courses' },
          { name: 'Veg Gold', price: 500, details: 'Per head, 5 courses + mocktails' },
          { name: 'Mixed Platinum', price: 750, details: 'Per head, 7 courses, premium beverages' },
        ],
      },
      {
        owner: vendor3._id,
        name: 'Traditional Cuisine Catering',
        category: 'Catering',
        price: 40000,
        rating: 4.3,
        location: 'Baramulla',
        images: [
          'https://images.unsplash.com/photo-1510578849078-fd1cb5f2b675?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1504674900006-075f6e21b51d?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Authentic Kashmiri cuisine for all wedding events.',
        packages: [
          { name: 'Budget', price: 250, details: 'Per head, Kashmiri special' },
          { name: 'Premium', price: 400, details: 'Per head, multi-cuisine' },
        ],
      },
      {
        owner: vendor4._id,
        name: 'Royal Tent & Decor',
        category: 'Tent & Decor',
        price: 55000,
        rating: 4.7,
        location: 'Srinagar',
        images: [
          'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1522891418270-953cfe386e86?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1519671482677-f67c5f1efb11?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Luxurious wedding tents, floral arrangements, and complete decor solutions.',
        packages: [
          { name: 'Classic', price: 35000, details: 'Standard tent setup with basic decor' },
          { name: 'Premium', price: 55000, details: 'Luxury tent, floral arrangements, lighting' },
          { name: 'Royal', price: 80000, details: 'Premium setup, custom design, all themes' },
        ],
      },
      {
        owner: vendor5._id,
        name: 'Elegance Hair Studio',
        category: 'Salon',
        price: 8000,
        rating: 4.6,
        location: 'Srinagar',
        images: [
          'https://images.unsplash.com/photo-1562322140-8baeae893e37?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1579746944248-5f89c1b0c6a1?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1500302323181-b8d99e2cc7c6?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Professional hair styling and grooming for all wedding events.',
        packages: [
          { name: 'Bridal Hair', price: 8000, details: 'Bridal hairstyle + trial' },
          { name: 'Party Hair', price: 4000, details: 'Elegant hairstyle for events' },
          { name: 'Family Package', price: 15000, details: '3 people, all events' },
        ],
      },
      {
        owner: vendor6._id,
        name: 'Bride\'s Treasures',
        category: 'Bride\'s Gifts',
        price: 12000,
        rating: 4.8,
        location: 'Anantnag',
        images: [
          'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1515145097585-d4ef53602752?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1515547086989-453b6f9d4e29?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Exquisite gifts and trousseau items for the bride and family.',
        packages: [
          { name: 'Basic', price: 8000, details: 'Curated gift set' },
          { name: 'Premium', price: 12000, details: 'Luxury gift collection' },
          { name: 'Supreme', price: 20000, details: 'Complete trousseau package' },
        ],
      },
      {
        owner: vendor7._id,
        name: 'Invitation Creations',
        category: 'Invitations',
        price: 5000,
        rating: 4.5,
        location: 'Pulwama',
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1586717271220-5f0d4f6c5f80?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1577720643272-265f434fe3e6?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Creative and elegant wedding invitation designs and printing.',
        packages: [
          { name: 'Digital', price: 2000, details: '100 digital invitations' },
          { name: 'Printed', price: 5000, details: '500 printed invitations, premium paper' },
          { name: 'Luxury', price: 10000, details: '500 designer invitations, custom packaging' },
        ],
      },
      {
        owner: vendor8._id,
        name: 'Event Management Pro',
        category: 'Event Coordinator',
        price: 30000,
        rating: 4.9,
        location: 'Baramulla',
        images: [
          'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1519671482677-f67c5f1efb11?auto=format&fit=crop&w=1600&q=80',
          'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1600&q=80',
        ],
        description: 'Complete wedding event management and coordination services.',
        packages: [
          { name: 'Day Coordination', price: 20000, details: 'Day-of coordination only' },
          { name: 'Full Planning', price: 30000, details: 'Full planning + coordination' },
          { name: 'Premium', price: 50000, details: 'Complete management + vendor coordination' },
        ],
      },
    ];

    await Vendor.insertMany(vendors);
    console.log('✅ Database seeded successfully!');
    console.log(`Created ${vendors.length} vendors`);

    // Create test customer user
    const customerPassword = await bcrypt.hash('customer123', 10);
    const customer = await User.create({
      email: 'customer@example.com',
      password: customerPassword,
      name: 'Test Customer',
      role: 'customer',
    });
    console.log('✅ Created test customer');

    mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
};

seedDatabase();
