import { BlogPost, Car } from './types';

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Why Lead Generation is Key for Business Growth',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&q=80&w=800',
    date: 'Oct. 29, 2019',
    author: 'Admin',
    commentsCount: 3,
    category: 'Business & Rental Strategy',
    readTime: '5 min read',
    content: `In the rapidly evolving landscape of modern commerce, lead generation has emerged as the lifeblood of business sustainability and growth. Whether you are operating a premium vehicle rental platform like CarBook or scaling a retail enterprise, the mechanics of identifying and nurturing potential clients remain a paramount strategic focus.

### Understanding the Lead Ecosystem
A "lead" is more than just a point of contact; it represents an individual or enterprise that has demonstrated active interest in your product ecosystem. In the automotive rental industry, this could range from a traveler planning a vacation to a corporate logistics head seeking long-term fleet solutions.

### Why Quality Trumps Quantity
Many marketing departments fall into the trap of measuring lead generation purely by volume. However, low-intent inquiries often drain operations, requiring valuable sales time with minimal return on investment (ROI). 
- **High Intent Filtering**: Utilizing targeted search engine optimization (SEO), clear pricing displays, and localized booking funnels ensures that incoming leads have high booking intent.
- **Client Lifetime Value (LTV)**: By capturing high-quality corporate accounts early on, businesses can cultivate repeat bookings, elevating the overall customer lifetime value.

### Practical Strategies for CarBook Partners
1. **Interactive Fleet Calculators**: Providing immediate, transparent estimations on car rentals decreases friction and builds trust instantly.
2. **Dynamic Travel Guides**: Educational contents (like driving itineraries and road safety handbooks) naturally attract high-value tourists.
3. **Seamless CRM Integration**: Promptly following up with customized quotes for high-tier luxury vehicles ensures maximum conversion rates.

As we look toward the future, the integration of smart booking portals and customer-first feedback loops will continue to redefine how businesses capture, engage, and retain their core audience.`,
    comments: [
      { id: 'c1-1', author: 'Eleanor Vance', content: 'Incredible breakdown. The point about Quality over Quantity is highly relevant for our boutique luxury fleet.', date: 'Oct. 30, 2019' },
      { id: 'c1-2', author: 'Marcus Brody', content: 'As a travel agency operator, interactive fleet calculators have indeed increased our conversion rates by 35%. Good read!', date: 'Oct. 31, 2019' },
      { id: 'c1-3', author: 'Sophia Sterling', content: 'Simple, direct, and actionable advice. Looking forward to more insights on car rental marketing!', date: 'Nov. 01, 2019' }
    ]
  },
  {
    id: 'blog-2',
    title: 'Why Lead Generation is Key for Business Growth',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800',
    date: 'Oct. 29, 2019',
    author: 'Admin',
    commentsCount: 3,
    category: 'Lifestyle & Travel',
    readTime: '6 min read',
    content: `Adventure calls, and there is no vehicle that embodies the spirit of open-road freedom quite like a custom-tuned vintage motorcycle or a rugged off-road machine. However, translating this consumer passion into consistent business growth requires deep insights into customer desires and strategic lead acquisition.

### The Passion-Driven Lead
Unlike standard utility commuting, luxury cruiser rentals and adventure motorbiking are passion purchases. The target demographic seeks an emotional experience—the wind, the rumble of a twin-cylinder engine, and the thrill of discovery.
- **Visual Storytelling**: High-resolution, cinematic images of bikes against scenic backgrounds are the single most effective lead magnet.
- **Safety & Confidence Branding**: Since biking carries higher perceived risk, providing comprehensive insurance plans and rider training tips helps transition hesitant leads into enthusiastic customers.

### Building Referral Partnerships
One under-utilized channel in adventure automotive growth is B2B referral loops:
1. **Local Hotels & Retreats**: Travelers often ask concierges for local transportation recommendations. Supplying hotels with tailored promotional codes creates an organic lead channel.
2. **Gear Retailers**: Aligning with local protective gear and apparel shops ensures that active riders are introduced to your vehicle selection when preparing for trips.

By combining visceral, visual marketing with rigorous safety protocols and a smooth reservation flow, car and bike rental operators can tap into highly passionate demographics, converting casual browsers into lifelong brand ambassadors.`,
    comments: [
      { id: 'c2-1', author: 'Dustin Wheeler', content: 'I rented a custom cruiser last month and the visual guide on your blog was what convinced me. Spot on article.', date: 'Oct. 30, 2019' },
      { id: 'c2-2', author: 'Clara Oswald', content: 'Do you offer rider training courses for beginners? That would be a stellar lead generator!', date: 'Oct. 30, 2019' },
      { id: 'c2-3', author: 'Viktor Vance', content: 'B2B referral partnerships with local mountain cabins have doubled our SUV bookings during ski season.', date: 'Nov. 02, 2019' }
    ]
  },
  {
    id: 'blog-3',
    title: 'Why Lead Generation is Key for Business Growth',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    date: 'Oct. 29, 2019',
    author: 'Admin',
    commentsCount: 3,
    category: 'Performance Cars',
    readTime: '4 min read',
    content: `High-performance supercars represent the pinnacle of automotive engineering, combining aggressive aesthetics with blistering acceleration. For sports car rental agencies, showcasing models like the Corvette Stingray or Mustang GT is the ultimate hook. But how do you convert car enthusiasts into active rental bookings?

### The Dream Car Funnel
A substantial portion of sports car audience engagement starts as "car spotting" or wishful browsing. The key is setting up a funnel that makes renting a high-performance vehicle accessible, realistic, and highly tempting.
- **Flexible Experience Packages**: Instead of requiring a full weekly rental, offer "Track Days", "Weekend Escape" packages, or "Wedding Highlights" bookings.
- **Milestone Gifting**: Position renting a Corvette as the perfect gift for birthdays, anniversaries, or retirement milestones. Providing elegant physical gift vouchers turns gift-givers into high-value leads.

### Streamlining the Onboarding Process
A common friction point in luxury car rental is the strict verification and security deposits. While necessary, explaining these requirements gracefully can save leads:
1. **Instant Digital Verification**: Incorporating fast, cloud-based driving record and identity verification ensures a friction-free booking flow.
2. **Clear Deposit Policies**: Transparent, upfront security deposit return schedules minimize customer anxiety and bolster booking rates.

Ultimately, the goal is to bridge the gap between high-performance dreams and a realistic key-in-hand driving experience, ensuring your agency stands at the forefront of the premium rental market.`,
    comments: [
      { id: 'c3-1', author: 'Dominic Toretto', content: 'Nothing beats the feel of a V8. Creating specialized weekend packages is a game changer.', date: 'Oct. 29, 2019' },
      { id: 'c3-2', author: 'Sarah Connor', content: 'Transparent deposit policies are definitely what makes or breaks a luxury rental for me.', date: 'Oct. 31, 2019' },
      { id: 'c3-3', author: 'Bruce Wayne', content: 'Excellent article. Renting performance cars for corporate events has massive potential.', date: 'Nov. 03, 2019' }
    ]
  },
  {
    id: 'blog-4',
    title: 'Top 5 Scenic Drives for Your Weekend Rental Getaway',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=800',
    date: 'Nov. 12, 2019',
    author: 'Admin',
    commentsCount: 2,
    category: 'Travel Guides',
    readTime: '7 min read',
    content: `Sometimes, the journey itself is the destination. There is nothing quite like packing a light suitcase, tossing it into a premium sedan or rugged SUV, and heading out to explore scenic winding highways. 

Here are our top 5 recommended driving routes that turn a simple car rental into a memories-for-life adventure:

1. **The Pacific Coast Highway (California, USA)**: Over 600 miles of dramatic seaside cliffs, towering redwoods, and bridge crossings. Perfect for a convertible or premium sports car.
2. **The Amalfi Coast Road (Italy)**: A narrow, thrilling route weaving through colorful cliffside fishing villages. A compact sedan or custom motorcycle is highly recommended here!
3. **The Great Ocean Road (Australia)**: Breathtaking views of the Southern Ocean, limestone stacks, and rainforested parks.
4. **Ring Road (Iceland)**: An otherworldly volcanic loop showcasing waterfalls, glaciers, and geothermal springs. A solid 4x4 SUV is essential.
5. **The Atlantic Ocean Road (Norway)**: A series of low bridges that arch across islets, offering a close encounter with wild ocean weather.

To ensure your road trip is flawless, we recommend booking a vehicle with advanced GPS and driver-assist safety packages, ensuring absolute peace of mind while soaking in the views.`,
    comments: [
      { id: 'c4-1', author: 'Hans Zimmer', content: 'Doing the Pacific Coast Highway in a Mustang is high on my bucket list!', date: 'Nov. 13, 2019' },
      { id: 'c4-2', author: 'Lara Croft', content: 'Iceland\'s Ring Road in a Land Rover Defender is an absolute dream drive.', date: 'Nov. 15, 2019' }
    ]
  },
  {
    id: 'blog-5',
    title: 'How to Choose the Perfect Rental Car for Your Next Trip',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800',
    date: 'Dec. 05, 2019',
    author: 'Admin',
    commentsCount: 1,
    category: 'Buying Guides',
    readTime: '4 min read',
    content: `Arriving at the rental counter only to realize your rental car cannot fit your group's luggage can dampen the mood of any vacation. Choosing the perfect vehicle goes beyond picking the cheapest daily rate. It requires matching your specific itinerary, terrain, and passenger comfort needs.

### Factors to Consider:

- **Group Size & Comfort**: For couples or solo travelers, a sleek sedan or sports car offers exceptional efficiency and ease of parking. For families, an SUV with 3-row seating or ample trunk space is a necessity.
- **Terrain & Weather**: Heading to the mountains or snowy destinations? Ensure you book a 4WD or AWD SUV with proper clearance. City-heavy sightseeing trips are best navigated in agile hatchbacks or hybrid vehicles.
- **Luggage Volume**: Count your bags! A standard sedan fits approximately 2 large suitcases, while mid-to-large SUVs can comfortably stack 4-5 large bags along with carry-ons.
- **Fuel Economy**: If you plan to log hundreds of highway miles, looking at diesel, hybrid, or electric vehicle rentals can save you hundreds of dollars in fuel costs over the course of your trip.

At CarBook, we categorize our entire fleet clearly with seat counts, luggage indicators, and transmission styles, making it simpler than ever to click, book, and drive with confidence.`,
    comments: [
      { id: 'c5-1', author: 'Sherlock Holmes', content: 'Elementary yet vital details. Most people forget to count the suitcases!', date: 'Dec. 06, 2019' }
    ]
  }
];

