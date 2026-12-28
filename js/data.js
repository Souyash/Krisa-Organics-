window.KISHALAY_DATA = {
  stats: [
    { value: '14k+', label: 'Product Varieties' },
    { value: '50k+', label: 'Happy Customers' },
    { value: '10+', label: 'Store Locations' },
  ],

  features: [
    {
      title: 'Fresh from farm',
      description:
        'Sourced directly from partner farms across Bengal and harvested in small batches for peak nutrition.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2Z"/></svg>',
    },
    {
      title: '100% Organic',
      description:
        'Grown without synthetic pesticides, chemical fertilizers, or artificial preservatives.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>',
    },
    {
      title: 'Free delivery',
      description:
        'Reliable doorstep delivery across Kolkata and pan-India with careful eco-friendly packaging.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    },
  ],

  collections: [
    {
      title: 'Best Sellers',
      subtitle: 'Most loved Bengal pantry essentials',
      badge: 'Customer Favorites',
      targetId: 'deal-of-the-day',
      image:
        'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'New Launches',
      subtitle: 'Fresh seasonal harvests just arrived',
      badge: 'Just In',
      targetId: 'just-arrived',
      image:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    },
    {
      title: 'Top Picks',
      subtitle: 'Curated wellness staples for daily cooking',
      badge: 'Curated',
      targetId: 'deal-of-the-day',
      image:
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
    },
  ],

  categories: [
    {
      name: 'Oil',
      filterKey: 'Oil',
      subtitle: 'Cold-Pressed & Wood-Pressed',
      image:
        'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Staples',
      filterKey: 'Staples',
      subtitle: 'Heirloom Rice & Grains',
      image:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Teas',
      filterKey: 'Teas',
      subtitle: 'Darjeeling & Dooars Estates',
      image:
        'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Ghee',
      filterKey: 'Ghee',
      subtitle: 'A2 Bilona Cow Ghee',
      image:
        'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=600&q=80',
    },
    {
      name: 'Condiments and Edibles',
      filterKey: 'Condiments & Edibles',
      subtitle: 'Raw Honey, Jaggery & Spices',
      image:
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=600&q=80',
    },
  ],

  dealProducts: [
    {
      id: 'dooars-ctc-tea-deal',
      name: 'Dooars CTC Tea',
      category: 'Teas',
      origin: 'Dooars, West Bengal',
      description: 'Brisk, malty single-origin CTC leaf from lush Dooars gardens.',
      image:
        'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 90 },
        { label: '500g', price: 175 },
        { label: '1kg', price: 340 },
      ],
    },
    {
      id: 'raw-honey-deal',
      name: 'Honey',
      category: 'Condiments & Edibles',
      origin: 'Sundarbans & Bengal Forests',
      description: 'Unprocessed, raw multiflora honey harvested ethically without sugar adulteration.',
      image:
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 140 },
        { label: '500g', price: 270 },
        { label: '1kg', price: 520 },
      ],
    },
    {
      id: 'jaggery-powder-deal',
      name: 'Jaggery Powder',
      category: 'Condiments & Edibles',
      origin: 'Rural Bengal',
      description: 'Chemical-free, sun-dried organic sugarcane jaggery powder rich in natural minerals.',
      image:
        'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 75 },
        { label: '500g', price: 145 },
        { label: '1kg', price: 280 },
      ],
    },
    {
      id: 'jeera-powder-deal',
      name: 'Jeera Powder',
      category: 'Condiments & Edibles',
      origin: 'Smallholder Spice Farms',
      description: 'Slow-roasted and cold-ground organic cumin powder with intense earthy aroma.',
      image:
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 110 },
        { label: '500g', price: 210 },
        { label: '1kg', price: 400 },
      ],
    },
  ],

  justArrivedProducts: [
    {
      id: 'dooars-ctc-tea-new',
      name: 'Dooars CTC Tea',
      category: 'Teas',
      origin: 'Dooars, West Bengal',
      description: 'Fresh-batch aromatic Dooars CTC tea crafted for a rich morning cup.',
      image:
        'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 90 },
        { label: '500g', price: 175 },
        { label: '1kg', price: 340 },
      ],
    },
    {
      id: 'darjeeling-tea-new',
      name: 'Darjeeling Tea',
      category: 'Teas',
      origin: 'Darjeeling Hills, West Bengal',
      description: 'Delicate, floral first-flush whole leaf tea from high-altitude Himalayan slopes.',
      image:
        'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 150 },
        { label: '500g', price: 290 },
        { label: '1kg', price: 560 },
      ],
    },
    {
      id: 'dhania-powder-new',
      name: 'Dhania Powder',
      category: 'Condiments & Edibles',
      origin: 'Organic Spice Collective',
      description: 'Fragrant, freshly milled organic coriander seed powder with zero fillers.',
      image:
        'https://images.unsplash.com/photo-1599909533681-74fca81c18e1?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 35 },
        { label: '500g', price: 65 },
        { label: '1kg', price: 125 },
      ],
    },
    {
      id: 'dudheswar-rice-new',
      name: 'Dudheswar Rice (Dhenki Chanta)',
      category: 'Staples',
      origin: 'South 24 Parganas, Bengal',
      description: 'Traditional hand-pounded (Dhenki Chanta) aromatic heirloom Bengal rice.',
      image:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 150 },
        { label: '500g', price: 290 },
        { label: '1kg', price: 560 },
      ],
    },
  ],

  catalogProducts: [
    // Oil (4 items)
    {
      id: 'cat-oil-mustard',
      name: 'Kachi Ghani Mustard Oil',
      category: 'Oil',
      origin: 'Birbhum, West Bengal',
      description: 'Traditional cold-pressed black mustard oil with pungent aroma and natural antioxidants.',
      image:
        'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 110 },
        { label: '500ml', price: 210 },
        { label: '1L', price: 395 },
      ],
    },
    {
      id: 'cat-oil-groundnut',
      name: 'Wood-Pressed Groundnut Oil',
      category: 'Oil',
      origin: 'Bankura, West Bengal',
      description: 'Unrefined, ghani-extracted organic peanut oil ideal for everyday Indian cooking.',
      image:
        'https://images.unsplash.com/photo-1620706857370-e1b9770e8bb1?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 120 },
        { label: '500ml', price: 230 },
        { label: '1L', price: 440 },
      ],
    },
    {
      id: 'cat-oil-coconut',
      name: 'Virgin Coconut Oil',
      category: 'Oil',
      origin: 'Coastal Bengal',
      description: 'Cold-processed from fresh organic coconut milk, retaining natural lauric acid.',
      image:
        'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 165 },
        { label: '500ml', price: 315 },
        { label: '1L', price: 590 },
      ],
    },
    {
      id: 'cat-oil-sesame',
      name: 'Cold-Pressed Sesame (Til) Oil',
      category: 'Oil',
      origin: 'Purulia, West Bengal',
      description: 'Nutty, nutrient-dense organic white sesame oil extracted at low temperatures.',
      image:
        'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 145 },
        { label: '500ml', price: 275 },
        { label: '1L', price: 520 },
      ],
    },

    // Staples (4 items)
    {
      id: 'cat-staples-dudheswar',
      name: 'Dudheswar Rice (Dhenki Chanta)',
      category: 'Staples',
      origin: 'South 24 Parganas, Bengal',
      description: 'Traditional hand-pounded (Dhenki Chanta) aromatic heirloom Bengal rice.',
      image:
        'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 150 },
        { label: '500g', price: 290 },
        { label: '1kg', price: 560 },
      ],
    },
    {
      id: 'cat-staples-gobindobhog',
      name: 'Gobindobhog Aromatic Rice',
      category: 'Staples',
      origin: 'Bardhaman, West Bengal',
      description: 'Short-grain, sweet-scented heritage Bengal rice prized for pulao and payesh.',
      image:
        'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 65 },
        { label: '500g', price: 120 },
        { label: '1kg', price: 225 },
      ],
    },
    {
      id: 'cat-staples-tulaipanji',
      name: 'Tulaipanji Heirloom Rice',
      category: 'Staples',
      origin: 'Uttar Dinajpur, Bengal',
      description: 'GI-tagged fragrant organic rice cultivated naturally in northern Bengal.',
      image:
        'https://images.unsplash.com/photo-1516684732162-798a0062be99?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 70 },
        { label: '500g', price: 135 },
        { label: '1kg', price: 255 },
      ],
    },
    {
      id: 'cat-staples-masoor',
      name: 'Organic Masoor Dal (Red Lentils)',
      category: 'Staples',
      origin: 'Murshidabad, West Bengal',
      description: 'Unpolished, protein-rich split red lentils grown without synthetic pesticides.',
      image:
        'https://images.unsplash.com/photo-1585996809859-0f6c1e8f9a1b?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 55 },
        { label: '500g', price: 105 },
        { label: '1kg', price: 195 },
      ],
    },

    // Teas (4 items)
    {
      id: 'cat-teas-dooars',
      name: 'Dooars CTC Tea',
      category: 'Teas',
      origin: 'Dooars, West Bengal',
      description: 'Brisk, malty single-origin CTC leaf from lush Dooars gardens.',
      image:
        'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 90 },
        { label: '500g', price: 175 },
        { label: '1kg', price: 340 },
      ],
    },
    {
      id: 'cat-teas-darjeeling',
      name: 'Darjeeling Tea',
      category: 'Teas',
      origin: 'Darjeeling Hills, West Bengal',
      description: 'Delicate, floral first-flush whole leaf tea from high-altitude Himalayan slopes.',
      image:
        'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 150 },
        { label: '500g', price: 290 },
        { label: '1kg', price: 560 },
      ],
    },
    {
      id: 'cat-teas-green',
      name: 'Darjeeling Organic Green Tea',
      category: 'Teas',
      origin: 'Kurseong, Darjeeling',
      description: 'Light, grassy whole-leaf green tea gently steamed to preserve catechins.',
      image:
        'https://images.unsplash.com/photo-1627435601361-ec25f5b1d0e5?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 180 },
        { label: '500g', price: 345 },
        { label: '1kg', price: 660 },
      ],
    },
    {
      id: 'cat-teas-masala',
      name: 'Organic Masala Chai Blend',
      category: 'Teas',
      origin: 'Dooars & Bengal Spices',
      description: 'Assam-style Dooars tea blended with organic ginger, cardamom, cinnamon, and clove.',
      image:
        'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a2?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 130 },
        { label: '500g', price: 250 },
        { label: '1kg', price: 480 },
      ],
    },

    // Ghee (4 items)
    {
      id: 'cat-ghee-bilona',
      name: 'A2 Bilona Desi Cow Ghee',
      category: 'Ghee',
      origin: 'Nadia, West Bengal',
      description: 'Slow-churned from whole curd of grass-fed indigenous cows using wooden bilona.',
      image:
        'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 340 },
        { label: '500ml', price: 650 },
        { label: '1L', price: 1250 },
      ],
    },
    {
      id: 'cat-ghee-gir',
      name: 'Gir Cow Cultured A2 Ghee',
      category: 'Ghee',
      origin: 'Partner Dairy Collective',
      description: 'Rich golden granular ghee with high smoke point and authentic nutty aroma.',
      image:
        'https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 390 },
        { label: '500ml', price: 750 },
        { label: '1L', price: 1450 },
      ],
    },
    {
      id: 'cat-ghee-sahiwal',
      name: 'Sahiwal Cow Hand-Churned Ghee',
      category: 'Ghee',
      origin: 'Hooghly, West Bengal',
      description: 'Small-batch clarified butter crafted from free-grazing Sahiwal cow milk.',
      image:
        'https://images.unsplash.com/photo-1628088062854-d1870b4553da?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 360 },
        { label: '500ml', price: 695 },
        { label: '1L', price: 1340 },
      ],
    },
    {
      id: 'cat-ghee-herbal',
      name: 'Spiced Herbal A2 Cow Ghee',
      category: 'Ghee',
      origin: 'Rural Bengal',
      description: 'Traditional A2 cow ghee gently infused with organic turmeric and black pepper.',
      image:
        'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250ml', price: 380 },
        { label: '500ml', price: 730 },
        { label: '1L', price: 1400 },
      ],
    },

    // Condiments & Edibles (4 items)
    {
      id: 'cat-cond-honey',
      name: 'Honey',
      category: 'Condiments & Edibles',
      origin: 'Sundarbans & Bengal Forests',
      description: 'Unprocessed, raw multiflora honey harvested ethically without sugar adulteration.',
      image:
        'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 140 },
        { label: '500g', price: 270 },
        { label: '1kg', price: 520 },
      ],
    },
    {
      id: 'cat-cond-jaggery',
      name: 'Jaggery Powder',
      category: 'Condiments & Edibles',
      origin: 'Rural Bengal',
      description: 'Chemical-free, sun-dried organic sugarcane jaggery powder rich in natural minerals.',
      image:
        'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 75 },
        { label: '500g', price: 145 },
        { label: '1kg', price: 280 },
      ],
    },
    {
      id: 'cat-cond-jeera',
      name: 'Jeera Powder',
      category: 'Condiments & Edibles',
      origin: 'Smallholder Spice Farms',
      description: 'Slow-roasted and cold-ground organic cumin powder with intense earthy aroma.',
      image:
        'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 110 },
        { label: '500g', price: 210 },
        { label: '1kg', price: 400 },
      ],
    },
    {
      id: 'cat-cond-dhania',
      name: 'Dhania Powder',
      category: 'Condiments & Edibles',
      origin: 'Organic Spice Collective',
      description: 'Fragrant, freshly milled organic coriander seed powder with zero fillers.',
      image:
        'https://images.unsplash.com/photo-1599909533681-74fca81c18e1?auto=format&fit=crop&w=700&q=80',
      discount: 0,
      rating: null,
      variants: [
        { label: '250g', price: 35 },
        { label: '500g', price: 65 },
        { label: '1kg', price: 125 },
      ],
    },
  ],

  beliefs: [
    {
      title: '100% Organic Food',
      description:
        'We believe in delivering pure and organic goodness straight from the farm to your table. Our commitment to quality ensures that every product is free from harmful chemicals, pesticides, and additives.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>',
    },
    {
      title: 'Empowering Local Farmers',
      description:
        'Our mission is to empower local farmers and communities. By choosing our products, you support small-scale farmers and help create a more equitable and resilient agricultural ecosystem.',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    },
    {
      title: 'Investing in Minds, Building a Brighter Future',
      description:
        "At Kishalay Organics, we believe in the transformative power of education. A portion of our revenue is dedicated to supporting children's education through our foundation. Every purchase you make helps shape the future of young minds.",
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',
    },
  ],

  searchTags: [
    'Darjeeling Tea',
    'Dooars CTC Tea',
    'Dudheswar Rice',
    'Cold-Pressed Oil',
    'Cow Ghee',
    'Raw Honey',
    'Jaggery Powder',
    'Jeera Powder',
    'Dhania Powder',
  ],

  trustStrip: [
    {
      label: 'Free delivery',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    },
    {
      label: '100% secure payment',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    },
    {
      label: 'Quality guarantee',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
    },
    {
      label: '100% natural products',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8Z"/></svg>',
    },
    {
      label: 'Daily offers',
      icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>',
    },
  ],
};
