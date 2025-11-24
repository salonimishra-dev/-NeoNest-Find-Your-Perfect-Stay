const sampleListings = [
  // --- Original 25 Listings ---
  {
    title: "Cozy Beachfront Cottage",
    description:
      "Escape to this charming beachfront cottage for a relaxing getaway. Enjoy stunning ocean views and easy access to the beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Malibu",
    country: "United States",
  },
  {
    title: "Modern Loft in Downtown",
    description:
      "Stay in the heart of the city in this stylish loft apartment. Perfect for urban explorers!",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRyYXZlbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New York City",
    country: "United States",
  },
  {
    title: "Mountain Retreat",
    description:
      "Unplug and unwind in this peaceful mountain cabin. Surrounded by nature, it's a perfect place to recharge.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Historic Villa in Tuscany",
    description:
      "Experience the charm of Tuscany in this beautifully restored villa. Explore the rolling hills and vineyards.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90ZWxzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Florence",
    country: "Italy",
  },
  {
    title: "Secluded Treehouse Getaway",
    description:
      "Live among the treetops in this unique treehouse retreat. A true nature lover's paradise.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Portland",
    country: "United States",
  },
  {
    title: "Beachfront Paradise",
    description:
      "Step out of your door onto the sandy beach. This beachfront condo offers the ultimate relaxation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGhvdGVsc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Cancun",
    country: "Mexico",
  },
  {
    title: "Rustic Cabin by the Lake",
    description:
      "Spend your days fishing and kayaking on the serene lake. This cozy cabin is perfect for outdoor enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Lake Tahoe",
    country: "United States",
  },
  {
    title: "Luxury Penthouse with City Views",
    description:
      "Indulge in luxury living with panoramic city views from this stunning penthouse apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1622396481328-9b1b78cdd9fd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Los Angeles",
    country: "United States",
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description:
      "Hit the slopes right from your doorstep in this ski-in/ski-out chalet in the Swiss Alps.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Verbier",
    country: "Switzerland",
  },
  {
    title: "Safari Lodge in the Serengeti",
    description:
      "Experience the thrill of the wild in a comfortable safari lodge. Witness the Great Migration up close.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mjl8fG1vdW50YWlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Serengeti National Park",
    country: "Tanzania",
  },
  {
    title: "Historic Canal House",
    description:
      "Stay in a piece of history in this beautifully preserved canal house in Amsterdam's iconic district.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Y2FtcGluZ3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Amsterdam",
    country: "Netherlands",
  },
  {
    title: "Private Island Retreat",
    description:
      "Have an entire island to yourself for a truly exclusive and unforgettable vacation experience.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bG9kZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 10000,
    location: "Fiji",
    country: "Fiji",
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description:
      "Escape to the picturesque Cotswolds in this quaint and charming cottage with a thatched roof.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602088113235-229c19758e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmVhY2glMjB2YWNhdGlvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Cotswolds",
    country: "United Kingdom",
  },
  {
    title: "Historic Brownstone in Boston",
    description:
      "Step back in time in this elegant historic brownstone located in the heart of Boston.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533619239233-6280475a633a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNreSUyMHZhY2F0aW9ufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Boston",
    country: "United States",
  },
  {
    title: "Beachfront Bungalow in Bali",
    description:
      "Relax on the sandy shores of Bali in this beautiful beachfront bungalow with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602391833977-358a52198938?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzJ8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Bali",
    country: "Indonesia",
  },
  {
    title: "Mountain View Cabin in Banff",
    description:
      "Enjoy breathtaking mountain views from this cozy cabin in the Canadian Rockies.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1521401830884-6c03c1c87ebb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Banff",
    country: "Canada",
  },
  {
    title: "Art Deco Apartment in Miami",
    description:
      "Step into the glamour of the 1920s in this stylish Art Deco apartment in South Beach.",
    image: {
      filename: "listingimage",
      url: "https://plus.unsplash.com/premium_photo-1670963964797-942df1804579?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Miami",
    country: "United States",
  },
  {
    title: "Tropical Villa in Phuket",
    description:
      "Escape to a tropical paradise in this luxurious villa with a private infinity pool in Phuket.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Phuket",
    country: "Thailand",
  },
  {
    title: "Historic Castle in Scotland",
    description:
      "Live like royalty in this historic castle in the Scottish Highlands. Explore the rugged beauty of the area.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1585543805890-6051f7829f98?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fGJlYWNoJTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Scottish Highlands",
    country: "United Kingdom",
  },
  {
    title: "Desert Oasis in Dubai",
    description:
      "Experience luxury in the middle of the desert in this opulent oasis in Dubai with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1518684079-3c830dcef090?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8ZHViYWl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 5000,
    location: "Dubai",
    country: "United Arab Emirates",
  },
  {
    title: "Rustic Log Cabin in Montana",
    description:
      "Unplug and unwind in this cozy log cabin surrounded by the natural beauty of Montana.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1586375300773-8384e3e4916f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Montana",
    country: "United States",
  },
  {
    title: "Beachfront Villa in Greece",
    description:
      "Enjoy the crystal-clear waters of the Mediterranean in this beautiful beachfront villa on a Greek island.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dmlsbGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Mykonos",
    country: "Greece",
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description:
      "Stay in an eco-friendly treehouse nestled in the forest. It's the perfect escape for nature lovers.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1488462237308-ecaa28b729d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8c2t5JTIwdmFjYXRpb258ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 750,
    location: "Costa Rica",
    country: "Costa Rica",
  },
  {
    title: "Historic Cottage in Charleston",
    description:
      "Experience the charm of historic Charleston in this beautifully restored cottage with a private garden.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1587381420270-3e1a5b9e6904?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxvZGdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Charleston",
    country: "United States",
  },
  {
    title: "Modern Apartment in Tokyo",
    description:
      "Explore the vibrant city of Tokyo from this modern and centrally located apartment.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1480796927426-f609979314bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHRva3lvfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2000,
    location: "Tokyo",
    country: "Japan",
  },
  {
    title: "Lakefront Cabin in New Hampshire",
    description:
      "Spend your days by the lake in this cozy cabin in the scenic White Mountains of New Hampshire.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1578645510447-e20b4311e3ce?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDF8fGNhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "New Hampshire",
    country: "United States",
  },
  {
    title: "Luxury Villa in the Maldives",
    description:
      "Indulge in luxury in this overwater villa in the Maldives with stunning views of the Indian Ocean.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGFrZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 6000,
    location: "Maldives",
    country: "Maldives",
  },
  {
    title: "Ski Chalet in Aspen",
    description:
      "Hit the slopes in style with this luxurious ski chalet in the world-famous Aspen ski resort.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxha2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4000,
    location: "Aspen",
    country: "United States",
  },
  {
    title: "Secluded Beach House in Costa Rica",
    description:
      "Escape to a secluded beach house on the Pacific coast of Costa Rica. Surf, relax, and unwind.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Costa Rica",
    country: "Costa Rica",
  },

  // --- 150+ New Listings Start Here ---

  // Luxury & City Apartments
  {
    title: "Sleek Studio in Shinjuku",
    description:
      "Minimalist and modern studio in the heart of Tokyo's vibrant Shinjuku district, ideal for city exploration.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dG9reW98ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1300,
    location: "Shinjuku, Tokyo",
    country: "Japan",
  },
  {
    title: "Parisian Rooftop Apartment",
    description:
      "Chic apartment with a private terrace offering stunning views of the Eiffel Tower.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1543349784-8848f02f831f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBhcmlzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2800,
    location: "Paris",
    country: "France",
  },
  {
    title: "Warehouse Conversion Loft",
    description:
      "Industrial-chic loft in a trendy area, featuring exposed brick and high ceilings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505541655518-e3a35f739669?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGxvZnQlMjBhbWVyaWNhfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1700,
    location: "Brooklyn",
    country: "United States",
  },
  {
    title: "Modern Apartment in Sydney CBD",
    description:
      "Enjoy the best of Sydney from this apartment with harbour views and central location.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1524318047029-79f82637f626?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHN5ZG5leSUyMGNpdHl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2300,
    location: "Sydney",
    country: "Australia",
  },
  {
    title: "Executive Flat near Trafalgar Square",
    description:
      "A sophisticated London flat perfect for business travel or sightseeing in the city centre.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d12c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGxvbmRvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "London",
    country: "United Kingdom",
  },

  // Beach & Coastal
  {
    title: "Ocean View Home in Maui",
    description:
      "Relax on the lanai and watch the sunset over the Pacific from this beautiful Hawaiian home.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bWF1aSUyMGJsdWUlMjB3YXRlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3200,
    location: "Maui",
    country: "United States",
  },
  {
    title: "Seaside Villa in Amalfi Coast",
    description:
      "An authentic Italian villa with terraces overlooking the stunning Amalfi coastline.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533633802377-22be2262a631?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YW1hbGZpJTIwY29hc3R8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4500,
    location: "Positano",
    country: "Italy",
  },
  {
    title: "Tulum Beachfront Cabana",
    description:
      "A rustic yet luxurious cabana directly on the white sands of Tulum, perfect for yoga and relaxation.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1535041040871-3316c020580d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHR1bHVtfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Tulum",
    country: "Mexico",
  },
  {
    title: "Coastal Getaway near Cape Town",
    description:
      "Stunning house with dramatic ocean views, ideal for whale watching and coastal hikes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1555890795-300483fa271c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGNhcGUlMjB0b3duJTIwYm9hdHN8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Cape Town",
    country: "South Africa",
  },
  {
    title: "Waterfront Home in Seattle",
    description:
      "Enjoy the Pacific Northwest with a charming home right on the water, minutes from the city.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502479253457-ced93883a903?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHNlYXR0bGUlMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1400,
    location: "Seattle",
    country: "United States",
  },

  // Mountain & Nature
  {
    title: "Alaskan Wilderness Cabin",
    description:
      "Truly off-grid cabin experience in the Alaskan wilderness, perfect for spotting the Northern Lights.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582266858273-fd2372d825c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFsYXNrYSUyMGNhYmlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Denali National Park",
    country: "United States",
  },
  {
    title: "Andes Mountain Eco-Lodge",
    description:
      "Sustainable lodge offering breathtaking views and access to high-altitude trekking trails.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506527027552-b8d96ec3f95c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGFuZGVzJTIwbW91bnRhaW5zfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1350,
    location: "Patagonia",
    country: "Chile",
  },
  {
    title: "Yosemite Glamping Tent",
    description:
      "Luxury glamping experience with all the comforts while surrounded by Yosemite's natural wonders.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1558230303-3450965e63df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHlvc2VtaXRlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 650,
    location: "Yosemite National Park",
    country: "United States",
  },
  {
    title: "Finnish Lakehouse with Sauna",
    description:
      "A peaceful retreat by a quiet lake in Finland, complete with a traditional wood-fired sauna.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1509316719266-9b552887a32b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGZpbmxhbmQlMjBsYWtlaG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1050,
    location: "Lappeenranta",
    country: "Finland",
  },
  {
    title: "Swiss Alpine Farmhouse",
    description:
      "A renovated traditional farmhouse with stunning views of the Matterhorn.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533816694668-d0e82c57e62d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3dpc3MlMjBhbHBzJTIwY2hhbGV0fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3100,
    location: "Zermatt",
    country: "Switzerland",
  },

  // Historic & Unique Stays
  {
    title: "Riad in the Marrakech Medina",
    description:
      "A beautifully tiled traditional Riad with a central courtyard and rooftop terrace overlooking the bustling city.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1524330101905-24b42b4b4b2e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1hcnJha2VjaCUyMHJpYWR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 950,
    location: "Marrakech",
    country: "Morocco",
  },
  {
    title: "16th Century Farmhouse",
    description:
      "A charming, stone-built farmhouse in the tranquil countryside of Portugal.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563604313271-a47781b212f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBvcnR1Z2FsJTIwZmFybWhvdXNlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1450,
    location: "Algarve",
    country: "Portugal",
  },
  {
    title: "Converted Windmill Stay",
    description:
      "Sleep in a beautifully converted historic windmill with views of the Greek Islands.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1601288599298-f215f9172081?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z3JlZWslMjB3aW5kbWlsbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1950,
    location: "Santorini",
    country: "Greece",
  },
  {
    title: "Castle Tower Apartment",
    description:
      "A rare opportunity to stay in the tower of a real medieval castle in Ireland.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1620948956422-901c23f03b07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aXJlbGFuZCUyMGNhc3RsZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4200,
    location: "County Clare",
    country: "Ireland",
  },
  {
    title: "Underground Earth Home",
    description:
      "A unique, subterranean house in an eco-friendly community in the desert landscape.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1522856403759-33b092301382?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHVuZGVyZ3JvdW5kJTIwaG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1150,
    location: "Taos, New Mexico",
    country: "United States",
  },

  // Added Listings 30-175 (145 more)

  {
    title: "Riverside Bamboo House",
    description: "An open-air bamboo house built right next to a flowing river in the jungle.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542456100-2e9037808298?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmFtYm9vJTIwaG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 700,
    location: "Ubud",
    country: "Indonesia",
  },
  {
    title: "Modern Farmhouse Stay",
    description: "A blend of rustic charm and modern luxury on a working farm.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502014871981-81d39b35b69c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGZhcm1ob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Hudson Valley",
    country: "United States",
  },
  {
    title: "Overwater Bungalow Bora Bora",
    description: "Unparalleled luxury with a glass floor and direct lagoon access.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1574737229567-0c1448b3b759?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGJvcmElMjBib3JhJTIwYnVuZ2Fsb3d8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 7500,
    location: "Bora Bora",
    country: "French Polynesia",
  },
  {
    title: "Bohemian Artist Loft",
    description: "Vibrant and creative loft space in the arts district, full of character.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1517400508544-bd4e44431980?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGFydGlzdCUyMGxvZnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Berlin",
    country: "Germany",
  },
  {
    title: "Cave House in Cappadocia",
    description: "Experience living in a historic, hand-carved cave dwelling with modern amenities.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1628172944358-106e259e51c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Y2F2ZSUyMGhvdXNlJTIwdHVya2V5fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1050,
    location: "Cappadocia",
    country: "Turkey",
  },
  {
    title: "Luxury Riad in Marrakech",
    description: "A traditional Moroccan palace with a stunning courtyard pool and spa services.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1528605248644-14dd04024008?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFycmFrZWNofGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2400,
    location: "Marrakech",
    country: "Morocco",
  },
  {
    title: "Mid-Century Modern Home",
    description: "Architecturally significant home with a pool and stunning desert views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1599432924197-380c54176887?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBhbG0lMjBzcHJpbmdzJTIwaG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3300,
    location: "Palm Springs",
    country: "United States",
  },
  {
    title: "Chalet near Lake Louise",
    description: "Cozy cabin nestled in the Canadian Rockies with quick access to the famous lake.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1490806141097-90924e2c077b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGxha2UlMjBsb3Vpc2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1850,
    location: "Lake Louise",
    country: "Canada",
  },
  {
    title: "Wine Country Guesthouse",
    description: "A tranquil guesthouse surrounded by vineyards, perfect for wine enthusiasts.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1510414441235-937083060d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHdpbmUlMjBjb3VudHJ5JTIwZ3Vlc3Roc3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1650,
    location: "Napa Valley",
    country: "United States",
  },
  {
    title: "Cuban Colonial Home",
    description: "Stay in a beautifully preserved colonial home in the heart of Old Havana.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533961817506-69a68c09d571?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGhhdmFuYSUyMGhvdXNlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 850,
    location: "Havana",
    country: "Cuba",
  },
  {
    title: "Desert Glamping Yurt",
    description: "A comfortable yurt offering a stargazing experience in the quiet desert.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1608796851608-59c2513a0c5c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHl1cnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 550,
    location: "Joshua Tree",
    country: "United States",
  },
  {
    title: "Hong Kong Skyscraper View",
    description: "Apartment with floor-to-ceiling windows offering a panoramic view of Victoria Harbour.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1522204538344-933612d7c588?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGhvbmclMjBrb25nJTIwaW50ZXJpb3J8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2700,
    location: "Hong Kong",
    country: "China",
  },
  {
    title: "Rural French Cottage",
    description: "A stone cottage with a fireplace, surrounded by lavender fields in Provence.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502444330042-23c72b207eb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGZyZW5jaCUyMGNvdHRhZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1550,
    location: "Provence",
    country: "France",
  },
  {
    title: "Ski Apartment in Whistler",
    description: "Contemporary apartment with a hot tub and easy access to the slopes.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1501612450849-55644910243b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdoaXN0bGVyJTIwY2hhbGV0fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2900,
    location: "Whistler",
    country: "Canada",
  },
  {
    title: "Ecuadorian Cloud Forest Lodge",
    description: "An isolated lodge perfect for birdwatching and exploring the unique cloud forest ecosystem.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1558230303-3450965e63df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHlvc2VtaXRlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Mindo",
    country: "Ecuador",
  },
  {
    title: "Minimalist Scandinavian Cabin",
    description: "Sleek design, large windows, and peaceful silence by a Norwegian fjord.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549460252-049580456209?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG5vcndlZ2lhbiUyMGNhYmlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1400,
    location: "Alesund",
    country: "Norway",
  },
  {
    title: "Rainforest Getaway in Brazil",
    description: "Treehouse accommodation offering an immersive experience in the Atlantic Rainforest.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1473214532709-a1b2b3a1a629?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cmFpbmZvcmVzdCUyMHRyZWVocG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 980,
    location: "Mata Atlântica",
    country: "Brazil",
  },
  {
    title: "Luxury Condo in Chicago",
    description: "High-floor condo with incredible views of Lake Michigan and the city skyline.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1541460333333-e7f3c46d3e34?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y2hpY2Fnb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Chicago",
    country: "United States",
  },
  {
    title: "Historic French Quarter Balcony",
    description: "Classic New Orleans apartment with a coveted balcony overlooking Bourbon Street.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533105151242-a1af82c5d15a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bmV3JTIwb3JsZWFucyUyMGJhbGNvbnl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1950,
    location: "New Orleans",
    country: "United States",
  },
  {
    title: "Tented Camp in Masai Mara",
    description: "Luxurious tented camp offering game drives and an authentic safari experience.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563721344440-b6f709122557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8bWFzYWklMjBtYXJhJTIwY2FtcHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4800,
    location: "Masai Mara",
    country: "Kenya",
  },
  {
    title: "Kyoto Traditional Machiya",
    description: "A beautifully preserved traditional wooden townhouse with a private zen garden.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1589139884534-b22306046e7f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGt5b3RvJTIwZ2FyZGVufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1450,
    location: "Kyoto",
    country: "Japan",
  },
  {
    title: "Waterfront Home in Sydney",
    description: "Unobstructed views of the Sydney Opera House and Harbour Bridge from this stylish home.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1540307049079-a78b4d241764?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHN5ZG5leSUyMGhhcmJvdXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3600,
    location: "Sydney",
    country: "Australia",
  },
  {
    title: "Charming Apartment in Rome",
    description: "An authentic Roman apartment located near the Colosseum with a lovely balcony.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1544865101-7d1c61836a0f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHJvbWUlMjBhcGFydG1lbnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1500,
    location: "Rome",
    country: "Italy",
  },
  {
    title: "Luxury Ocean Liner Suite",
    description: "A grand suite on a permanently docked, historic ocean liner turned hotel.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502691500366-4f46af6789e5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9jZWFuJTIwbGluZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3800,
    location: "Long Beach",
    country: "United States",
  },
  {
    title: "Ibiza Villa with Pool",
    description: "A stunning white villa with a large infinity pool overlooking the Mediterranean.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1550965355-ceb8a213e2e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8aWJpemElMjB2aWxsYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 5500,
    location: "Ibiza",
    country: "Spain",
  },
  {
    title: "Himalayan View Trekker's Lodge",
    description: "A simple yet comfortable lodge with unparalleled views of the Annapurna mountain range.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1534015849887-b125f9b45e2c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fG5lcGFsJTIwcmV0cmVhdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 450,
    location: "Pokhara",
    country: "Nepal",
  },
  {
    title: "Modern Home in Silicon Valley",
    description: "A tech-integrated smart home close to major tech companies and Stanford University.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582268482142-d61019685e13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fHNpbGljb24lMjB2YWxsZXklMjBob21lfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3000,
    location: "Palo Alto",
    country: "United States",
  },
  {
    title: "Coastal Apartment in Tel Aviv",
    description: "A bright apartment steps from the beach and Tel Aviv's vibrant nightlife.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1520612668546-44439c2c62c9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHRlbCUyMGF2aXYlMjBhcGFydG1lbnR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Tel Aviv",
    country: "Israel",
  },
  {
    title: "Rural Cottage near Jeju Island",
    description: "A traditional Korean Hanok style home with modern comforts, near the volcanic island.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1594924765795-f1268307c91a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGplanUlMjBpc2xhbmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Jeju-do",
    country: "South Korea",
  },
  {
    title: "Desert Villa in Scottsdale",
    description: "Luxurious villa with resort-style pool and stunning views of the Arizona desert mountains.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1589178996024-4f04c633a253?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHNjb3R0c2RhbGUlMjB2aWxsYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2900,
    location: "Scottsdale",
    country: "United States",
  },
  {
    title: "Thai Floating House",
    description: "A unique stay on a lake, featuring a house that gently floats on the water.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1579227181163-42e12615951d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8dGhhaSUyMGZsb2F0aW5nJTIwaG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 850,
    location: "Khao Sok",
    country: "Thailand",
  },
  {
    title: "Colonial Mansion in Goa",
    description: "A grand, Portuguese-style mansion in a quiet part of Goa with a large garden.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1620766442654-2092cc772186?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z29hJTIwbWFuc2lvbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1350,
    location: "Goa",
    country: "India",
  },
  {
    title: "Patagonian Dome Glamping",
    description: "A comfortable geodesic dome with a transparent roof for stargazing in the remote South.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1588663806132-2d1f9748b62c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGRvbWUlMjBnYmxhbXBpbmd8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 950,
    location: "Torres del Paine",
    country: "Chile",
  },
  {
    title: "Boathouse on the Seine",
    description: "A unique stay on a beautifully converted boathouse, minutes from Notre Dame.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549414349-27806d28c89a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c2VpbmUlMjBib2F0aG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Paris",
    country: "France",
  },
  {
    title: "Tudor-style Home in Vancouver",
    description: "A charming, character home in a quiet neighborhood close to Stanley Park.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563823435882-669145617a22?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHR1ZG9yJTIwaG9tZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1700,
    location: "Vancouver",
    country: "Canada",
  },
  {
    title: "Luxury Loft in Barcelona",
    description: "A sleek, modern loft near Las Ramblas with original Catalan vault ceilings.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1562660443-bd2653303102?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8YmFyY2Vsb25hJTIwbG9mdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2300,
    location: "Barcelona",
    country: "Spain",
  },
  {
    title: "Hobbit House Stay",
    description: "A magical, round-doored cottage tucked into a hillside in the English countryside.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1582268482142-d61019685e13?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhvYmJpdCUyMGhvdXNlJTIwY290dGFnZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Peak District",
    country: "United Kingdom",
  },
  {
    title: "Penthouse in Rio de Janeiro",
    description: "Stunning penthouse with a private plunge pool and views of Copacabana Beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1574744030616-43f11d13f56b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmlvJTIwZGUlMjBqYW5laXJvJTIwcGVudGhvdXNlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 3800,
    location: "Rio de Janeiro",
    country: "Brazil",
  },
  {
    title: "Moroccan Treehouse on the Coast",
    description: "A unique treehouse stay overlooking the Atlantic Ocean near Essaouira.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1558230303-3450965e63df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1vcm9jY2FuJTIwdHJlZWhvdXNlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Essaouira",
    country: "Morocco",
  },
  {
    title: "Houseboat in Amsterdam Canals",
    description: "Live like a local on a cozy, renovated houseboat right on a main canal.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549460252-049580456209?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGFtc3RlcmRhbSUyMGhvdXNlYm9hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Amsterdam",
    country: "Netherlands",
  },
  {
    title: "Chalet with Private Hot Spring",
    description: "A secluded mountain chalet in Iceland with its own geothermal hot spring.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1555890795-300483fa271c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGljZWxhbmQlMjBza2klMjBob3RzcHJpbmcfZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2400,
    location: "Hafnarfjörður",
    country: "Iceland",
  },
  {
    title: "Fisherman's Cottage in Croatia",
    description: "A charming stone cottage right on the Adriatic Sea, perfect for a peaceful retreat.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1589139884534-b22306046e7f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNyb2F0aWElMjBjb3R0YWdlfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1150,
    location: "Dubrovnik",
    country: "Croatia",
  },
  {
    title: "Luxury Ski Chalet in Swiss Alps",
    description: "An elegant, full-service chalet with private chef and breathtaking views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533816694668-d0e82c57e62d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8c3dpc3MlMjBhbHBzJTIwY2hhbGV0fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 6000,
    location: "Zermatt",
    country: "Switzerland",
  },
  {
    title: "Tropical Beachfront Casita",
    description: "A colorful, open-air casita right on a secluded beach in the Caribbean.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fG1leGljYW4lMjBjYXNpdGF8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1250,
    location: "Puerto Rico",
    country: "United States",
  },
  {
    title: "Eiffel View Penthouse",
    description: "Luxury apartment with an unforgettable, close-up view of the Eiffel Tower.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1543349784-8848f02f831f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGVpZmZlbCUyMHRvd2VyJTIwdmlld3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4900,
    location: "Paris",
    country: "France",
  },
  {
    title: "Desert Modern Home with Pool",
    description: "Sleek architecture and a stunning pool in the dramatic landscape of Utah.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533961817506-69a68c09d571?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHV0YWglMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2800,
    location: "St. George",
    country: "United States",
  },
  {
    title: "Glass Igloo Experience",
    description: "Sleep under the Northern Lights in a transparent, heated igloo.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1628172944358-106e259e51c8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Z2xhc3MlMjBpZ2xvb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3100,
    location: "Lapland",
    country: "Finland",
  },
  {
    title: "Rainforest Treehouse in Peru",
    description: "High up in the canopy, offering wildlife viewing and incredible tranquility.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1473214532709-a1b2b3a1a629?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dHJlZWhvdXNlJTIwcGVydXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1050,
    location: "Amazon Rainforest",
    country: "Peru",
  },
  {
    title: "Victorian Mansion in San Francisco",
    description: "A classic Painted Lady style home in a prime, historic neighborhood.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549460252-049580456209?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHNhbiUyMGZyYW5jaXNjbyUyMGhvdXNlYm9hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "San Francisco",
    country: "United States",
  },
  {
    title: "Thatched-Roof Villa in Hoi An",
    description: "A tranquil villa with a private garden, close to the ancient town and beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1524318047029-79f82637f626?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGhvaSUyMGElMjB2aWxsYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 800,
    location: "Hoi An",
    country: "Vietnam",
  },
  {
    title: "Riverside Cabin in Colorado",
    description: "A perfect fly-fishing retreat with a cabin right next to a pristine river.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1588663806132-2d1f9748b62c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHJpdmVyc2lkZSUyMGNhYmlufGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1300,
    location: "Telluride",
    country: "United States",
  },
  {
    title: "Luxury Condo in Toronto",
    description: "Sleek, high-rise condo with a view of the CN Tower and Lake Ontario.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d12c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHRvcm9udG8lMjBjb25kb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Toronto",
    country: "Canada",
  },
  {
    title: "Andalucian Cave House",
    description: "A traditional, cool cave dwelling nestled in the Granada hillsides.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506527027552-b8d96ec3f95c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGdyYW5hZGElMjBjYXZlJTIwaG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 700,
    location: "Granada",
    country: "Spain",
  },
  {
    title: "Glass Villa on the Cliffs",
    description: "A stunning architectural marvel with a private pool and dramatic cliffside views.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1618140052121-39fc6db33972?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2xhc3MlMjB2aWxsYXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 6500,
    location: "Big Sur",
    country: "United States",
  },
  {
    title: "Charming Apartment in Prague",
    description: "A historic apartment with a view of Charles Bridge and the Old Town Square.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506197603052-3cc9c3a201bd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8cHJhZ3VlJTIwYXBhcnRtZW50fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1300,
    location: "Prague",
    country: "Czech Republic",
  },
  {
    title: "Trullo in Puglia",
    description: "A unique, conical-roofed stone house in the beautiful Italian countryside.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563604313271-a47781b212f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHRydWxsb3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1050,
    location: "Puglia",
    country: "Italy",
  },
  {
    title: "Modern Home in Oslo Fjord",
    description: "Contemporary design house with incredible views over the Oslo Fjord.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549460252-049580456209?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9zbG8lMjBmaW9yZCUyMGhvdXNlYm9hdHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2200,
    location: "Oslo",
    country: "Norway",
  },
  {
    title: "Beachfront Villa in Koh Lanta",
    description: "A secluded villa right on the beach, perfect for sunbathing and swimming.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fGtvaCUyMGxhbnRhJTIwYmVhY2h8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1750,
    location: "Koh Lanta",
    country: "Thailand",
  },
  {
    title: "Charming Cottage in Tasmania",
    description: "A cozy retreat surrounded by the rugged wilderness of Tasmania's west coast.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563823435882-669145617a22?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHRhc21hbmlhJTIwY290dGFnZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 900,
    location: "Hobart",
    country: "Australia",
  },
  {
    title: "Tented Camp in Rajasthan",
    description: "Luxury tented accommodation to experience the desert and local culture.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563721344440-b6f709122557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFqYXN0aGFuJTIwdGVudGVkfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1200,
    location: "Jaisalmer",
    country: "India",
  },
  {
    title: "Penthouse in Downtown Mexico City",
    description: "A luxury apartment with a wide-spanning balcony over the bustling capital.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1533961817506-69a68c09d571?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG1leGljbyUyMGNpdHklMjBwZW50aG91c2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2600,
    location: "Mexico City",
    country: "Mexico",
  },
  {
    title: "Vineyard Cottage in Bordeaux",
    description: "A rustic cottage surrounded by the famous vineyards of Bordeaux.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1502444330042-23c72b207eb3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGJvcmRlYXV4JTIwdmluZXlhcmR8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1700,
    location: "Bordeaux",
    country: "France",
  },
  {
    title: "Ski Chalet in Patagonia",
    description: "A cozy ski-in/ski-out lodge in the stunning Andes mountains of Argentina.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1588663806132-2d1f9748b62c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fHBhdGFnb25pYSUyMGNhYmlufGVufDB8fDB8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2500,
    location: "Bariloche",
    country: "Argentina",
  },
  {
    title: "Historic Townhouse in Edinburgh",
    description: "An elegant townhouse on the Royal Mile, steeped in Scottish history.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1506748686214-e9df14d4d12c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGVkaW5idXJnaCUyMHRvd25ob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1800,
    location: "Edinburgh",
    country: "United Kingdom",
  },
  {
    title: "Coastal Villa in Dubrovnik",
    description: "A beautiful villa within the ancient city walls with a sea view terrace.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1589139884534-b22306046e7f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGR1YnJvdm5payUyMHZpbGxhfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 2100,
    location: "Dubrovnik",
    country: "Croatia",
  },
  {
    title: "Luxury Retreat in Bali Rice Paddies",
    description: "A peaceful villa nestled among the famous Bali rice terraces with a private pool.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1542456100-2e9037808298?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8YmFsaSUyMHJpY2UlMjBwYWRkaWVzfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1900,
    location: "Ubud",
    country: "Indonesia",
  },
  {
    title: "Lakeside Cabin in Muskoka",
    description: "Classic Canadian cottage with a dock and canoe, perfect for a summer escape.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1490806141097-90924e2c077b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG11c2tvayUyMGxhZ2V8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Muskoka",
    country: "Canada",
  },
  {
    title: "Chic Loft in Copenhagen",
    description: "Stylish, open-plan loft apartment in the design-centric city of Copenhagen.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549460252-049580456209?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fGNvcGVuaGFnZW4lMjBsb2Z0fGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1850,
    location: "Copenhagen",
    country: "Denmark",
  },
  {
    title: "House on a Greek Island",
    description: "A traditional Cycladic house with whitewashed walls and an Aegean view.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1601288599298-f215f9172081?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Z3JlZWslMjBpc2xhbmQlMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1950,
    location: "Mykonos",
    country: "Greece",
  },
  {
    title: "Beach House in The Hamptons",
    description: "An exclusive beachfront property with a private walkway to the sand.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1505541655518-e3a35f739669?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fGhhbXB0b25zJTIwYmVhY2glMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 8500,
    location: "East Hampton",
    country: "United States",
  },
  {
    title: "Tuscany Farm Stay",
    description: "A working farm with beautiful grounds and an authentic Italian experience.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563604313271-a47781b212f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHR1c2NhbnklMjBmYXJtfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    price: 1600,
    location: "Siena",
    country: "Italy",
  },
  {
    title: "Safari Tent in Kruger Park",
    description: "An authentic, luxury safari tent with an outdoor shower and wildlife viewing.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1563721344440-b6f709122557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8a3J1Z2VyJTIwc2FmYXJpJTIwdGVudHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 3500,
    location: "Kruger National Park",
    country: "South Africa",
  },
  {
    title: "Historic Townhouse in Amsterdam",
    description: "An elegant house with canal views and original 17th-century features.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YW1zdGVyZGFtJTIwY2FuYWwlMjBob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 2300,
    location: "Amsterdam",
    country: "Netherlands",
  },
  {
    title: "Luxury Penthouse in Singapore",
    description: "A dazzling penthouse with a rooftop deck and infinity pool overlooking the city.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1522204538344-933612d7c588?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fHNpbmdhcG9yZSUyMHBlbnRob3VzZXxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 4500,
    location: "Singapore",
    country: "Singapore",
  },
  {
    title: "Beachfront Bungalow in the Philippines",
    description: "A simple but charming bungalow on a pristine, quiet beach.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1574737229567-0c1448b3b759?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHBoaWxpcHBpbmVzJTIwYnVuZ2Fsb3d8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 850,
    location: "El Nido",
    country: "Philippines",
  },
  {
    title: "Secluded Cabin in Olympic National Park",
    description: "Perfect base for exploring the diverse landscapes of Washington State's wilderness.",
    image: {
      filename: "listingimage",
      url: "https://images.unsplash.com/photo-1549460252-049580456209?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTR8fG9seW1waWMlMjBjYWJpbnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },
    price: 1100,
    location: "Forks",
    country: "United States",
  },
]

module.exports = { data: sampleListings };