export const INITIAL_CARS: Car[] = [
  {
    id: 'car-1',
    name: 'Jeep Wrangler Unlimited',
    brand: 'Jeep',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 89,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    seats: 5,
    rating: 4.9,
    description: 'The ultimate adventure vehicle. Removable doors, 4WD traction, high ground clearance, and an iconic rugged build designed to conquer sand dunes, forest trails, or coastal highways.'
  },
  {
    id: 'car-2',
    name: 'Chevrolet Corvette Stingray',
    brand: 'Chevrolet',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 199,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    seats: 2,
    rating: 5.0,
    description: 'Turn heads wherever you go. A mid-engine design, aggressive aerodynamics, and a roaring V8 engine that accelerates from 0 to 60 mph in under 3 seconds. The pinnacle of modern sports performance.'
  },
  {
    id: 'car-3',
    name: 'Tesla Model S Plaid',
    brand: 'Tesla',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 149,
    transmission: 'Automatic',
    fuel: 'Electric',
    seats: 5,
    rating: 4.8,
    description: 'Blistering speed meets silent luxury. Boasting over 1,020 horsepower, standard Autopilot assistance, an ultra-modern yoke cabin, and zero emissions, it provides an exquisite electric grand touring experience.'
  },
  {
    id: 'car-4',
    name: 'BMW M4 Competition',
    brand: 'BMW',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 159,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    seats: 4,
    rating: 4.9,
    description: 'The benchmark of German sports coupes. Precision handling, turbocharged six-cylinder performance, a custom carbon-fiber roof, and a luxurious driver-focused cockpit engineered for maximum engagement.'
  },
  {
    id: 'car-5',
    name: 'Land Rover Defender 110',
    brand: 'Land Rover',
    category: 'SUV',
    image: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 129,
    transmission: 'Automatic',
    fuel: 'Diesel',
    seats: 7,
    rating: 4.7,
    description: 'A modern icon reborn. Combining world-class off-road capability with a comfortable, high-tech seven-seat interior. Featuring advanced air suspension and off-road cameras for any wilderness expedition.'
  },
  {
    id: 'car-6',
    name: 'Audi A6 Prestige',
    brand: 'Audi',
    category: 'Sedan',
    image: 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 79,
    transmission: 'Automatic',
    fuel: 'Hybrid',
    seats: 5,
    rating: 4.8,
    description: 'Understated executive comfort. Featuring standard Quattro all-wheel drive, a virtual cockpit navigation system, ambient interior lighting, and a smooth mild-hybrid engine that returns excellent mileage.'
  },
  {
    id: 'car-7',
    name: 'Mercedes-Benz E-Class Cabriolet',
    brand: 'Mercedes-Benz',
    category: 'Luxury',
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 119,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    seats: 4,
    rating: 4.9,
    description: 'Open-air refinement at its finest. Cruise with the acoustic soft top down while enjoying Airscarf neck warming and the dual-screen hyperscreen dashboard. The perfect companion for coastal getaways.'
  },
  {
    id: 'car-8',
    name: 'Ford Mustang GT Fastback',
    brand: 'Ford',
    category: 'Sports',
    image: 'https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?auto=format&fit=crop&q=80&w=800',
    pricePerDay: 99,
    transmission: 'Automatic',
    fuel: 'Gasoline',
    seats: 4,
    rating: 4.8,
    description: 'Unleash raw American muscle. Featuring the legendary 5.0L Coyote V8 engine, active valved exhaust notes, racing stripes, and retro-modern digital displays that evoke decades of high-velocity heritage.'
  }
];

export const POPULAR_LOCATIONS = [
  'Los Angeles International Airport (LAX)',
  'San Francisco Downtown Office',
  'Las Vegas Strip Plaza',
  'Miami South Beach Terminal',
  'New York JFK Airport Hub',
  'Seattle Central Station'
];
