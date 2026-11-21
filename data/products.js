// all 24 products from the sketch list
const categories = [
  { slug: 'audio', name: 'Audio' },
  { slug: 'charging', name: 'Charging' },
  { slug: 'computer', name: 'Computer' },
  { slug: 'wearables', name: 'Wearables' },
  { slug: 'smart-home', name: 'Smart Home' },
  { slug: 'phone-gear', name: 'Phone Gear' },
  { slug: 'gaming', name: 'Gaming' }
];

const products = [
  { name: 'AirWave Wireless Earbuds', category: 'audio', price: 59.99, oldPrice: 79.99, rating: 4, reviews: 128,
    desc: 'Bluetooth 5.3, 24-hour battery with case, noise cancelling, water resistant.',
    specs: ['Bluetooth 5.3', '6 hrs per charge, 24 hrs with case', 'Active noise cancelling', 'IPX4 water resistant', 'USB-C charging case'] },
  { name: 'BassBox Bluetooth Speaker', category: 'audio', price: 44.99, rating: 4, reviews: 86,
    desc: 'Small speaker with big bass. Good for your room, the park or the beach.',
    specs: ['10W output', '12 hr battery', 'IPX5 splash proof', 'Pair two speakers for stereo'] },
  { name: 'StudioMax Over-Ear Headphones', category: 'audio', price: 129.99, oldPrice: 159.99, rating: 5, reviews: 212,
    desc: 'Comfy over-ear headphones with clear sound and 40 hours of battery.',
    specs: ['40mm drivers', '40 hr battery', 'Foldable design', 'Wired 3.5mm or Bluetooth'] },
  { name: 'ClipMic USB Microphone', category: 'audio', price: 39.99, rating: 4, reviews: 54,
    desc: 'Plug and play USB mic for classes, calls and streaming.',
    specs: ['USB-C, no drivers needed', 'Cardioid pickup', 'Mute button', 'Desk stand included'] },
  { name: 'TurboCharge 65W USB-C Charger', category: 'charging', price: 34.99, oldPrice: 44.99, rating: 5, reviews: 301,
    desc: 'One charger for your laptop, tablet and phone. Fast and small.',
    specs: ['65W max output', '2 USB-C + 1 USB-A', 'GaN, travel size', 'Foldable plug'] },
  { name: 'PowerBank 20,000 mAh', category: 'charging', price: 29.99, rating: 4, reviews: 190,
    desc: 'Charge your phone up to 4 times. Fits in a backpack pocket.',
    specs: ['20,000 mAh', '22.5W fast charging', 'USB-C in/out', 'LED battery display'] },
  { name: '3-in-1 Wireless Charging Pad', category: 'charging', price: 49.99, rating: 4, reviews: 77,
    desc: 'Charge your phone, watch and earbuds at the same time.',
    specs: ['15W phone charging', 'Watch + earbuds spots', 'Non-slip base', 'Adapter included'] },
  { name: 'Braided USB-C Cable (2-pack)', category: 'charging', price: 12.99, rating: 5, reviews: 412,
    desc: 'Tough braided cables that do not tangle. 6 ft long.',
    specs: ['2 cables, 6 ft each', '60W charging', 'Nylon braided', 'USB-C to USB-C'] },
  { name: 'MechType RGB Keyboard', category: 'computer', price: 79.99, oldPrice: 99.99, rating: 4, reviews: 143,
    desc: 'Mechanical keyboard with RGB lights and clicky blue switches.',
    specs: ['Blue switches', 'Per-key RGB', 'Detachable USB-C cable', 'Full size layout'] },
  { name: 'GlideX Wireless Mouse', category: 'computer', price: 24.99, rating: 4, reviews: 98,
    desc: 'Quiet clicks, smooth tracking and a battery that lasts months.',
    specs: ['2.4GHz + Bluetooth', 'Silent buttons', '1600 DPI', 'AA battery (included)'] },
  { name: '7-in-1 USB-C Hub', category: 'computer', price: 39.99, rating: 4, reviews: 65,
    desc: 'Add HDMI, USB and SD card ports to your laptop.',
    specs: ['4K HDMI', '3x USB-A', 'SD + microSD', '100W pass-through'] },
  { name: 'HD 1080p Webcam', category: 'computer', price: 49.99, rating: 4, reviews: 59,
    desc: 'Look clear on Zoom calls. Built-in mic and privacy cover.',
    specs: ['1080p 30fps', 'Dual mics', 'Privacy cover', 'Clip mount'] },
  { name: 'Laptop Stand (Aluminum)', category: 'computer', price: 27.99, rating: 5, reviews: 233,
    desc: 'Raise your laptop to eye level. Folds flat for travel.',
    specs: ['Fits 10-17 in laptops', '6 height levels', 'Aluminum', 'Foldable'] },
  { name: '1TB Portable SSD', category: 'computer', price: 89.99, oldPrice: 109.99, rating: 5, reviews: 176,
    desc: 'Fast pocket storage for photos, games and school files.',
    specs: ['1TB', 'Up to 1050 MB/s', 'USB-C 3.2', 'Drop resistant'] },
  { name: 'FitPulse Smartwatch', category: 'wearables', price: 99.99, oldPrice: 129.99, rating: 4, reviews: 151,
    desc: 'Track steps, sleep and heart rate. Get phone notifications.',
    specs: ['1.7 in color screen', 'Heart rate + sleep', '7 day battery', 'Water resistant'] },
  { name: 'StepBand Fitness Tracker', category: 'wearables', price: 39.99, rating: 4, reviews: 88,
    desc: 'Simple and light band for steps and workouts.',
    specs: ['Step + calorie tracking', '14 day battery', 'Swim proof', 'Works with iOS and Android'] },
  { name: 'GlowBulb Smart LED (4-pack)', category: 'smart-home', price: 32.99, rating: 4, reviews: 120,
    desc: 'Change colors from your phone or with your voice.',
    specs: ['16 million colors', 'Wi-Fi, no hub needed', 'Works with voice assistants', 'E26 base'] },
  { name: 'SmartPlug Mini (2-pack)', category: 'smart-home', price: 19.99, rating: 4, reviews: 140,
    desc: 'Turn any lamp or fan into a smart device. Set schedules.',
    specs: ['2 plugs', 'Schedules + timers', 'App control', 'Compact size'] },
  { name: 'HomeCam Indoor Security Camera', category: 'smart-home', price: 44.99, rating: 4, reviews: 72,
    desc: 'See your room from anywhere. Night vision and motion alerts.',
    specs: ['1080p video', 'Night vision', 'Motion alerts', 'Two-way audio'] },
  { name: 'EchoDot-style Smart Speaker', category: 'smart-home', price: 49.99, rating: 4, reviews: 95,
    desc: 'Small smart speaker for music, timers and smart home control.',
    specs: ['Voice control', 'Wi-Fi + Bluetooth', 'Controls smart plugs and bulbs', 'Mic off button'] },
  { name: 'MagSafe-style Phone Case', category: 'phone-gear', price: 19.99, rating: 4, reviews: 164,
    desc: 'Clear case with magnets for wireless chargers and mounts.',
    specs: ['Built-in magnets', 'Raised camera edge', 'Clear, no yellowing', 'Drop tested'] },
  { name: 'Tempered Glass Screen Protector', category: 'phone-gear', price: 9.99, rating: 5, reviews: 380,
    desc: 'Easy install guard that keeps your screen safe from scratches.',
    specs: ['9H hardness', 'Install frame included', 'Bubble free', '2 pieces'] },
  { name: 'Car Phone Mount', category: 'phone-gear', price: 17.99, rating: 4, reviews: 101,
    desc: 'Holds your phone on the vent so you can see maps safely.',
    specs: ['Vent clip', 'One hand release', '360 rotation', 'Fits 4-7 in phones'] },
  { name: 'ProPad Wireless Game Controller', category: 'gaming', price: 54.99, rating: 4, reviews: 133,
    desc: 'Wireless controller for PC, Switch and phone gaming.',
    specs: ['Bluetooth + USB-C wired', '20 hr battery', 'Rumble', 'Works with PC, Switch, Android'] }
];

function slugify(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

products.forEach((p, i) => {
  p.id = i + 1;
  p.slug = slugify(p.name);
  p.categoryName = categories.find(c => c.slug === p.category).name;
  p.image = 'images/products/' + p.slug + '.svg';
});

module.exports = { products, categories };
