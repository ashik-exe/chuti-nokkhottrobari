export interface GalleryPhoto {
  id: string;
  src: string;
  category: 'cottages' | 'landscape' | 'rooms' | 'dining' | 'recreation' | 'events';
  titleEn: string;
  titleBn: string;
  captionEn: string;
  captionBn: string;
  aspect: 'portrait' | 'landscape' | 'square' | 'panoramic';
  verifiedSource: string;
}

export const galleryCategories = [
  { id: 'all', nameEn: 'Complete Collection', nameBn: 'সকল আলোকচিত্র' },
  { id: 'cottages', nameEn: 'Water Cottages', nameBn: 'জলকুটির' },
  { id: 'landscape', nameEn: 'Nature & Forest', nameBn: 'নিসর্গ ও শালবন' },
  { id: 'rooms', nameEn: 'Hotel Residences', nameBn: 'হোটেল কক্ষ' },
  { id: 'dining', nameEn: 'Lakeside Dining', nameBn: 'ডাইনিং ও আহার' },
  { id: 'recreation', nameEn: 'Pool & Recreation', nameBn: 'পুল ও বিনোদন' },
];

export const galleryData: GalleryPhoto[] = [
  {
    id: 'hero-water-cottages',
    src: '/images/resort/hero-water-cottages-opt.jpg',
    category: 'cottages',
    titleEn: 'Signature Water Bungalows',
    titleBn: 'নক্ষত্রবাড়ির ঐতিহ্যবাহী জলকুটির',
    captionEn: 'Wooden eco-bungalows built on timber piles directly over the lake, surrounded by Gazipur foliage.',
    captionBn: 'লেকের স্নিগ্ধ পানির ওপর কাঠের স্তম্ভে নির্মিত মনোরম জলকুটির, চারিপাশে শালবনের সবুজ বেষ্টনী।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (Cottage.jpg)'
  },
  {
    id: 'lake-walkway-cottages',
    src: '/images/resort/lake-walkway-cottages.jpg',
    category: 'cottages',
    titleEn: 'Timber Boardwalk over Water',
    titleBn: 'জলের ওপর কাঠের পায়ে চলা সেতু',
    captionEn: 'Boardwalk connecting the lakeside cottages, allowing guests to stroll across tranquil lagoon waters.',
    captionBn: 'কটেজগুলোকে সংযুক্ত করা কাঠের নান্দনিক পথ, যার ওপর দিয়ে হেঁটে উপভোগ করা যায় জলের কোমল ছন্দ।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_4237.jpg)'
  },
  {
    id: 'water-reflections-twilight',
    src: '/images/resort/water-reflections-twilight.jpg',
    category: 'landscape',
    titleEn: 'Twilight Water Reflections',
    titleBn: 'গোধূলিবেলায় জলের প্রতিবিম্ব',
    captionEn: 'As the sun dips behind the sal forest, soft amber hues ripple across the calm central lake.',
    captionBn: 'শালবনের আড়ালে সূর্য অস্ত যেতেই সোনালী আলোর প্রতিবিম্ব খেলা করে শান্ত লেকের জলে।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (bane.jpg)'
  },
  {
    id: 'nature-canopy-resort',
    src: '/images/resort/nature-canopy-resort.jpg',
    category: 'landscape',
    titleEn: 'Gazipur Sal Canopy & Forest Path',
    titleBn: 'গাজীপুরের শালবন ও ছায়াসুনিবিড় পথ',
    captionEn: 'Sunlight filtering through the dense green canopy of indigenous trees that protect the resort sanctuary.',
    captionBn: 'ঘন শালবনের ফাঁক গলে নেমে আসা সোনালী রোদ্দুর আর পাখির কলকাকলিতে মুখর পথ।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (band.jpg)'
  },
  {
    id: 'facility-swimming-pool',
    // Source file is a 1900×200 banner strip; an authentic poolside frame stands in.
    src: '/images/resort/event-poolside-party.jpg',
    category: 'recreation',
    titleEn: 'Hayward Swimming Pool & Jacuzzi',
    titleBn: 'আমেরিকান হেওয়ার্ড সুইমিং পুল ও জাকুজি',
    captionEn: 'Ultra-hygienic swimming pool with American Hayward filtration, decorative fountains and jacuzzi jets.',
    captionBn: 'আমেরিকান হেওয়ার্ড ফিল্টারযুক্ত স্ফটিক স্বচ্ছ সুইমিং পুল, কৃত্রিম ফোয়ারা ও জাকুজি।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (pool.jpg)'
  },
  {
    id: 'cottage-deck-panorama',
    src: '/images/resort/cottage-deck-panorama.jpg',
    category: 'cottages',
    titleEn: 'Private Verandah over Water',
    titleBn: 'জলের ওপর ব্যক্তিগত ব্যালকনি',
    captionEn: 'Every water bungalow includes a private wooden verandah cantilevered over the lake.',
    captionBn: 'প্রতিটি জলকুটিরের সাথেই রয়েছে লেকের ওপর বিস্তৃত নিজস্ব বারান্দা, বসে সময় কাটানোর জন্য আদর্শ।',
    aspect: 'panoramic',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (gg.jpg)'
  },
  {
    id: 'room-couple-regular',
    src: '/images/resort/room-couple-regular.jpg',
    category: 'rooms',
    titleEn: 'Couple Regular Room Interior',
    titleBn: 'কাপল রেগুলার কক্ষের অভ্যন্তরভাগ',
    captionEn: 'Warm timber wall paneling, queen bedding and air-conditioned residential comfort inside the hotel.',
    captionBn: 'কাঠের সুষম ফিনিশিং, আরামদায়ক খাট ও এসি সুবিধাযুক্ত মার্জিত যুগল কক্ষ।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (couple-regulr.jpg)'
  },
  {
    id: 'room-hotel-deluxe-couple',
    src: '/images/resort/room-hotel-deluxe-couple.jpg',
    category: 'rooms',
    titleEn: 'Deluxe Couple Residence (80 sqm)',
    titleBn: 'ডিলাক্স কাপল কক্ষ (৮০ বর্গমিটার)',
    captionEn: 'Expansive 80 sqm residence with comfortable lounge seating and serene garden exposure.',
    captionBn: '৮০ বর্গমিটারের খোলামেলা বিলাসবহুল কক্ষ, বসার আরামদায়ক ব্যবস্থা ও সবুজ প্রকৃতির শান্ত রূপ।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_20180210_200345.jpg)'
  },
  {
    id: 'room-hotel-twin-regular',
    src: '/images/resort/room-hotel-twin-regular.jpg',
    category: 'rooms',
    titleEn: 'Twin Regular Room Configuration',
    titleBn: 'টুইন রেগুলার বেড বিন্যাস',
    captionEn: 'Dual single beds tailored for corporate delegates, friends and traveling companions.',
    captionBn: 'কর্পোরেট টিম সদস্য বা বন্ধুদের জন্য দুটি সিঙ্গেল বেডযুক্ত সাজানো কক্ষ।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_20180210_202656.jpg)'
  },
  {
    id: 'wooden-bridge-lake',
    src: '/images/resort/wooden-bridge-lake.jpg',
    category: 'landscape',
    titleEn: 'Arched Wooden Footbridge',
    titleBn: 'লেক পারাপারের বাঁকানো কাঠের সাঁকো',
    captionEn: 'A handcrafted wooden bridge joining the main resort promenade to the secluded water cottages.',
    captionBn: 'মূল পথ থেকে জলকুটিরে যাওয়ার জন্য তৈরি গ্রামীণ ঐতিহ্যের দৃষ্টিনন্দন কাঠের সাঁকো।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (gb.jpg)'
  },
  {
    id: 'facility-restaurant-interior',
    src: '/images/resort/facility-restaurant-interior.jpg',
    category: 'dining',
    titleEn: 'Main Dining Pavilion',
    titleBn: 'রিসোর্টের মূল ডাইনিং প্যাভিলিয়ন',
    captionEn: 'Timber dining tables and expansive floor-to-ceiling windows looking out onto lush gardens.',
    captionBn: 'কাঠের রুচিশীল টেবিল-চেয়ার ও কাঁচের জানালায় মোড়ানো মনোরম রেস্তোরাঁ।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_4157.jpg)'
  },
  {
    id: 'dining-waterside-restaurant',
    src: '/images/resort/dining-waterside-restaurant.jpg',
    category: 'dining',
    titleEn: 'Lakeside Alfresco Dining',
    titleBn: 'জলঘেঁষা মুক্তাঙ্গন ডাইনিং',
    captionEn: 'Enjoy breakfast and fresh Bengali dishes with the cool morning breeze wafting off the water.',
    captionBn: 'লেকের পানির ওপর মৃদুমন্দ বাতাস আর পাখির গানে মুখরিত পরিবেশে তৃপ্তিদায়ক আহার।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_4170.jpg)'
  },
  {
    id: 'facility-conference-ballroom',
    src: '/images/resort/facility-conference-ballroom.jpg',
    category: 'recreation',
    titleEn: 'Plenary Conference & Banquet Hall',
    titleBn: 'বৃহৎ কনফারেন্স ও ব্যাংকুয়েট হল',
    captionEn: 'Fully air-conditioned plenary hall equipped for corporate retreats, seminars and cultural evenings.',
    captionBn: 'কর্পোরেট সেমিনার, এজিএম ও সাংস্কৃতিক সন্ধ্যার জন্য সম্পূর্ণ শীতাতপ নিয়ন্ত্রিত বৃহৎ হল।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (ball_room.jpg)'
  },
  {
    id: 'recreation-billiards',
    src: '/images/resort/recreation-billiards.jpg',
    category: 'recreation',
    titleEn: 'Tournament Billiards Club',
    titleBn: 'পেশাদার বিলিয়ার্ড ও পুল টেবিল',
    captionEn: 'Full-size slate billiard table for friendly evening matches among resort guests.',
    captionBn: 'অতিথিদের সন্ধ্যাবেলার ঘরোয়া প্রতিযোগিতার জন্য সুসজ্জিত আন্তর্জাতিক মাপের বিলিয়ার্ড বোর্ড।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (556766.jpg)'
  },
  {
    id: 'recreation-table-tennis',
    src: '/images/resort/recreation-table-tennis.jpg',
    category: 'recreation',
    titleEn: 'Indoor Table Tennis Arena',
    titleBn: 'ইনডোর টেবিল টেনিস এরিনা',
    captionEn: 'Indoor table tennis court providing active recreation during day-outs and rainy afternoons.',
    captionBn: 'ডে-আউটের ফাঁকে কিংবা বৃষ্টিভেজা অলস দুপুরে প্রাণবন্ত খেলার টেবিল টেনিস কর্নার।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (10494612.jpg)'
  },
  {
    id: 'facility-reception-lounge',
    src: '/images/resort/facility-reception-lounge.jpg',
    category: 'landscape',
    titleEn: 'Heritage Welcome Lounge',
    titleBn: 'ঐতিহ্যবাহী ওয়েলকাম লাউঞ্জ',
    captionEn: 'Reception lounge adorned with cane weaving, handcrafted woodwork, and indigenous Bengali accents.',
    captionBn: 'বেত ও কাঠের কারুকাজে সাজানো রিসোর্টের অভ্যর্থনা লাউঞ্জ যা গ্রামীণ আভিজাত্যের প্রতীক।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_3980.jpg)'
  },
  {
    id: 'facility-kids-zone',
    src: '/images/resort/facility-kids-zone.jpg',
    category: 'recreation',
    titleEn: 'Dedicated Children\'s Play Area',
    titleBn: 'শিশুদের জন্য নিরাপদ খেলার জোন',
    captionEn: 'Indoor play space with toys and activities keeping younger guests joyful in complete safety.',
    captionBn: 'পরিবারের ক্ষুদে সদস্যদের আনন্দময় ও সুরক্ষিত সময় কাটানোর জন্য সুন্দর ইনডোর কিডস জোন।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (IMG_4156.jpg)'
  },
  {
    id: 'cottage-patio-view',
    src: '/images/resort/cottage-patio-view.jpg',
    category: 'cottages',
    titleEn: 'Lakefront Cottage Elevation',
    titleBn: 'লেকের পাড়ে কটেজের মনোরম দৃশ্য',
    captionEn: 'Perched along the water rim, offering unobstructed views of passing rowboats and water flora.',
    captionBn: 'লেকের কিনার ঘেঁষে দাঁড়িয়ে থাকা কটেজ যেখান থেকে ভেসে যাওয়া নৌকা ও শাপলার রূপ দেখা যায়।',
    aspect: 'landscape',
    verifiedSource: 'Chuti Nokkhottobari Live Official Archive (gf.jpg)'
  }
];
