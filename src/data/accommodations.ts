export interface RoomItem {
  id: string;
  category: 'water-bungalow' | 'hotel-complex' | 'family-bungalow' | 'conference-center';
  nameEn: string;
  nameBn: string;
  taglineEn: string;
  taglineBn: string;
  descriptionEn: string;
  descriptionBn: string;
  image: string;
  additionalImages?: string[];
  capacity: string;
  capacityBn: string;
  bedConfig: string;
  bedConfigBn: string;
  size: string;
  sizeBn: string;
  view: string;
  viewBn: string;
  amenities: { en: string; bn: string }[];
  checkInOut: {
    checkIn: string;
    checkOut: string;
  };
  rateNoteEn: string;
  rateNoteBn: string;
}

export const accommodationCategories = [
  { id: 'all', nameEn: 'All Residences', nameBn: 'সকল আবাসন' },
  { id: 'water-bungalow', nameEn: 'Water Bungalows', nameBn: 'জলকুটির' },
  { id: 'hotel-complex', nameEn: 'Hotel Complex', nameBn: 'হোটেল কমপ্লেক্স' },
  { id: 'family-bungalow', nameEn: 'Family Bungalow', nameBn: 'ফ্যামিলি বাংলো' },
  { id: 'conference-center', nameEn: 'Conference Center', nameBn: 'কনফারেন্স সেন্টার' },
];

