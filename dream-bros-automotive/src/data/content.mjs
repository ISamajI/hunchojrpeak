// Service and package content.
// Prices, durations and inclusions are copied from the shop's public booking
// page (dreambrosautomotive.setmore.com), checked December 2026. Confirm with
// the owner before the site goes live, then set needsConfirmation.prices to
// false in site.config.json.

export const vehicleSizes = [
  { id: 'sedan', label: 'Sedan / coupe' },
  { id: 'suv', label: 'SUV' },
  { id: 'truck', label: 'Truck' },
  { id: 'xl', label: '3-row van / big truck' },
];

const classicIncludes = [
  'Exterior hand wash and dry',
  'Windows cleaned by hand, inside and out',
  'Interior vacuum: carpets, mats and seats',
  'Console wipe-down',
  'Tires pressure cleaned and dressed with tire shine',
  'Clean cotton scent for the interior',
];

export const packages = [
  {
    id: 'classic',
    name: 'Classic Detail',
    kicker: 'The regular',
    blurb: 'A complete inside-and-out refresh for vehicles kept up every week or two.',
    duration: 'About 1 hr 15 min booked',
    prices: { sedan: 110, suv: 110, truck: 125, xl: 125 },
    includes: classicIncludes,
  },
  {
    id: 'luxury',
    name: 'Luxury / High-End Detail',
    kicker: 'For special cars',
    blurb: 'Every detail handled the way a high-end car should be treated, with special care on interior and exterior details and chrome.',
    duration: 'About 1 hr 10 min booked',
    prices: { sedan: 135, suv: 135, truck: 135, xl: 135 },
    includes: ['Interior and exterior detail', 'Special care on trim and fine details', 'Chrome attention'],
  },
  {
    id: 'supreme',
    name: 'Supreme Deep Detail',
    kicker: 'Most thorough wash',
    blurb: 'Everything in the Classic, taken deeper. Made for luxury vehicles or any car that needs more than a maintenance wash.',
    duration: 'About 1 hr 30 min booked',
    prices: { sedan: 180, suv: 210, truck: 210, xl: 230 },
    featured: true,
    includes: [
      ...classicIncludes.slice(0, 2),
      'Deep interior vacuum: carpets, mats and seats',
      'Light stain removal',
      'Soft-brush cleaning of console, dashboard and air vents',
      'Complete door-frame cleaning',
      'Tires pressure cleaned and dressed with tire shine',
    ],
  },
  {
    id: 'shampoo',
    name: 'Dream Wash Interior Shampoo',
    kicker: 'Stains and odors',
    blurb: 'The Supreme wash plus shampooing of carpets, mats, dash, seats and door frames. Helps lift stains and odors from coffee, pets, smoke and spills.',
    duration: 'About 1 hr booked',
    prices: { sedan: 280, suv: 280, truck: 280, xl: 280 },
    priceNote: 'Final price depends on the time and work the interior needs.',
    includes: [
      'Supreme wash, inside and out',
      'Shampoo of carpets and mats',
      'Shampoo of seats',
      'Dash and door frames cleaned',
      'Odor treatment through deep cleaning',
    ],
    caveat: 'Deep stains, or stains that have been in the vehicle a long time, may not come out completely.',
  },
  {
    id: 'wax',
    name: 'Wash & Wax Protection',
    kicker: 'Wet-look shine',
    blurb: 'A full exterior wax coat that brings the color back to a showroom finish, with a complete interior and exterior detail wash included.',
    duration: 'About 2 hrs booked',
    prices: { sedan: 320, suv: 320, truck: 320, xl: 320 },
    includes: [
      'Complete exterior wax',
      'Exterior hand wash and dry',
      'Windows cleaned by hand, inside and out',
      'Interior vacuum and console wipe-down',
      'Tires pressure cleaned and dressed with tire shine',
    ],
    caveat: 'Best on paint that is already in good condition and needs its shine enhanced or maintained.',
  },
  {
    id: 'full',
    name: 'Full Package',
    kicker: 'Wash, wax and shampoo',
    blurb: 'The complete reset: full detail wash, interior shampoo and a protective wax coat in one visit.',
    duration: 'About 2 hrs 30 min booked',
    prices: { sedan: 580, suv: 580, truck: 580, xl: 580 },
    includes: [
      'Complete interior and exterior detail wash',
      'Interior shampoo of carpets, mats and seats',
      'Full wax on exterior paint',
    ],
    caveat: 'Wax protects and enhances the shine of the paint. It is not buffing or paint correction.',
  },
  {
    id: 'extreme',
    name: 'Extreme Detailing',
    kicker: 'The long session',
    blurb: 'The longest detailing session on the menu. Call for exactly what it covers on your vehicle.',
    duration: 'About 3 hrs 30 min booked',
    prices: { sedan: 950, suv: 950, truck: 950, xl: 950 },
    includes: ['Scope confirmed with you before the appointment'],
    needsDetail: true,
  },
];

export const mobileExtras = [
  {
    id: 'hotel',
    name: 'Hotel Service',
    price: '$150',
    blurb: 'Staying in Miami? We collect your vehicle from valet, detail it at our washing area and return it to valet when it is done.',
  },
  {
    id: 'tire',
    name: 'Mobile Flat Tire Repair',
    price: '$95',
    blurb: 'Punctures, nails, slow leaks and full tire changes handled where you are. No towing, no waiting room.',
  },
  {
    id: 'mechanic',
    name: 'Mobile Mechanic Estimate',
    price: 'Free estimate',
    blurb: 'On-site estimates for your mechanical needs.',
  },
];

