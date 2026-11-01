export interface ExperienceItem {
  id: string;
  category: 'day-out' | 'night-stay' | 'recreation' | 'conference-events' | 'heritage';
  titleEn: string;
  titleBn: string;
  subtitleEn: string;
  subtitleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  image: string;
  highlights: { en: string; bn: string }[];
  details?: {
    labelEn: string;
    labelBn: string;
    valueEn: string;
    valueBn: string;
  }[];
  menuTiers?: {
    nameEn: string;
    nameBn: string;
    priceEn: string;
    priceBn: string;
    itemsEn: string[];
    itemsBn: string[];
  }[];
  policyNoteEn?: string;
  policyNoteBn?: string;
}

export const experiencesData: ExperienceItem[] = [
  {
    id: 'day-out-packages',
    category: 'day-out',
    titleEn: 'Day Outing in Natural Serenity',
    titleBn: 'প্রকৃতির নিবিড় সান্নিধ্যে ডে-আউট',
    subtitleEn: 'Full-day retreat for family gatherings, corporate teams, and reunions (Min 10 guests)',
    subtitleBn: 'পারিবারিক আড্ডা, কর্পোরেট টিম ও পুনর্মিলনীর জন্য সারাদিনের প্রশান্ত ভ্রমণ (নূন্যতম ১০ জন)',
    descriptionEn: 'Designed for guests wishing to experience the lush greenery, swimming pool, and lake of Nokkhottrobari in a single rejuvenating day without an overnight stay. Groups of 10 or more adults receive dedicated refreshment accommodation, multi-course dining, and full recreational access.',
    descriptionBn: 'শহরের ক্লান্তি মুছে ফেলে এক দিনেই নক্ষত্রবাড়ির সবুজে ঘেরা শালবন, লেকে নৌকা ভ্রমণ ও সুইমিং পুলের নির্মল আনন্দ উপভোগের সেরা সুযোগ। ১০ বা ততোধিক জনের গ্রুপের জন্য রয়েছে বিশ্রাম কক্ষ, তিন বেলার খাবার ও সকল উন্মুক্ত বিনোদন।',
    image: '/images/resort/dining-waterside-restaurant.jpg',
    highlights: [
      { en: 'Complimentary Refreshment Room (1 room per 10 adults from 12:00 PM)', bn: 'বিশ্রাম কক্ষ (প্রতি ১০ জনের জন্য ১টি রুম, দুপুর ১২টা থেকে)' },
      { en: 'Swimming Pool & Jacuzzi Access with American Hayward System', bn: 'আমেরিকান হেওয়ার্ড প্রযুক্তির সুইমিং পুল ও জাকুজি ব্যবহার' },
      { en: 'Row Boating on the Resort Lake (5 boats available)', bn: 'রিসোর্ট লেকে বৈঠা চালিত নৌকায় ভ্রমণ' },
      { en: 'Open Grass Field for Daytime Sports & Games', bn: 'খেলাধুলার জন্য বিশাল সবুজ উন্মুক্ত মাঠ' },
      { en: 'Three-Course Meal Service (Morning, Full Lunch & Evening)', bn: 'সকালের নাস্তা, তিন পদের স্পেশাল লাঞ্চ ও বিকেলের নাস্তা' }
    ],
    menuTiers: [
      {
        nameEn: 'Bengali Feast Package',
        nameBn: 'ঐতিহ্যবাহী বাংলা ভোজ',
        priceEn: 'Historic: BDT 2,200 / person',
        priceBn: 'ঐতিহাসিক: ২,২০০ টাকা / জন',
        itemsEn: [
          'Breakfast: 2 Parathas, Egg, Fresh Vegetables, Dal, Halua / Alur Dum, Tea, Mineral Water',
          'Lunch: Steamed Rice, Seasonal Vegetables, Dal, Traditional Vorta, Fresh Fish Curry, Chicken Bhuna, Mixed Salad, Dessert, Mineral Water',
          'Evening: Fresh Sponge Cake, Crispy French Fries, Hot Milk Tea, Mineral Water'
        ],
        itemsBn: [
          'সকালের নাস্তা: পরোটা (২টি), ডিম, সবজি ভাজি, ডাল, হালুয়া / আলুর দম, চা, মিনারেল ওয়াটার',
          'দুপুরের খাবার: সাদা ভাত, মৌসুমি সবজি, ডাল, স্পেশাল ভর্তা, দেশি মাছের তরকারি, মুরগির মাংস ভুনা, সালাদ, মিষ্টি/ডেজার্ট, মিনারেল ওয়াটার',
          'বিকেলের নাস্তা: ফ্রেশ স্পঞ্জ কেক (২ পিস), গরম ফ্র্রেঞ্চ ফ্রাই, গরম চা, মিনারেল ওয়াটার'
        ]
      },
      {
        nameEn: 'Indian Specialty Package',
        nameBn: 'ইন্ডিয়ান স্পেশাল প্যাকেজ',
        priceEn: 'Historic: BDT 2,500 / person',
        priceBn: 'ঐতিহাসিক: ২,৫০০ টাকা / জন',
        itemsEn: [
          'Breakfast: Morning Snacks or Set Paratha Breakfast with Tea',
          'Lunch: Fragrant Polao, Chicken Roast, Rich Beef or Mutton Rezala, Special Fish Preparation, Chinese Mixed Vegetables, Fresh Salad, Dessert, Soft Drink & Mineral Water',
          'Evening: Plain Cake, French Fries, Fresh Tea, Mineral Water'
        ],
        itemsBn: [
          'সকালের নাস্তা: সকালের হালকা নাস্তা অথবা স্পেশাল পরোটা ও ডিম সহযোগে চা',
          'দুপুরের খাবার: সুগন্ধি পোলাও, স্পেশাল চিকেন রোস্ট, খাসি বা গরুর রেজাল্লা, স্পেশাল ফিশ, চাইনিজ ভেজিটেবল, সালাদ, ডেজার্ট, কোমল পানীয় ও পানি',
          'বিকেলের নাস্তা: প্লেন কেক, ফ্রেঞ্চ ফ্রাই, গরম চা, মিনারেল ওয়াটার'
        ]
      },
      {
        nameEn: 'Chinese Culinary Package',
        nameBn: 'চাইনিজ কিউরেটেড প্যাকেজ',
        priceEn: 'Historic: BDT 2,700 / person',
        priceBn: 'ঐতিহাসিক: ২,৭০০ টাকা / জন',
        itemsEn: [
          'Breakfast: Morning Club Sandwich, Seasonal Fresh Fruits (Apple, Banana), Hot Tea, Mineral Water',
          'Lunch: Authentic Thai Clear Soup, Mixed Egg & Chicken Fried Rice, Crispy Chicken Fry, Chicken Chili Onion Gravy, Chinese Mixed Vegetables, Gourmet Dessert, Mineral Water',
          'Evening: Cake, French Fries, Evening Tea, Mineral Water'
        ],
        itemsBn: [
          'সকালের নাস্তা: স্পেশাল স্যান্ডউইচ, মৌসুমি তাজা ফল (আপেল, কলা), গরম চা, মিনারেল ওয়াটার',
          'দুপুরের খাবার: খাঁটি থাই স্যুপ, মিক্সড ফ্রাইড রাইস, ক্রিস্পি চিকেন ফ্রাই, চিকেন চিলি অনিয়ন, চাইনিজ ভেজিটেবল, ডেজার্ট, পানি',
          'বিকেলের নাস্তা: কেক, ফ্রেঞ্চ ফ্রাই, দুধ চা, মিনারেল ওয়াটার'
        ]
      }
    ],
    policyNoteEn: 'Child Policy: 50% discount for children aged 3 to 8 years; above 8 years considered adult. Minimum booking requirement: 10 adults. Date rescheduling permitted upon prior coordination.',
    policyNoteBn: 'শিশু নীতিমালা: ৩ থেকে ৮ বছর বয়সী শিশুদের জন্য প্যাকেজ মূল্যে ৫০% ছাড়; ৮ বছরের ঊর্ধ্বদের পূর্ণ গণ্য করা হবে। নূন্যতম ১০ জন প্রাপ্তবয়স্কের বুকিং প্রযোজ্য। তারিখ পরিবর্তন পূর্ব সমন্বয় সাপেক্ষে।'
  },
  {
    id: 'night-stay-escapes',
    category: 'night-stay',
    titleEn: 'Night Stay & Weekend Escapes',
    titleBn: 'রাত্রিকালীন অবকাশ ও নিভৃত যাপন',
    subtitleEn: 'Immersive full-board night stay packages with all meals and resort activities included',
    subtitleBn: 'তিন বেলার আহার ও সকল বিনোদন সুবিধাসহ স্বস্তিদায়ক অবকাশ যাপন',
    descriptionEn: 'When dusk settles over the Gazipur sal forest, Nokkhottrobari transforms into a magical realm of quiet water reflections, cricket songs, and gentle night breezes. Our couple and family night stay packages include full dining (breakfast, lunch, and dinner) alongside complimentary pool and boating access.',
    descriptionBn: 'সন্ধ্যা নামতেই গাজীপুরের শালবনে শুরু হয় অন্যরকম নিস্তব্ধতা। লেকের পানিতে চাঁদের আলো, বাতাসে পাতাদের ঝিরিঝিরি শব্দ আর আরামদায়ক কটেজের উষ্ণতা। প্রতিটি কাপল প্যাকেজে অন্তর্ভুক্ত রয়েছে তিন বেলার পরিপূর্ণ খাবার এবং সুইমিং পুল ও নৌকায় ঘুরে বেড়ানোর অবাধ স্বাধীনতা।',
    image: '/images/resort/water-reflections-twilight.jpg',
    highlights: [
      { en: 'Complimentary Set Breakfast, Lunch & Dinner for 2 Adults', bn: '২ জন প্রাপ্তবয়স্কের জন্য সকালের নাস্তা, দুপুরের খাবার ও নৈশভোজ' },
      { en: 'Unlimited Hayward Swimming Pool & Jacuzzi Access', bn: 'হেওয়ার্ড সুইমিং পুল ও জাকুজির অফুরন্ত আনন্দ' },
      { en: 'Lake Boating Experience across the Quiet Lagoon', bn: 'লেক জুড়ে নিভৃত নৌকা ভ্রমণ' },
      { en: 'Check-in: 02:00 PM | Check-out: 12:00 PM', bn: 'চেক-ইন: দুপুর ০২:০০ | চেক-আউট: দুপুর ১২:০০' },
      { en: 'Government Mushok 6.3 VAT Documentation Provided', bn: 'সরকারি মূসক ৬.৩ ভ্যাট চালান নিশ্চিতকৃত' }
    ],
    details: [
      {
        labelEn: 'Hotel Building Couple Package',
        labelBn: 'হোটেল বিল্ডিং কাপল প্যাকেজ',
        valueEn: 'Historic: BDT 6,999 (Inclusive of 10% Service Charge & 15% VAT)',
        valueBn: 'ঐতিহাসিক: ৬,৯৯৯ টাকা (১০% সার্ভিস চার্জ ও ১৫% ভ্যাট অন্তর্ভুক্ত)'
      },
      {
        labelEn: 'Water Bungalow Cottage Couple Package',
        labelBn: 'জলকুটির কটেজ কাপল প্যাকেজ',
        valueEn: 'Historic: BDT 8,999 (Inclusive of 10% Service Charge & 15% VAT)',
        valueBn: 'ঐতিহাসিক: ৮,৯৯৯ টাকা (১০% সার্ভিস চার্জ ও ১৫% ভ্যাট অন্তর্ভুক্ত)'
      }
    ],
    policyNoteEn: 'Terms: 50% advance deposit required to confirm reservations. Outside food and beverages are strictly not permitted within the resort. Cancellation or date adjustments require 7 days advance notice.',
    policyNoteBn: 'শর্তাবলী: বুকিং নিশ্চিত করতে ৫০% অগ্রিম প্রদান আবশ্যক। বাইরের খাবার ও পানীয় রিসোর্টে সম্পূর্ণ নিষিদ্ধ। বুকিং বাতিল বা কমাতে হলে অন্তত ৭ দিন পূর্বে জানাতে হবে।'
  },
  {
    id: 'swimming-wellness',
    category: 'recreation',
    titleEn: 'Hayward American Swimming Pool & Jacuzzi',
    titleBn: 'আমেরিকান হেওয়ার্ড সুইমিং পুল ও জাকুজি',
    subtitleEn: 'Ultra-hygienic swimming experience fitted with premier Hayward filtration and ornamental fountains',
    subtitleBn: 'বিশ্বমানের আমেরিকান ফিল্টার প্রযুক্তি, সাজানো ফোয়ারা ও শরীর জুড়ানো জাকুজি',
    descriptionEn: 'The centerpiece of leisure at Nokkhottrobari is our pristine, deep-filtered swimming pool. Powered by Hayward (USA) pumps and filtration systems, the pool guarantees clean, crystal-clear water with integrated water spouts, ornamental fountains, and an invigorating warm Jacuzzi corner. Perfect for morning laps, lazy afternoons, or twilight poolside barbecues.',
    descriptionBn: 'রিসোর্টের সবচেয়ে আকর্ষণীয় বিনোদন মাধ্যম আমাদের নান্দনিক সুইমিং পুল। সম্পূর্ণ আমেরিকান হেওয়ার্ড পাম্প ও ফিল্টার প্রযুক্তিতে সুরক্ষিত এই পুলে রয়েছে পরিচ্ছন্ন ও নিরাপদ পানির নিশ্চয়তা। সাথে রয়েছে কৃত্রিম ফোয়ারা ও রিল্যাক্সিং জাকুজি। পুলের পাড়ে সঙ্গীতানুষ্ঠান কিংবা বারবিকিউ আয়োজনেরও রয়েছে চমৎকার ব্যবস্থা।',
    image: '/images/resort/facility-swimming-pool.jpg',
    highlights: [
      { en: 'Authentic Hayward (USA) Filtration & Pumps', bn: 'আসল আমেরিকান হেওয়ার্ড ফিল্টার ও পাম্পিং সিস্টেম' },
      { en: 'Built-in Jacuzzi Jets for Hydrotherapy Relaxation', bn: 'হাইড্রোথেরাপির আরামদায়ক জাকুজি জেটস' },
      { en: 'Decorative Water Fountains and Spouts', bn: 'নান্দনিক ওয়াটার ফাউন্টেন ও ফোয়ারা' },
      { en: 'Poolside Lawn for Evening Barbecues & DJ Musical Events', bn: 'সন্ধ্যায় বারবিকিউ ও মিউজিক্যাল অনুষ্ঠানের উপযোগী খোলা লন' }
    ]
  },
  {
    id: 'lake-boating-angling',
    category: 'recreation',
    titleEn: 'Lakeside Boating & Tranquil Angling',
    titleBn: 'লেকে নৌকা ভ্রমণ ও ছিপ ফেলে মাছ ধরা',
    subtitleEn: 'Glide across the calm green water body with five dedicated row boats',
    subtitleBn: 'পাঁচটি কাঠের নৌকায় লেকের শান্ত জলে ভেসে বেড়ানোর রোমাঞ্চ',
    descriptionEn: 'A winding natural water body meanders through the heart of Nokkhottrobari, reflecting tall tropical trees and overhanging water bungalows. Guests can row across the tranquil water in one of 5 resort boats or sit by the shaded wooden decks for relaxed angling and fishing.',
    descriptionBn: 'শালবনের বুক চিরে বয়ে চলা শান্ত লেক নক্ষত্রবাড়ির প্রাণ। পাঁচটি ঐতিহ্যবাহী কাঠের নৌকায় বৈঠা বেয়ে ভেসে বেড়ানো যায় লেকের এপার-ওপার। আর যারা ভালোবাসেন নিরিবিলিতে সময় কাটাতে, তাদের জন্য রয়েছে ছিপ ফেলে শান্ত পরিবেশে মাছ ধরার রোমাঞ্চ।',
    image: '/images/resort/wooden-bridge-lake.jpg',
    highlights: [
      { en: '5 Sturdy Wooden Row Boats Available for Guests', bn: 'অতিথিদের জন্য ৫টি মজবুত কাঠের নৌকা' },
      { en: 'Scenic Overwater Boardwalks & Wooden Bridges', bn: 'লেকের ওপর দৃষ্টিনন্দন কাঠের সেতু ও হাঁটার পথ' },
      { en: 'Peaceful Angling Points along the Shoreline', bn: 'লেকের পাড়ে ছিপ ফেলে মাছ ধরার শান্ত পরিবেশ' },
      { en: 'Water Lily Lagoons & Birdwatching Opportunities', bn: 'শাপলা লেক ও দেশীয় পাখির বিচরণ পর্যবেক্ষণ' }
    ]
  },
  {
    id: 'heritage-film-sets',
    category: 'heritage',
    titleEn: 'Film Heritage & Architecture by Tauquir Ahmed',
    titleBn: 'চলচ্চিত্রের স্মৃতিবিজড়িত শুটিংস্পট ও স্থাপত্যিক ভাবনা',
    subtitleEn: 'Conceived by filmmaker Tauquir Ahmed and artist Bipasha Hayat',
    subtitleBn: 'চলচ্চিত্র নির্মাতা তৌকীর আহমেদ ও শিল্পী বিপাশা হায়াতের স্বপ্নপ্রকল্প',
    descriptionEn: 'Nokkhottrobari holds a distinguished place in Bangladesh\'s cultural history. As a dream creation of acclaimed architect and filmmaker Tauquir Ahmed and artist Bipasha Hayat, the property served as an active film and television shooting location. Guests can still explore historic sets styled as traditional homesteads from different eras, evoking the artistic heritage of Bengali cinema.',
    descriptionBn: 'নক্ষত্রবাড়ি কেবল একটি অবকাশ কেন্দ্র নয়, এটি বাংলাদেশের শিল্প-সংস্কৃতির এক জীবন্ত দলিল। আন্তর্জাতিক খ্যাতিসম্পন্ন নির্মাতা তৌকীর আহমেদ ও নাট্যজন বিপাশা হায়াতের হাতে গড়া এই রিসোর্টে নির্মিত হয়েছে বহু নন্দিত চলচ্চিত্র ও নাটক। এখানে এখনও সংরক্ষিত রয়েছে বিভিন্ন ঐতিহাসিক যুগের আদলে গড়া ঐতিহ্যবাহী ঘরের সেট।',
    image: '/images/resort/founders-family-portrait.png',
    highlights: [
      { en: 'Architectural Design Conceived as an Introvert Nature Sanctuary', bn: 'আত্মমগ্ন নিসর্গ নিবাসের স্থাপত্যিক পরিকল্পনা' },
      { en: 'Preserved Period Film Sets Styled from Diverse Historical Eras', bn: 'ঐতিহাসিক বিভিন্ন যুগের আদলে নির্মিত সংরক্ষিত শুটিং সেট' },
      { en: 'Cultural Library with Literary Works & Quiet Reading Nooks', bn: 'সাহিত্যকর্ম ও শান্ত পাঠের জন্য সমৃদ্ধ লাইব্রেরি' },
      { en: 'Mini Screening Theater for Curated Films and Presentations', bn: 'সিনেমা প্রদর্শনী ও প্রেজেন্টেশনের জন্য মিনি থিয়েটার' }
    ]
  },
  {
    id: 'indoor-games-leisure',
    category: 'recreation',
    titleEn: 'Club Games: Billiards, Table Tennis & Foosball',
    titleBn: 'ক্লাব ও ইনডোর স্পোর্টস: বিলিয়ার্ড, টিটি ও টেবিল ফুটবল',
    subtitleEn: 'Dedicated recreation lounge for friendly tournaments and leisure',
    subtitleBn: 'ইনডোর বিনোদনের জন্য সুসজ্জিত রিক্রিয়েশন লাউঞ্জ',
    descriptionEn: 'For rainy afternoons or post-dinner entertainment, Nokkhottrobari provides indoor sports facilities including a tournament-grade Billiards table, Table Tennis room, Foosball, carrom, and board games, complemented by a dedicated indoor Kids Zone for our youngest visitors.',
    descriptionBn: 'বৃষ্টিভেজা দুপুর কিংবা সন্ধ্যার পর আড্ডার জন্য রয়েছে ইনডোর স্পোর্টসের বিশেষ আয়োজন। আন্তর্জাতিক মানের বিলিয়ার্ড টেবিল, টেবিল টেনিস, ফুসবল এবং পরিবারের ছোটদের জন্য রঙ-বেরঙের খেলনাযুক্ত নিরাপদ কিডস জোন।',
    image: '/images/resort/recreation-billiards.jpg',
    highlights: [
      { en: 'Full-size Tournament Billiards / Pool Table', bn: 'পূর্ণাঙ্গ সাইজের পেশাদার বিলিয়ার্ড ও পুল টেবিল' },
      { en: 'Indoor Table Tennis Room', bn: 'ইনডোর টেবিল টেনিস খেলার সুব্যবস্থা' },
      { en: 'Multi-player Foosball & Traditional Carrom', bn: 'মাল্টিপ্লেয়ার ফুসবল ও ঐতিহ্যবাহী ক্যারাম' },
      { en: 'Safe Indoor Children\'s Play Zone with Soft Play Equipment', bn: 'শিশুদের জন্য নিরাপদ ইনডোর কিডস জোন' }
    ]
  }
];