export const accommodationsData: RoomItem[] = [
  {
    id: 'deluxe-cottage',
    category: 'water-bungalow',
    nameEn: 'Deluxe Cottage (Water Bungalow)',
    nameBn: 'ডিলাক্স কটেজ (জলকুটির)',
    taglineEn: 'Traditional timber cottage perched directly over the tranquil lake',
    taglineBn: 'লেকের স্নিগ্ধ জলের ওপর কাঠের তৈরি ঐতিহ্যবাহী জলকুটির',
    descriptionEn: 'The hallmark accommodation of Nokkhottrobari. Built with seasoned natural wood directly on the lake with a private cantilevered balcony overlooking calm water and riparian tree canopies. Designed to bring nature into intimate proximity.',
    descriptionBn: 'নক্ষত্রবাড়ির অন্যতম মূল আকর্ষণ। শালবনের স্নিগ্ধতা ও লেকের পানির ওপর সম্পূর্ণ কাঠের তৈরি নান্দনিক কটেজ। সাথে রয়েছে নিজস্ব ব্যালকনি যেখান থেকে লেকের পানির তরঙ্গ ও পাখির কলকাকলি উপভোগ করা যায়।',
    image: '/images/resort/lake-walkway-cottages.jpg',
    additionalImages: [
      '/images/resort/hero-water-cottages-opt.jpg',
      '/images/resort/cottage-patio-view.jpg',
      '/images/resort/cottage-deck-panorama.jpg'
    ],
    capacity: '2 Adults (1 extra bed on request)',
    capacityBn: '২ জন প্রাপ্তবয়স্ক (অনুরোধে অতিরিক্ত ১টি বেড)',
    bedConfig: '1 Queen Bed',
    bedConfigBn: '১টি কুইন বেড',
    size: '168 sq ft + Private Lake Deck',
    sizeBn: '১৬৮ বর্গফুট + নিজস্ব লেক ডেক',
    view: 'Direct Lake View',
    viewBn: 'সরাসরি লেক ভিউ',
    amenities: [
      { en: 'Complimentary Set Breakfast', bn: 'কম্প্লিমেন্টারি ব্রেকফাস্ট' },
      { en: 'Hayward Swimming Pool Access', bn: 'হেওয়ার্ড সুইমিং পুল সুবিধা' },
      { en: 'Lake Boating Access', bn: 'লেকে নৌকা ভ্রমণ সুবিধা' },
      { en: 'High-speed Wi-Fi', bn: 'দ্রুতগতির ওয়াইফাই' },
      { en: 'En-suite Bathroom with Modern Fittings', bn: 'আধুনিক বাথরুম ফিটিংস' },
      { en: 'Private Overwater Balcony', bn: 'ব্যক্তিগত জলমুখী ব্যালকনি' }
    ],
    checkInOut: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM'
    },
    rateNoteEn: 'Indicative historical rate ~BDT 8,999/night (with breakfast & dinner for couple). Contact reservations for current seasonal tariffs.',
    rateNoteBn: 'ঐতিহাসিক নির্দেশক রেট ~৮,৯৯৯ টাকা/রাত (দম্পতির জন্য ব্রেকফাস্ট ও ডিনারসহ)। বর্তমান মৌসুমী রেটের জন্য যোগাযোগ করুন।'
  },
  {
    id: 'premium-suite',
    category: 'water-bungalow',
    nameEn: 'Premium Suite (Water Bungalow)',
    nameBn: 'প্রিমিয়াম স্যুট (জলকুটির)',
    taglineEn: 'Spacious two-bedroom water bungalow for families seeking lakeside seclusion',
    taglineBn: 'পরিবারের জন্য লেকের ওপর প্রশান্ত দুই কক্ষবিশিষ্ট বিলাসবহুল জলকুটির',
    descriptionEn: 'An expanded waterfront residence featuring two full connected timber bedrooms. Overlooking the widest section of the resort lake, this suite blends rustic architectural craftsmanship with warm residential comfort for families or companions.',
    descriptionBn: 'লেকের সবচেয়ে মনোরম অংশে অবস্থিত দুটি পৃথক বেডরুম সমন্বিত কাঠের প্রশস্ত স্যুট। পরিবারের সাথে কিংবা আপনজনদের নিয়ে প্রকৃতির কোলে একান্ত সময় কাটানোর আদর্শ আবহ।',
    image: '/images/resort/lakefront-cottage-reflection.jpg',
    additionalImages: [
      '/images/resort/lake-walkway-cottages.jpg',
      '/images/resort/wooden-bridge-lake.jpg'
    ],
    capacity: '4 Adults',
    capacityBn: '৪ জন প্রাপ্তবয়স্ক',
    bedConfig: '2 Queen Beds across 2 Rooms',
    bedConfigBn: '২টি পৃথক কক্ষে ২টি কুইন বেড',
    size: '336 sq ft total (168 sq ft each room)',
    sizeBn: '৩৩৬ বর্গফুট (প্রতিটি কক্ষ ১৬৮ বর্গফুট)',
    view: 'Panoramic Lake View',
    viewBn: 'প্যানোরামিক লেক ভিউ',
    amenities: [
      { en: 'Complimentary Set Breakfast for 4', bn: '৪ জনের জন্য ব্রেকফাস্ট' },
      { en: 'Swimming Pool & Jacuzzi Access', bn: 'সুইমিং পুল ও জাকুজি সুবিধা' },
      { en: 'Boating on Resort Lake', bn: 'রিসোর্ট লেকে বোট রাইডিং' },
      { en: 'Dual Air Conditioning', bn: 'পৃথক এয়ার কন্ডিশনিং' },
      { en: 'High-speed Wi-Fi', bn: 'দ্রুতগতির ওয়াইফাই' },
      { en: 'Lakeside Verandah Seating', bn: 'জলমুখী প্রশস্ত বারান্দা' }
    ],
    checkInOut: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM'
    },
    rateNoteEn: 'Tariff varies with seasonal occupancy and meal package. Enquire for current group and family tariffs.',
    rateNoteBn: 'মৌসুম ও খাদ্য প্যাকেজের ভিত্তিতে ভাড়া নির্ধারিত হয়। বর্তমান পারিবারিক রেটের জন্য যোগাযোগ করুন।'
  },
  {
    id: 'family-suite',
    category: 'water-bungalow',
    nameEn: 'Family Suite (Water Bungalow)',
    nameBn: 'ফ্যামিলি স্যুট (জলকুটির)',
    taglineEn: 'Dual-bedroom overwater bungalow with two ensuite washrooms',
    taglineBn: 'লেকের ওপর দুটি এটাচড বাথরুমসহ সম্পূর্ণ স্বয়ংসম্পূর্ণ পারিবারিক স্যুট',
    descriptionEn: 'Thoughtfully planned for privacy and convenience, offering two expansive timber bedrooms, each with its own en-suite washroom and unobstructed vistas across the water lily pools and surrounding tree canopy.',
    descriptionBn: 'সুবিধাজনক আবাসন নিশ্চিত করতে দুটি সুসজ্জিত বেডরুম ও দুটি পৃথক আধুনিক বাথরুম সম্বলিত জলকুটির। সকালের সোনালী রোদ আর সন্ধ্যায় শান্ত পানির নির্মল আবহ এখানে একাকার।',
    image: '/images/resort/hero-water-cottages-opt.jpg',
    additionalImages: [
      '/images/resort/cottage-deck-panorama.jpg'
    ],
    capacity: '4 Adults + Children',
    capacityBn: '৪ জন প্রাপ্তবয়স্ক + শিশু',
    bedConfig: '2 Full Bedrooms',
    bedConfigBn: '২টি সম্পূর্ণ বেডরুম',
    size: 'Dual Suite Layout with 2 En-suites',
    sizeBn: '২টি এটাচড ওয়াশরুমসহ বিশেষ বিন্যাস',
    view: 'Water Lily Pool & Lake View',
    viewBn: 'শাপলা লেক ও বৃক্ষরাজি ভিউ',
    amenities: [
      { en: 'Two Full Private Washrooms', bn: '২টি পৃথক ব্যক্তিগত বাথরুম' },
      { en: 'Dedicated Room Service', bn: 'রুম সার্ভিস সুবিধা' },
      { en: 'Airport Pickup Option Available', bn: 'অনুরোধে এয়ারপোর্ট পিকআপ' },
      { en: 'Breakfast Included', bn: 'কম্প্লিমেন্টারি ব্রেকফাস্ট' },
      { en: 'Pool and Boating Included', bn: 'পুল ও বোট রাইড অন্তর্ভুক্ত' }
    ],
    checkInOut: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM'
    },
    rateNoteEn: 'Advance reservation recommended. Package includes complimentary breakfast and recreational activities.',
    rateNoteBn: 'অগ্রিম বুকিং কাম্য। প্যাকেজে সকালের নাস্তা ও বিনোদন সুবিধা অন্তর্ভুক্ত।'
  },
  {
    id: 'couple-regular-hotel',
    category: 'hotel-complex',
    nameEn: 'Couple Regular (Hotel Complex)',
    nameBn: 'কাপল রেগুলার (হোটেল কমপ্লেক্স)',
    taglineEn: 'Contemporary comfort within the main resort hotel building',
    taglineBn: 'রিসোর্টের মূল আধুনিক ভবনে আরামদায়ক ও মার্জিত রুম',
    descriptionEn: 'Located inside the modern multistoried hotel complex of Nokkhottrobari. Styled with natural wood panels, refined furnishings, large windows catching the garden breeze, and complete hotel services.',
    descriptionBn: 'নক্ষত্রবাড়ির আধুনিক হোটেল ভবনে অবস্থিত পরিপাটি যুগল কক্ষ। কাঠের নান্দনিক ফিনিশিং, আরামদায়ক খাট ও জানালা দিয়ে দেখা যায় রিসোর্টের সবুজ প্রাঙ্গণ ও লেক।',
    image: '/images/resort/room-couple-regular.jpg',
    additionalImages: [
      '/images/resort/room-hotel-couple-regular.jpg'
    ],
    capacity: '2 Adults',
    capacityBn: '২ জন প্রাপ্তবয়স্ক',
    bedConfig: '1 King / Queen Bed',
    bedConfigBn: '১টি কিং / কুইন বেড',
    size: '113.85 sq ft',
    sizeBn: '১১৩.৮৫ বর্গফুট',
    view: 'Lake & Garden View',
    viewBn: 'লেক ও বাগান ভিউ',
    amenities: [
      { en: 'Air Conditioning', bn: 'শীতাতপ নিয়ন্ত্রিত (এসি)' },
      { en: 'Complimentary Set Breakfast', bn: 'সকালের নাস্তা অন্তর্ভুক্ত' },
      { en: 'High-speed Wi-Fi', bn: 'হাই-স্পিড ওয়াইফাই' },
      { en: 'Room Service Available', bn: 'রুম সার্ভিস সুবিধা' },
      { en: 'Swimming Pool Access', bn: 'সুইমিং পুল ব্যবহার' }
    ],
    checkInOut: {
      checkIn: '12:00 PM / 02:00 PM',
      checkOut: '11:00 AM / 12:00 PM'
    },
    rateNoteEn: 'Indicative historical rate ~BDT 6,999/night (with breakfast & dinner for couple). Seasonal rates subject to confirmation.',
    rateNoteBn: 'ঐতিহাসিক নির্দেশক রেট ~৬,৯৯৯ টাকা/রাত (দম্পতির জন্য ব্রেকফাস্ট ও ডিনারসহ)। বর্তমান রেটের জন্য যোগাযোগ করুন।'
  },
  {
    id: 'deluxe-couple-hotel',
    category: 'hotel-complex',
    nameEn: 'Deluxe Couple (Hotel Complex)',
    nameBn: 'ডিলাক্স কাপল (হোটেল কমপ্লেক্স)',
    taglineEn: 'Spacious 80 sqm residence with superior lounge area and garden exposure',
    taglineBn: '৮০ বর্গমিটারের প্রশস্ত ডিলাক্স কক্ষ সাথে সুপরিসর বসার স্থান',
    descriptionEn: 'A high-tier hotel room offering generous square footage (80 sqm), refined wooden interiors, work desk, and quiet elevation above the resort pathways, ideal for extended weekend retreats.',
    descriptionBn: 'হোটেল কমপ্লেক্সের সবচেয়ে খোলামেলা ৮০ বর্গমিটারের বিশেষ কক্ষ। রুচিশীল ইন্টেরিয়র, শান্ত স্নিগ্ধ পরিবেশ এবং রিসোর্টের সবুজ প্রকৃতির মনোরম দৃশ্য।',
    image: '/images/resort/room-hotel-deluxe-couple.jpg',
    additionalImages: [
      '/images/resort/room-couple-regular.jpg'
    ],
    capacity: '2 Adults',
    capacityBn: '২ জন প্রাপ্তবয়স্ক',
    bedConfig: '1 Queen Bed',
    bedConfigBn: '১টি আরামদায়ক কুইন বেড',
    size: '80 sqm (Spacious Suite Layout)',
    sizeBn: '৮০ বর্গমিটার (প্রশস্ত স্যুট বিন্যাস)',
    view: 'Resort Grounds & Landscape',
    viewBn: 'রিসোর্ট ল্যান্ডস্কেপ ও শালবন',
    amenities: [
      { en: 'Generous 80 sqm Floor Plan', bn: '৮০ বর্গমিটারের প্রশস্ত স্থান' },
      { en: 'Lounge Sitting Area', bn: 'লাউঞ্জ সিটিং এরিয়া' },
      { en: 'Full Modern Bathroom', bn: 'আধুনিক বাথরুম সুবিধা' },
      { en: 'Wi-Fi & Flat Screen TV', bn: 'ওয়াইফাই ও টিভি' },
      { en: 'Breakfast & Pool Privileges', bn: 'ব্রেকফাস্ট ও পুল সুবিধা' }
    ],
    checkInOut: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM'
    },
    rateNoteEn: 'Contact reservations for seasonal discounts and corporate tariffs.',
    rateNoteBn: 'মৌসুমী অফার ও কর্পোরেট ছাড়ের তথ্যের জন্য যোগাযোগ করুন।'
  },
  {
    id: 'twin-regular-hotel',
    category: 'hotel-complex',
    nameEn: 'Twin Regular (Hotel Complex)',
    nameBn: 'টুইন রেগুলার (হোটেল কমপ্লেক্স)',
    taglineEn: '70 sqm room with two twin single beds, perfect for friends and colleagues',
    taglineBn: 'দুইটি সিঙ্গেল বেডসহ ৭০ বর্গমিটারের আরামদায়ক কক্ষ',
    descriptionEn: 'Tailored for corporate retreat delegates, colleagues, or travelling friends. Features two comfortable single beds with individual bedside reading lights, generous closet space, and lake exposure.',
    descriptionBn: 'সহকর্মী বা বন্ধুদের জন্য বিশেষভাবে প্রস্তুতকৃত কক্ষ যেখানে রয়েছে দুটি পৃথক সিঙ্গেল বেড, পর্যাপ্ত আলো-বাতাস এবং লেকের দৃশ্য।',
    image: '/images/resort/room-hotel-twin-regular.jpg',
    additionalImages: [
      '/images/resort/room-couple-regular.jpg'
    ],
    capacity: '2 Adults',
    capacityBn: '২ জন প্রাপ্তবয়স্ক',
    bedConfig: '2 Single Beds',
    bedConfigBn: '২টি পৃথক সিঙ্গেল বেড',
    size: '70 sqm',
    sizeBn: '৭০ বর্গমিটার',
    view: 'Lake View',
    viewBn: 'লেক ভিউ',
    amenities: [
      { en: 'Twin Single Bed Configuration', bn: 'টুইন সিঙ্গেল বেড' },
      { en: 'Individual Reading Controls', bn: 'ব্যক্তিগত রিডিং লাইট' },
      { en: 'Breakfast Included', bn: 'সকালের নাস্তা অন্তর্ভুক্ত' },
      { en: 'Full Hotel Amenities', bn: 'হোটেল সুযোগ-সুবিধা' },
      { en: 'Swimming Pool Access', bn: 'সুইমিং পুল এক্সেস' }
    ],
    checkInOut: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM'
    },
    rateNoteEn: 'Popular choice for corporate teams and day-out delegates.',
    rateNoteBn: 'কর্পোরেট টিম ও ডেলিপেটদের জন্য অত্যন্ত জনপ্রিয়।'
  },
  {
    id: 'family-bungalow-residence',
    category: 'family-bungalow',
    nameEn: 'Family Bungalow Residence',
    nameBn: 'ফ্যামিলি বাংলো রেসিডেন্স',
    taglineEn: 'Private standalone sanctuary for extended families and executive retreats',
    taglineBn: 'একান্ত নিজস্ব পরিবেশে বৃহৎ পরিবার ও বিশেষ মিলনমেলার জন্য পৃথক বাংলো',
    descriptionEn: 'A secluded private residential bungalow standing amidst quiet flora. Designed for large family reunions, holiday retreats, and private gatherings that demand complete intimacy away from other guests.',
    descriptionBn: 'শালবনের একপাশে সম্পূর্ণ নিরিবিলি পরিবেশে অবস্থিত একটি স্বতন্ত্র পারিবারিক বাংলো। পারিবারিক আড্ডা, পুনর্মিলনী কিংবা একান্ত পারিবারিক মুহূর্ত উদযাপনে অনন্য।',
    image: '/images/resort/nature-canopy-resort.jpg',
    additionalImages: [
      '/images/resort/serene-resort-pathway.jpg',
      '/images/resort/water-reflections-twilight.jpg'
    ],
    capacity: 'Large Families & Groups (Up to 8-10)',
    capacityBn: 'বৃহৎ পরিবার ও গ্রুপ (৮-১০ জন)',
    bedConfig: 'Multi-Bedroom Private Bungalow',
    bedConfigBn: 'একাধিক বেডরুম বিশিষ্ট বাংলো',
    size: 'Standalone Private Compound',
    sizeBn: 'স্বতন্ত্র ব্যক্তিগত প্রাঙ্গণ',
    view: 'Private Garden & Canopy View',
    viewBn: 'বাগান ও সবুজ শালবন ভিউ',
    amenities: [
      { en: 'Complete Private Grounds', bn: 'সম্পূর্ণ নিজস্ব প্রাঙ্গণ' },
      { en: 'Spacious Shared Living Pavilion', bn: 'প্রশস্ত পারিবারিক লাউঞ্জ' },
      { en: 'Custom Catering Arrangements', bn: 'বিশেষ খাবার পরিবেশনা' },
      { en: 'Full Resort Amenities Access', bn: 'রিসোর্টের সকল সুযোগ-সুবিধা' },
      { en: 'Dedicated Attendant Support', bn: 'বিশেষ সেবা কর্মী' }
    ],
    checkInOut: {
      checkIn: '12:00 PM',
      checkOut: '11:00 AM'
    },
    rateNoteEn: 'Requires advance coordination. Custom dining and stay packages available on enquiry.',
    rateNoteBn: 'অগ্রিম বুকিং আবশ্যক। খাবার ও থাকার সমন্বিত প্যাকেজের জন্য যোগাযোগ করুন।'
  },
  {
    id: 'conference-hall-events',
    category: 'conference-center',
    nameEn: 'Conference Center & Banquet Hall',
    nameBn: 'কনফারেন্স সেন্টার ও ব্যাংকুয়েট হল',
    taglineEn: 'Air-conditioned conference facility with integrated movie theater, library and kids zone',
    taglineBn: 'মুভি থিয়েটার, লাইব্রেরি ও কিডস জোনসহ শীতাতপ নিয়ন্ত্রিত বৃহৎ কনফারেন্স হল',
    descriptionEn: 'Designed by Tauquir Ahmed to serve both business intellect and creative leisure. Features a spacious plenary conference hall, high-definition audio-visual capabilities, dedicated library for quiet reading, private movie screening theater, and an attached kids recreation zone.',
    descriptionBn: 'স্থপতি তৌকীর আহমেদের ভাবনায় নির্মিত আধুনিক কনফারেন্স সেন্টার। এতে রয়েছে কর্পোরেট সেমিনার ও বার্ষিক সাধারণ সভার জন্য বৃহৎ শীতাতপ নিয়ন্ত্রিত হল, একটি সমৃদ্ধ লাইব্রেরি, নিজস্ব সিনেমা প্রদর্শনীর মিনি থিয়েটার এবং শিশুদের জন্য কিডস জোন।',
    image: '/images/resort/facility-conference-ballroom.jpg',
    additionalImages: [
      '/images/resort/facility-kids-zone.jpg',
      '/images/resort/facility-reception-interior.jpg'
    ],
    capacity: 'Corporate Seminars, Banquets & Retreats (50-200 guests)',
    capacityBn: 'কর্পোরেট সেমিনার ও সম্মেলন (৫০-২০০ জন)',
    bedConfig: 'Plenary Hall + Breakout Rooms + Theater',
    bedConfigBn: 'সম্মেলন হল + থিয়েটার + লাইব্রেরি',
    size: 'Large Air-Conditioned Complex',
    sizeBn: 'বৃহৎ শীতাতপ নিয়ন্ত্রিত কমপ্লেক্স',
    view: 'Garden & Central Resort Grounds',
    viewBn: 'রিসোর্টের কেন্দ্রীয় মাঠ ও বাগান',
    amenities: [
      { en: 'Audio-Visual Sound & Projection', bn: 'সাউন্ড সিস্টেম ও প্রজেকশন' },
      { en: 'Mini Movie Screening Theater', bn: 'মিনি সিনেমা থিয়েটার' },
      { en: 'Curated Cultural Library', bn: 'সাহিত্য ও সংস্কৃতির লাইব্রেরি' },
      { en: 'Attached Indoor Kids Zone', bn: 'সংযুক্ত শিশুদের খেলার জায়গা' },
      { en: 'Full Banquet Buffet Catering', bn: 'বুফে ও ব্যাংকুয়েট ক্যাটারিং' }
    ],
    checkInOut: {
      checkIn: 'Shift-based (Morning / Evening)',
      checkOut: 'Custom Corporate Schedules'
    },
    rateNoteEn: 'Historic reference: BDT 30,000 per shift (hall only). Full packages with lunch, tea and snacks tailored on enquiry.',
    rateNoteBn: 'ঐতিহাসিক নির্দেশক রেট: ৩০,০০০ টাকা/শিফট (শুধু হল)। খাবার ও নাস্তাসহ পূর্ণ প্যাকেজের জন্য যোগাযোগ করুন।'
  }
];