export const extraFeeNote =
  'Vehicles with heavy pet hair, dirt, liquid spills or sand can need extra cleaning time. The booking page lists an added fee for that, from $25 up to $90 depending on the package.';

export const valuablesNote =
  'Please remove valuables before your appointment. The shop is not responsible for missing or lost items left in the vehicle.';

// Real public reviews as shown on the shop's booking page ("from Google").
// Owner should confirm they are happy to feature them.
export const reviews = [
  {
    name: 'Viv S',
    text: 'Their service is absolutely top tier. They come to you and are so kind and knowledgeable that they make the experience easy and without stress. Roberto explains things clearly and you get the feeling that they really just want to provide the best service and solution without taking advantage of you. I highly recommend!',
  },
  {
    name: 'Angie Moreno',
    text: 'I don’t leave reviews too often but this is a must! Not only are they the sweetest guys, but Dream Bros Carwash is always so responsive, timely and professional. They come to you and will leave your car spotless!! Thank you guys!!',
  },
  {
    name: 'Mya Shofany',
    text: 'Great experience, Roberto took great care of my car and I almost didn’t recognize it when I saw it! Highly recommend the car wash!',
  },
  {
    name: 'Timothy O’Brien',
    text: 'Roberto and his team are top drawer professionals. Highly recommend him.',
  },
  {
    name: 'Brianna Brancato',
    text: 'My car came out perfect and they had excellent customer service. I would highly recommend.',
  },
];

export const detailingFaq = [
  {
    q: 'Do you come to me, or do I bring the car in?',
    a: 'Dream Bros Automotive is a mobile detailer. The team comes to your home, office or hotel in Miami and Miami Beach. Tell us where the car will be when you book and we will confirm we cover your area.',
  },
  {
    q: 'How long does a detail take?',
    a: 'A Classic Detail is booked as a 1 hour 15 minute appointment. A Supreme Deep Detail is booked for 1 hour 30 minutes, Wash & Wax for about 2 hours and the Full Package for about 2 hours 30 minutes. Heavily soiled vehicles can take longer.',
  },
  {
    q: 'How much does car detailing cost in Miami?',
    a: 'Our Classic Detail is listed at $110 for a sedan or SUV and $125 for a truck. The Supreme Deep Detail is listed at $180 for a sedan, $210 for an SUV or truck and $230 for a 3-row van or big truck. Use the price guide on this page for the other packages.',
  },
  {
    q: 'What is the difference between the Classic and the Supreme Deep Detail?',
    a: 'The Classic is a maintenance detail for cars cleaned every week or two. The Supreme adds a deeper interior vacuum, light stain removal, soft-brush cleaning of the console, dashboard and air vents, and complete door-frame cleaning.',
  },
  {
    q: 'Will the interior shampoo remove every stain?',
    a: 'It lifts most everyday stains and helps with odors from coffee, pets, smoke and spills. Deep stains, or ones that have been in the car for a long time, may not come out completely. We will tell you honestly what to expect once we see the interior.',
  },
  {
    q: 'Is there an extra charge for pet hair or sand?',
    a: 'Sometimes. Vehicles with heavy pet hair, dirt, liquid spills or sand can need extra cleaning time, and an added fee applies. We will let you know before adding it to the bill.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Bookings must be cancelled at least 24 hours before the appointment time.',
  },
  {
    q: 'Should I take anything out of the car first?',
    a: 'Yes. Please remove valuables and personal items before we arrive. It protects your belongings and lets us reach every surface.',
  },
];

// General, factual tint information. Nothing here states what film brands or
// shades the shop carries: that needs the owner.
export const tintFaq = [
  {
    q: 'What does the tint percentage mean?',
    a: 'The percentage is visible light transmission, or VLT: how much light passes through the glass and film together. A lower number is darker. 5% is often called limo tint, while 50% to 70% is a light shade that still cuts heat and glare.',
  },
  {
    q: 'How dark can window tint legally be in Florida?',
    a: 'Under Florida law, front side windows must let in more than 28% of light. On a sedan, the rear side windows and rear window must let in more than 15%. On SUVs, trucks and vans, the windows behind the driver can go as dark as 6%. The windshield may only have a non-reflective strip above the manufacturer’s AS-1 line. Rules can change, so we confirm the current limits with you before any work.',
  },
  {
    q: 'Does window tint really keep a car cooler?',
    a: 'Quality film rejects a share of the sun’s heat and blocks most UV, which matters in Miami heat. How much depends on the film type, not only on how dark it looks.',
  },
  {
    q: 'How long before I can roll the windows down?',
    a: 'Most films need a few days to cure before the windows are lowered. Your installer will give you the exact time for the film used.',
  },
  {
    q: 'How do I get a tint quote?',
    a: 'Call or send the inquiry form with your vehicle year, make and model and the windows you want done. We will confirm availability, film options and pricing.',
  },
];

export const whyUs = [
  {
    title: 'We come to you',
    text: 'Home, office or hotel valet. The detail happens where the car already is, so your day keeps moving.',
  },
  {
    title: 'Attention to detail',
    text: 'Door frames, air vents, console seams and tire shine. The small things are on the checklist, not left to chance.',
  },
  {
    title: 'Products we trust',
    text: 'We only use top-notch products, applied by hand and matched to the surface in front of us.',
  },
  {
    title: 'Care for high-end cars',
    text: 'A dedicated service for luxury and high-end vehicles, with extra care on trim, chrome and delicate finishes.',
  },
  {
    title: 'Easy to reach',
    text: 'Call, text, book online or send a message. Open every day of the week, 9 AM to 6 PM.',
  },
];
