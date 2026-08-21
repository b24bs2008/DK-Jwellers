import { Language } from '../types';

export interface Translations {
  nav: {
    livePrice: string;
    consultant: string;
    calculator: string;
    collections: string;
    newArrivals: string;
    rajkotStory: string;
    gallery: string;
    reviews: string;
    contact: string;
    ownerPortal: string;
    callNow: string;
    whatsappUs: string;
  };
  livePriceSection: {
    badge: string;
    title: string;
    subtitle: string;
    fetching: string;
    refresh: string;
    updating: string;
    lastUpdated: string;
    sourcePrefix: string;
    verifiedSources: string;
    viewSource: string;
    disclaimerTitle: string;
    disclaimerText: string;
    units: {
      per1g: string;
      per10g: string;
      per100g: string;
      perKg: string;
    };
    unitToggle: string;
    marketComparison: string;
    highPurity: string;
    hallmarkNote: string;
    diamondPurity: string;
    shareRates: string;
    copiedToast: string;
    shareSummaryTitle: string;
    shareWhatsapp: string;
  };
  consultantSection: {
    badge: string;
    title: string;
    subtitle: string;
    inputPlaceholder: string;
    send: string;
    quickQuestionsLabel: string;
    quickQuestions: {
      goldPrice: string;
      silverPrice: string;
      gold22kPrice: string;
      rajkotPrice: string;
      calc10g: string;
      goldVsSilver: string;
      makingCharges: string;
      customDesign: string;
    };
    initialGreeting: string;
    groundedNote: string;
    askConsultantCta: string;
  };
  calculatorSection: {
    badge: string;
    title: string;
    subtitle: string;
    selectMetal: string;
    gold: string;
    silver: string;
    selectPurity: string;
    enterWeight: string;
    grams: string;
    estimatedBaseValue: string;
    includeMakingCharges: string;
    makingChargesRate: string;
    estimatedTotal: string;
    disclaimer: string;
    askConsultant: string;
    enquireWhatsapp: string;
  };
  heroSection: {
    tagline: string;
    title: string;
    subtitle: string;
    exploreCta: string;
    contactCta: string;
    whatsappCta: string;
    stats: {
      yearsLegacy: string;
      hallmarkedPurity: string;
      happyFamilies: string;
      rajkotCraft: string;
    };
  };
  collectionsSection: {
    badge: string;
    title: string;
    subtitle: string;
    categories: {
      all: string;
      gold: string;
      silver: string;
      diamond: string;
      bridal: string;
      wedding: string;
      dailyWear: string;
      mens: string;
      kids: string;
      temple: string;
      custom: string;
      newArrivals: string;
    };
    priceOnRequest: string;
    enquireNow: string;
    whatsappEnquiry: string;
    share: string;
    viewDetails: string;
    gramsPurity: string;
  };
  newArrivalsSection: {
    badge: string;
    title: string;
    subtitle: string;
    viewCollection: string;
  };
  ownerSection: {
    badge: string;
    title: string;
    subtitle: string;
    liveShowroom: string;
    viewAllShowroom: string;
  };
  rajkotStorySection: {
    badge: string;
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    p3: string;
    pillars: {
      trust: { title: string; desc: string };
      purity: { title: string; desc: string };
      craftsmanship: { title: string; desc: string };
      family: { title: string; desc: string };
    };
  };
  gallerySection: {
    badge: string;
    title: string;
    subtitle: string;
    filterAll: string;
    filterBridal: string;
    filterGold: string;
    filterDiamond: string;
    filterShowroom: string;
  };
  reviewsSection: {
    badge: string;
    title: string;
    subtitle: string;
    verifiedPurchase: string;
  };
  contactSection: {
    badge: string;
    title: string;
    subtitle: string;
    addressTitle: string;
    addressLine1: string;
    addressLine2: string;
    phoneTitle: string;
    hoursTitle: string;
    hoursWeekdays: string;
    hoursSundays: string;
    callNow: string;
    whatsapp: string;
    formTitle: string;
    formName: string;
    formPhone: string;
    formInterest: string;
    formMessage: string;
    formSubmit: string;
    formSuccess: string;
  };
  footer: {
    tagline: string;
    aboutText: string;
    quickLinks: string;
    categories: string;
    contactInfo: string;
    hallmarkBadge: string;
    copyright: string;
    seoDisclaimer: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      livePrice: "Live Gold Rate",
      consultant: "AI Consultant",
      calculator: "Calculator",
      collections: "Collections",
      newArrivals: "New Arrivals",
      rajkotStory: "Our Heritage",
      gallery: "Gallery",
      reviews: "Testimonials",
      contact: "Contact Us",
      ownerPortal: "Owner Portal",
      callNow: "Call Showroom",
      whatsappUs: "WhatsApp",
    },
    livePriceSection: {
      badge: "LIVE MARKET BENCHMARK",
      title: "Today's Gold & Silver Market Price",
      subtitle: "Live rates grounded in verified Indian bullion market data and Rajkot Soni Bazaar benchmarks.",
      fetching: "Fetching latest market rates via Google Search Grounding...",
      refresh: "Refresh Price",
      updating: "Updating...",
      lastUpdated: "Last Updated",
      sourcePrefix: "Source",
      verifiedSources: "Google Search Verified Sources",
      viewSource: "View Citation",
      disclaimerTitle: "Important Showroom Note",
      disclaimerText: "Market rates are indicative. Final jewellery prices may vary based on purity, making charges, wastage, GST (3%) and other applicable showroom charges. Please contact DK Jewellers directly for today's confirmed billing rate.",
      units: {
        per1g: "Per 1 Gram",
        per10g: "Per 10 Grams",
        per100g: "Per 100 Grams",
        perKg: "Per 1 Kilogram",
      },
      unitToggle: "Display Unit",
      marketComparison: "Daily Trend",
      highPurity: "99.9% Pure Investment Gold",
      hallmarkNote: "91.6% BIS Hallmarked Jewellery Standard",
      diamondPurity: "75.0% Diamond Studded Standard",
      shareRates: "Share Market Rates",
      copiedToast: "Today's Live Rates Copied to Clipboard!",
      shareSummaryTitle: "Share Today's Gold & Silver Rates",
      shareWhatsapp: "Share on WhatsApp",
    },
    consultantSection: {
      badge: "DK JEWELLERS CONSULTANT",
      title: "Your AI Jewellery & Gold-Silver Price Consultant",
      subtitle: "Ask any question about live rates, purity distinctions, custom jewellery design estimation, or Rajkot craftsmanship.",
      inputPlaceholder: "Ask today's live price, 22K vs 24K, custom bridal sets...",
      send: "Ask Consultant",
      quickQuestionsLabel: "Suggested Inquiries",
      quickQuestions: {
        goldPrice: "What's today's gold price?",
        silverPrice: "What is today's silver price?",
        gold22kPrice: "What is today's 22K gold rate?",
        rajkotPrice: "What is gold price in Rajkot?",
        calc10g: "Calculate price for 10g 22K gold",
        goldVsSilver: "What is the difference between 22K and 24K?",
        makingCharges: "How are jewellery prices calculated?",
        customDesign: "Do you make custom bridal jewellery?",
      },
      initialGreeting: "Namaste! I am the DK Jewellers Consultant. Ask me anything about today's live gold & silver market rates, hallmarked purities, value calculations, or our handcrafted Rajkot collections.",
      groundedNote: "Powered by Gemini with Google Search Grounding & DK Jewellers Heritage Knowledge",
      askConsultantCta: "Ask DK Jewellers Consultant",
    },
    calculatorSection: {
      badge: "VALUE ESTIMATOR",
      title: "Jewellery Value Calculator",
      subtitle: "Estimate real-time precious metal values based on verified market rates.",
      selectMetal: "Select Precious Metal",
      gold: "Gold",
      silver: "Silver",
      selectPurity: "Select Purity",
      enterWeight: "Enter Weight",
      grams: "Grams (g)",
      estimatedBaseValue: "Estimated Base Metal Value",
      includeMakingCharges: "Include Estimated Making Charges (Vajatar)",
      makingChargesRate: "Making Charges (%)",
      estimatedTotal: "Estimated Total (Excl. 3% GST)",
      disclaimer: "Excluding making charges, wastage, GST and other applicable jewellery charges.",
      askConsultant: "Ask DK Jewellers Consultant",
      enquireWhatsapp: "Get Showroom Quote on WhatsApp",
    },
    heroSection: {
      tagline: "RAJKOT'S PREMIER LUXURY JEWELLERY HOUSE",
      title: "Timeless Jewellery, Crafted with Elegance",
      subtitle: "Gold • Silver • Diamond • Bridal Jewellery",
      exploreCta: "Explore Collections",
      contactCta: "Contact DK Jewellers",
      whatsappCta: "WhatsApp Us",
      stats: {
        yearsLegacy: "Decades of Trust",
        hallmarkedPurity: "100% BIS Hallmarked",
        happyFamilies: "50,000+ Happy Families",
        rajkotCraft: "Master Kathiawadi Artisans",
      },
    },
    collectionsSection: {
      badge: "CURATED MASTERPIECES",
      title: "Signature Jewellery Collections",
      subtitle: "Explore our royal repertoire of gold, diamond, silver, and bridal ornaments.",
      categories: {
        all: "All Collections",
        gold: "Gold Jewellery",
        silver: "Silver Jewellery",
        diamond: "Diamond Jewellery",
        bridal: "Bridal Collection",
        wedding: "Wedding Collection",
        dailyWear: "Daily Wear",
        mens: "Men's Jewellery",
        kids: "Kids Jewellery",
        temple: "Temple Jewellery",
        custom: "Custom Jewellery",
        newArrivals: "New Arrivals",
      },
      priceOnRequest: "Price on Request",
      enquireNow: "Enquire Now",
      whatsappEnquiry: "WhatsApp",
      share: "Share",
      viewDetails: "View Details",
      gramsPurity: "Weight & Purity",
    },
    newArrivalsSection: {
      badge: "FRESH FROM THE WORKSHOP",
      title: "Exclusive New Arrivals",
      subtitle: "Handpicked latest designs combining traditional Kathiawadi heritage with modern flair.",
      viewCollection: "View Full Catalogue",
    },
    ownerSection: {
      badge: "LIVE SHOWROOM VAULT",
      title: "Showroom Showcase",
      subtitle: "Real-time updates directly from our Rajkot showroom floor.",
      liveShowroom: "Fresh In-Store Piece",
      viewAllShowroom: "Explore Showroom Inventory",
    },
    rajkotStorySection: {
      badge: "OUR RAJKOT HERITAGE",
      title: "Crafting Trust & Beauty in Rajkot, Gujarat",
      subtitle: "Rooted in the golden traditions of Gujarat, DK Jewellers brings you unmatched purity and generational trust.",
      p1: "DK Jewellers proudly serves generations of patrons from Rajkot and across Gujarat. Situated in the heart of Rajkot's historic jewellery tradition, our showroom is celebrated for exquisite Kathiawadi filigree, royal antique bridal sets, and contemporary lightweight daily wear.",
      p2: "Every single piece of gold jewellery at DK Jewellers carries the BIS 916 Hallmark guarantee, ensuring strict compliance with national purity standards. Our master craftsmen blend ancestral filigree techniques with precision modern casting.",
      p3: "Whether celebrating an auspicious wedding, celebrating Dhanteras & Diwali, or acquiring certified diamonds, our family treats your family with uncompromising warmth, transparency, and integrity.",
      pillars: {
        trust: { title: "Unshakable Trust", desc: "Transparent weighing, clear billing breakdown, and zero hidden deductions." },
        purity: { title: "Guaranteed Purity", desc: "100% BIS Hallmarked Gold and 925 Sterling Silver certification." },
        craftsmanship: { title: "Heritage Artistry", desc: "Master Kathiawadi and Gujarati gold filigree honed over generations." },
        family: { title: "Family Values", desc: "Personalized hospitality and lifelong relationships with every patron." },
      },
    },
    gallerySection: {
      badge: "VISUAL SHOWCASE",
      title: "Jewellery Gallery",
      subtitle: "Immerse in the brilliant radiance of handcrafted gold, diamonds, and precious gems.",
      filterAll: "All Pieces",
      filterBridal: "Bridal Repertoire",
      filterGold: "Gold Ornaments",
      filterDiamond: "Certified Diamonds",
      filterShowroom: "Showroom Ambiance",
    },
    reviewsSection: {
      badge: "PATRON EXPERIENCES",
      title: "Loved by Families Across Gujarat",
      subtitle: "Read authentic testimonials from our valued clients in Rajkot, Ahmedabad, Surat, and abroad.",
      verifiedPurchase: "Verified Buyer",
    },
    contactSection: {
      badge: "CONNECT WITH US",
      title: "Visit Our Rajkot Showroom",
      subtitle: "We look forward to welcoming you for an unforgettable luxury jewellery experience.",
      addressTitle: "Showroom Location",
      addressLine1: "DK Jewellers, Palace Road, Soni Bazar",
      addressLine2: "Rajkot, Gujarat 360001, India",
      phoneTitle: "Direct Contact Numbers",
      hoursTitle: "Business Hours",
      hoursWeekdays: "Monday – Saturday: 10:00 AM – 8:30 PM",
      hoursSundays: "Sunday: 10:30 AM – 7:00 PM",
      callNow: "Call Now",
      whatsapp: "WhatsApp Us",
      formTitle: "Book a Personal Appointment / Enquiry",
      formName: "Your Full Name",
      formPhone: "Mobile Number",
      formInterest: "Interested In (Bridal, Gold, Silver, Diamond)",
      formMessage: "Tell us about your requirements...",
      formSubmit: "Send Showroom Enquiry",
      formSuccess: "Thank you! Our master consultant will call you shortly.",
    },
    footer: {
      tagline: "Timeless Jewellery, Crafted with Elegance",
      aboutText: "DK Jewellers is Rajkot's distinguished destination for BIS Hallmarked Gold, Certified Natural Diamonds, 925 Sterling Silver, and bespoke royal bridal creations.",
      quickLinks: "Quick Navigation",
      categories: "Categories",
      contactInfo: "Showroom Contact",
      hallmarkBadge: "100% BIS Hallmarked • Certified Authenticity",
      copyright: "© 2026 DK Jewellers, Rajkot. All rights reserved.",
      seoDisclaimer: "DK Jewellers Rajkot | Gold Jewellery Rajkot | Live Gold Rate Rajkot | Silver Rate Rajkot",
    },
  },
  hi: {
    nav: {
      livePrice: "लाइव गोल्ड भाव",
      consultant: "AI सलाहकार",
      calculator: "कैलकुलेटर",
      collections: "कलेक्शन",
      newArrivals: "नए आभूषण",
      rajkotStory: "हमारी विरासत",
      gallery: "गैलरी",
      reviews: "समीक्षाएं",
      contact: "संपर्क करें",
      ownerPortal: "मालिक पोर्टल",
      callNow: "कॉल करें",
      whatsappUs: "व्हाट्सएप",
    },
    livePriceSection: {
      badge: "लाइव मार्केट रेट",
      title: "आज का सोना और चांदी का बाजार भाव",
      subtitle: "गूगल सर्च ग्राउंडिंग और राजकोट सोनी बाजार के सत्यापित आंकड़ों पर आधारित लाइव दरें।",
      fetching: "नवीनतम बाजार भाव प्राप्त हो रहे हैं...",
      refresh: "भाव रीफ्रेश करें",
      updating: "अपडेट हो रहा है...",
      lastUpdated: "अंतिम अपडेट",
      sourcePrefix: "स्रोत",
      verifiedSources: "गूगल सर्च सत्यापित स्रोत",
      viewSource: "स्रोत देखें",
      disclaimerTitle: "शोरूम सूचना",
      disclaimerText: "बाजार दरें सांकेतिक हैं। अंतिम आभूषण की कीमत शुद्धता, मेकिंग चार्ज, वेस्टेज, जीएसटी (3%) और अन्य लागू शोरूम शुल्कों के आधार पर भिन्न हो सकती है। आज के शोरूम बिलिंग भाव के लिए डीके ज्वेलर्स से संपर्क करें।",
      units: {
        per1g: "प्रति 1 ग्राम",
        per10g: "प्रति 10 ग्राम",
        per100g: "प्रति 100 ग्राम",
        perKg: "प्रति 1 किलोग्राम",
      },
      unitToggle: "इकाई बदलें",
      marketComparison: "दैनिक रुझान",
      highPurity: "99.9% शुद्ध निवेश सोना",
      hallmarkNote: "91.6% बीआईएस हॉलमार्क आभूषण मानक",
      diamondPurity: "75.0% डायमंड आभूषण मानक",
      shareRates: "बाजार भाव शेयर करें",
      copiedToast: "आज के लाइव भाव क्लिपबोर्ड पर कॉपी हो गए!",
      shareSummaryTitle: "आज के सोने-चांदी के लाइव भाव शेयर करें",
      shareWhatsapp: "व्हाट्सएप पर शेयर करें",
    },
    consultantSection: {
      badge: "डीके ज्वेलर्स सलाहकार",
      title: "आपका AI आभूषण एवं स्वर्ण-रजत मूल्य सलाहकार",
      subtitle: "लाइव भाव, शुद्धता का अंतर, ब्राइडल ज्वेलरी मेकिंग चार्ज या राजकोट कारीगरी के बारे में पूछें।",
      inputPlaceholder: "आज का 22 कैरेट भाव, 10 ग्राम सोने की कीमत, ब्राइडल सेट...",
      send: "सलाहकार से पूछें",
      quickQuestionsLabel: "त्वरित प्रश्न",
      quickQuestions: {
        goldPrice: "आज का सोने का भाव क्या है?",
        silverPrice: "आज का चांदी का भाव क्या है?",
        gold22kPrice: "22 कैरेट सोने का क्या भाव है?",
        rajkotPrice: "राजकोट में आज सोने का भाव क्या है?",
        calc10g: "10 ग्राम 22 कैरेट सोने की कीमत बताएं",
        goldVsSilver: "22K और 24K सोने में क्या अंतर है?",
        makingCharges: "आभूषण की कीमत की गणना कैसे की जाती है?",
        customDesign: "क्या आप कस्टम ब्राइडल ज्वेलरी बनाते हैं?",
      },
      initialGreeting: "नमस्ते! मैं डीके ज्वेलर्स सलाहकार हूँ। मुझसे आज के सोने-चांदी के लाइव भाव, हॉलमार्क शुद्धता, मूल्य गणना या हमारे राजकोट आभूषण संग्रह के बारे में पूछें।",
      groundedNote: "गूगल सर्च ग्राउंडिंग और डीके ज्वेलर्स विरासत ज्ञान द्वारा संचालित",
      askConsultantCta: "डीके ज्वेलर्स सलाहकार से पूछें",
    },
    calculatorSection: {
      badge: "मूल्य कैलकुलेटर",
      title: "आभूषण मूल्य कैलकुलेटर",
      subtitle: "लाइव बाजार दरों के आधार पर अपने आभूषणों का वास्तविक मूल्य अनुमानित करें।",
      selectMetal: "धातु चुनें",
      gold: "सोना (Gold)",
      silver: "चांदी (Silver)",
      selectPurity: "शुद्धता चुनें",
      enterWeight: "वजन दर्ज करें",
      grams: "ग्राम (g)",
      estimatedBaseValue: "अनुमानित धातु मूल्य",
      includeMakingCharges: "मेकिंग चार्ज (घड़ाई) शामिल करें",
      makingChargesRate: "मेकिंग चार्ज (%)",
      estimatedTotal: "अनुमानित कुल मूल्य (3% जीएसटी अतिरिक्त)",
      disclaimer: "मेकिंग चार्ज, वेस्टेज, जीएसटी और अन्य आभूषण शुल्कों को छोड़कर।",
      askConsultant: "डीके ज्वेलर्स सलाहकार से पूछें",
      enquireWhatsapp: "व्हाट्सएप पर शोरूम कोटेशन प्राप्त करें",
    },
    heroSection: {
      tagline: "राजकोट का प्रतिष्ठित लक्जरी ज्वेलरी हाउस",
      title: "सदाबहार आभूषण, भव्यता से तराशे गए",
      subtitle: "सोना • चांदी • हीरा • ब्राइडल आभूषण",
      exploreCta: "कलेक्शन देखें",
      contactCta: "डीके ज्वेलर्स से संपर्क करें",
      whatsappCta: "व्हाट्सएप करें",
      stats: {
        yearsLegacy: "दशकों का अटूट विश्वास",
        hallmarkedPurity: "100% बीआईएस हॉलमार्क शुद्धता",
        happyFamilies: "50,000+ संतुष्ट परिवार",
        rajkotCraft: "काठियावाड़ी हस्तकला",
      },
    },
    collectionsSection: {
      badge: "उत्कृष्ट कृतियाँ",
      title: "विशेष आभूषण संग्रह",
      subtitle: "सोने, हीरे, चांदी और विवाह आभूषणों के शाही संग्रह का अन्वेषण करें।",
      categories: {
        all: "सभी कलेक्शन",
        gold: "सोने के आभूषण",
        silver: "चांदी के आभूषण",
        diamond: "हीरे के आभूषण",
        bridal: "ब्राइडल कलेक्शन",
        wedding: "विवाह आभूषण",
        dailyWear: "दैनिक पहनावा",
        mens: "पुरुषों के आभूषण",
        kids: "बच्चों के आभूषण",
        temple: "मंदिर आभूषण (Temple)",
        custom: "कस्टम आभूषण",
        newArrivals: "नए आगमन",
      },
      priceOnRequest: "अनुरोध पर मूल्य",
      enquireNow: "पूछताछ करें",
      whatsappEnquiry: "व्हाट्सएप",
      share: "साझा करें",
      viewDetails: "विवरण देखें",
      gramsPurity: "वजन एवं शुद्धता",
    },
    newArrivalsSection: {
      badge: "कारखाने से सीधे",
      title: "नवीनतम आभूषण",
      subtitle: "काठियावाड़ी परंपरा और आधुनिक शैली के सुंदर समन्वय वाले नए डिज़ाइन्स।",
      viewCollection: "पूरा कैटलॉग देखें",
    },
    ownerSection: {
      badge: "लाइव शोरूम वॉल्ट",
      title: "शोरूम शोकेस",
      subtitle: "सीधे हमारे राजकोट शोरूम से वास्तविक समय में अपडेटेड आभूषण।",
      liveShowroom: "शोरूम का नवीनतम पीस",
      viewAllShowroom: "शोरूम संग्रह देखें",
    },
    rajkotStorySection: {
      badge: "राजकोट की विरासत",
      title: "राजकोट, गुजरात में विश्वास और सौंदर्य का प्रतीक",
      subtitle: "गुजरात की सुनहरी परंपराओं में रचे-बसे, डीके ज्वेलर्स आपके लिए बेमिसाल शुद्धता लेकर आए हैं।",
      p1: "डीके ज्वेलर्स राजकोट और संपूर्ण गुजरात के ग्राहकों की पीढ़ियों से सेवा कर रहा है। राजकोट के ऐतिहासिक सोनी बाजार में स्थित हमारा शोरूम काठियावाड़ी फिलीग्री, शाही ब्राइडल सेट्स और आधुनिक हल्के आभूषणों के लिए प्रसिद्ध है।",
      p2: "डीके ज्वेलर्स का प्रत्येक सोने का आभूषण 100% बीआईएस 916 हॉलमार्क गारंटी के साथ आता है। हमारे कुशल कारीगर पारंपरिक हस्तकला को आधुनिक तकनीक के साथ ढालते हैं।",
      p3: "विवाह, धनतेरस, दीवाली या प्रमाणित हीरे की खरीदारी के लिए हमारा परिवार आपके परिवार का आदर और निष्ठा से स्वागत करता है।",
      pillars: {
        trust: { title: "अडिग विश्वास", desc: "पारदर्शी वजन, स्पष्ट बिलिंग और बिना किसी छुपे शुल्क के शुद्ध लेन-देन।" },
        purity: { title: "प्रमाणित शुद्धता", desc: "100% बीआईएस हॉलमार्क सोना और 925 स्टर्लिंग चांदी प्रमाणीकरण।" },
        craftsmanship: { title: "विरासत कला", desc: "पीढ़ियों से संजोई गई राजकोट की काठियावाड़ी एवं गुजराती स्वर्ण कारीगरी।" },
        family: { title: "पारिवारिक मूल्य", desc: "हर ग्राहक के साथ पारिवारिक स्नेह, आतिथ्य और जीवन भर का संबंध।" },
      },
    },
    gallerySection: {
      badge: "दृश्य गैलरी",
      title: "आभूषण गैलरी",
      subtitle: "हस्तनिर्मित सोने, हीरे और रत्नों की दिव्य चमक का अनुभव करें।",
      filterAll: "सभी आभूषण",
      filterBridal: "ब्राइडल सेट्स",
      filterGold: "स्वर्ण आभूषण",
      filterDiamond: "हीरे के आभूषण",
      filterShowroom: "शोरूम झलक",
    },
    reviewsSection: {
      badge: "ग्राहकों के अनुभव",
      title: "गुजरात भर के परिवारों का अटूट भरोसा",
      subtitle: "राजकोट, अहमदाबाद, सूरत और विदेशों में बसे हमारे ग्राहकों की वास्तविक समीक्षाएं।",
      verifiedPurchase: "सत्यापित ग्राहक",
    },
    contactSection: {
      badge: "संपर्क करें",
      title: "हमारे राजकोट शोरूम में पधारें",
      subtitle: "एक अविस्मरणीय लक्जरी आभूषण खरीदारी अनुभव के लिए आपका स्वागत है।",
      addressTitle: "शोरूम का पता",
      addressLine1: "डीके ज्वेलर्स, पैलेस रोड, सोनी बाजार",
      addressLine2: "राजकोट, गुजरात 360001, भारत",
      phoneTitle: "सीधे संपर्क नंबर",
      hoursTitle: "शोरूम का समय",
      hoursWeekdays: "सोमवार – शनिवार: सुबह 10:00 – रात 8:30",
      hoursSundays: "रविवार: सुबह 10:30 – शाम 7:00",
      callNow: "कॉल करें",
      whatsapp: "व्हाट्सएप करें",
      formTitle: "अपॉइंटमेंट / पूछताछ बुक करें",
      formName: "आपका नाम",
      formPhone: "मोबाइल नंबर",
      formInterest: "आभूषण में रुचि (ब्राइडल, गोल्ड, सिल्वर, डायमंड)",
      formMessage: "अपनी आवश्यकताएं बताएं...",
      formSubmit: "पूछताछ भेजें",
      formSuccess: "धन्यवाद! हमारे मुख्य सलाहकार शीघ्र ही आपसे संपर्क करेंगे।",
    },
    footer: {
      tagline: "सदाबहार आभूषण, भव्यता से तराशे गए",
      aboutText: "डीके ज्वेलर्स राजकोट में बीआईएस हॉलमार्क सोना, प्रमाणित प्राकृतिक हीरे, 925 चांदी और राजसी ब्राइडल आभूषणों का प्रमुख केंद्र है।",
      quickLinks: "महत्वपूर्ण लिंक",
      categories: "श्रेणियां",
      contactInfo: "शोरूम संपर्क",
      hallmarkBadge: "100% बीआईएस हॉलमार्क • प्रमाणित शुद्धता",
      copyright: "© 2026 डीके ज्वेलर्स, राजकोट। सर्वाधिकार सुरक्षित।",
      seoDisclaimer: "डीके ज्वेलर्स राजकोट | सोने के आभूषण राजकोट | आज का सोने का भाव राजकोट | चांदी का भाव राजकोट",
    },
  },
  gu: {
    nav: {
      livePrice: "લાઈવ સોનાનો ભાવ",
      consultant: "AI સલાહકાર",
      calculator: "કેલ્ક્યુલેટર",
      collections: "કલેક્શન",
      newArrivals: "નવા ઘરેણાં",
      rajkotStory: "અમારો વારસો",
      gallery: "ગેલેરી",
      reviews: "અભિપ્રાયો",
      contact: "સંપર્ક",
      ownerPortal: "ઓનર પોર્ટલ",
      callNow: "કોલ કરો",
      whatsappUs: "વોટ્સએપ",
    },
    livePriceSection: {
      badge: "લાઈવ માર્કેટ રેટ",
      title: "આજનો સોના અને ચાંદીનો બજાર ભાવ",
      subtitle: "ગુગલ સર્ચ ગ્રાઉન્ડિંગ અને રાજકોટ સોની બજારના પ્રમાણિત ડેટા આધારિત લાઈવ ભાવો.",
      fetching: "તાજા બજાર ભાવો મેળવી રહ્યા છીએ...",
      refresh: "ભાવ રીફ્રેશ કરો",
      updating: "અપડેટ થઈ રહ્યું છે...",
      lastUpdated: "છેલ્લું અપડેટ",
      sourcePrefix: "સ્ત્રોત",
      verifiedSources: "ગુગલ સર્ચ પ્રમાણિત સ્ત્રોતો",
      viewSource: "સ્ત્રોત જુઓ",
      disclaimerTitle: "શોરૂમ ખાસ નોંધ",
      disclaimerText: "બજાર દરો સૂચક છે. અંતિમ દાગીનાની કિંમત શુદ્ધતા, ઘડાઈ (મજૂરી), વેસ્ટેજ, જીએસટી (3%) અને અન્ય લાગુ ચાર્જિસ મુજબ બદલાઈ શકે છે. આજના પાકા શોરૂમ બિલિંગ ભાવ માટે ડીકે જ્વેલર્સનો સંપર્ક કરો.",
      units: {
        per1g: "પ્રતિ 1 ગ્રામ",
        per10g: "પ્રતિ 10 ગ્રામ",
        per100g: "પ્રતિ 100 ગ્રામ",
        perKg: "પ્રતિ 1 કિલોગ્રામ",
      },
      unitToggle: "માપ એકમ",
      marketComparison: "દૈનિક ફેરફાર",
      highPurity: "99.9% શુદ્ધ રોકાણ સોનું",
      hallmarkNote: "91.6% બીઆઈએસ 916 હોલમાર્ક દાગીના સ્ટાન્ડર્ડ",
      diamondPurity: "75.0% ડાયમંડ જ્વેલરી સ્ટાન્ડર્ડ",
      shareRates: "બજાર ભાવ શેર કરો",
      copiedToast: "આજના લાઈવ ભાવો ક્લિપબોર્ડમાં કોપી થઈ ગયા!",
      shareSummaryTitle: "આજના સોના-ચાંદીના લાઈવ ભાવ શેર કરો",
      shareWhatsapp: "વોટ્સએપ પર શેર કરો",
    },
    consultantSection: {
      badge: "ડીકે જ્વેલર્સ કન્સલ્ટન્ટ",
      title: "તમારા AI જ્વેલરી અને સોના-ચાંદી ભાવ સલાહકાર",
      subtitle: "આજના લાઈવ ભાવો, 22 કેરેટ અને 24 કેરેટ વચ્ચેનો તફાવત, ઘડાઈ કે રાજકોટની કારીગરી વિશે ગમે તે પૂછો.",
      inputPlaceholder: "આજનો સોનાનો ભાવ શું છે? 20 ગ્રામ 22K સોનું કેટલાનું થશે?...",
      send: "સલાહકારને પૂછો",
      quickQuestionsLabel: "વારંવાર પૂછાતા પ્રશ્નો",
      quickQuestions: {
        goldPrice: "આજનો સોનાનો ભાવ શું છે?",
        silverPrice: "આજનો ચાંદીનો ભાવ શું છે?",
        gold22kPrice: "22 કેરેટ સોનાનો શું ભાવ છે?",
        rajkotPrice: "રાજકોટમાં સોનાનો ભાવ કેટલો છે?",
        calc10g: "10 ગ્રામ 22K સોનાની કિંમત ગણો",
        goldVsSilver: "22K અને 24K સોનામાં શું તફાવત છે?",
        makingCharges: "દાગીનાની કિંમતની ગણતરી કેવી રીતે થાય છે?",
        customDesign: "શું તમે કસ્ટમ બ્રાઈડલ સેટ્સ બનાવો છો?",
      },
      initialGreeting: "નમસ્તે! હું ડીકે જ્વેલર્સ કન્સલ્ટન્ટ છું. આજના લાઈવ સોના-ચાંદીના ભાવો, હોલમાર્ક શુદ્ધતા, દાગીનાની કિંમતની ગણતરી કે અમારા રાજકોટ સ્પેશિયલ કલેક્શન વિશે કંઈપણ પૂછો.",
      groundedNote: "ગુગલ સર્ચ ગ્રાઉન્ડિંગ અને ડીકે જ્વેલર્સ રાજકોટ હેરિટેજ દ્વારા સંચાલિત",
      askConsultantCta: "ડીકે જ્વેલર્સ કન્સલ્ટન્ટને પૂછો",
    },
    calculatorSection: {
      badge: "કિંમત કેલ્ક્યુલેટર",
      title: "જ્વેલરી વેલ્યુ કેલ્ક્યુલેટર",
      subtitle: "લાઈવ માર્કેટ રેટ મુજબ તમારા દાગીનાની અંદાજિત કિંમત તરત જ ગણો.",
      selectMetal: "ધાતુ પસંદ કરો",
      gold: "સોનું (Gold)",
      silver: "ચાંદી (Silver)",
      selectPurity: "શુદ્ધતા (Purity) પસંદ કરો",
      enterWeight: "વજન દાખલ કરો",
      grams: "ગ્રામ (g)",
      estimatedBaseValue: "અંદાજિત બેઝ મેટલ કિંમત",
      includeMakingCharges: "અંદાજિત ઘડાઈ (વજતર) ઉમેરો",
      makingChargesRate: "ઘડાઈ (%)",
      estimatedTotal: "અંદાજિત કુલ કિંમત (3% GST સિવાય)",
      disclaimer: "ઘડાઈ, વેસ્ટેજ, જીએસટી અને અન્ય ચાર્જિસ સિવાય.",
      askConsultant: "ડીકે જ્વેલર્સ કન્સલ્ટન્ટને પૂછો",
      enquireWhatsapp: "વોટ્સએપ પર શોરૂમ ક્વોટેશન મેળવો",
    },
    heroSection: {
      tagline: "રાજકોટનું પ્રીમિયમ લક્ઝરી જ્વેલરી હાઉસ",
      title: "શાશ્વત સૌંદર્ય, રાજકોટની પરંપરાગત કારીગરી",
      subtitle: "સોનું • ચાંદી • હીરા • બ્રાઈડલ લગ્ન ઘરેણાં",
      exploreCta: "કલેક્શન જુઓ",
      contactCta: "ડીકે જ્વેલર્સનો સંપર્ક કરો",
      whatsappCta: "વોટ્સએપ કરો",
      stats: {
        yearsLegacy: "દાયકાઓનો અતૂટ વિશ્વાસ",
        hallmarkedPurity: "100% BIS 916 હોલમાર્ક શુદ્ધતા",
        happyFamilies: "50,000+ ખુશ પરિવારો",
        rajkotCraft: "કાઠિયાવાડી હસ્તકળા",
      },
    },
    collectionsSection: {
      badge: "શાહી સંગ્રહ",
      title: "સ્પેશિયલ જ્વેલરી કલેક્શન",
      subtitle: "સોના, હીરા, ચાંદી અને રાજવી બ્રાઈડલ દાગીનાઓનો અદ્ભુત ખજાનો.",
      categories: {
        all: "બધા કલેક્શન",
        gold: "સોનાના ઘરેણાં",
        silver: "ચાંદીના દાગીના",
        diamond: "ડાયમંડ જ્વેલરી",
        bridal: "બ્રાઈડલ લગ્ન સેટ્સ",
        wedding: "લગ્ન કલેક્શન",
        dailyWear: "ડેઈલી વેર દાગીના",
        mens: "મેન્સ જ્વેલરી",
        kids: "બાળકોના ઘરેણાં",
        temple: "ટેમ્પલ જ્વેલરી",
        custom: "કસ્ટમ જ્વેલરી",
        newArrivals: "નવા આગમન",
      },
      priceOnRequest: "કિંમત વિનંતી પર",
      enquireNow: "પૂછપરછ કરો",
      whatsappEnquiry: "વોટ્સએપ",
      share: "શેર કરો",
      viewDetails: "વિગત જુઓ",
      gramsPurity: "વજન અને શુદ્ધતા",
    },
    newArrivalsSection: {
      badge: "નવું કલેક્શન",
      title: "લેટેસ્ટ ન્યૂ અરાઈવલ્સ",
      subtitle: "કાઠિયાવાડી પરંપરા અને મોર્ડન ટ્રેન્ડ્સનું આકર્ષક મિશ્રણ.",
      viewCollection: "સંપૂર્ણ કેટેલોગ જુઓ",
    },
    ownerSection: {
      badge: "લાઈવ શોરૂમ સ્ટોક",
      title: "શોરૂમ લાઈવ શોકેસ",
      subtitle: "સીધા અમારા રાજકોટ શોરૂમ ફ્લોર પરથી રિયલ-ટાઇમમાં અપલોડ કરેલા દાગીના.",
      liveShowroom: "શોરૂમ લેટેસ્ટ પીસ",
      viewAllShowroom: "શોરૂમ કલેક્શન જુઓ",
    },
    rajkotStorySection: {
      badge: "રાજકોટનો વારસો",
      title: "રાજકોટ, ગુજરાતમાં વિશ્વાસ અને શુદ્ધતાનું પ્રતીક",
      subtitle: "ગુજરાતની સોનેરી પરંપરાઓમાં રંગાયેલું ડીકે જ્વેલર્સ આપે છે અતૂટ શુદ્ધતા અને પેઢીઓનો વિશ્વાસ.",
      p1: "ડીકે જ્વેલર્સ રાજકોટ અને સમગ્ર ગુજરાતના પરિવારોની વર્ષોથી સેવા કરે છે. રાજકોટના ઐતિહાસિક સોની બજારમાં સ્થિત અમારો શોરૂમ અસલ કાઠિયાવાડી ઘાટ, એન્ટિક બ્રાઈડલ સેટ્સ અને આધુનિક લાઈટવેઇટ દાગીનાઓ માટે વિખ્યાત છે.",
      p2: "ડીકે જ્વેલર્સનું દરેક સોનાનું ઘરેણું ૧૦૦% BIS 916 હોલમાર્ક પ્રમાણપત્ર સાથે આવે છે. અમારા કારીગરો પરંપરાગત ફિલિગ્રી કળાને આધુનિક ટેકનોલોજી સાથે જોડે છે.",
      p3: "લગ્નપ્રસંગ હોય, ધનતેરસ કે દિવાળી હોય, કે સર્ટિફાઈડ ડાયમંડ ખરીદવા હોય - અમારો પરિવાર તમારા પરિવારનું હૃદયપૂર્વક સ્વાગત કરે છે.",
      pillars: {
        trust: { title: "અતૂટ વિશ્વાસ", desc: "ચોક્કસ વજન, સ્પષ્ટ બિલિંગ અને કોઈપણ છુપા ખર્ચ વગર પારદર્શક વ્યવહાર." },
        purity: { title: "ગેરંટેડ શુદ્ધતા", desc: "૧૦૦% BIS હોલમાર્ક સોનું અને 925 સ્ટર્લિંગ ચાંદીનું પ્રમાણપત્ર." },
        craftsmanship: { title: "રાજકોટની કારીગરી", desc: "પેઢીઓથી ચાલી આવતી વિશિષ્ટ કાઠિયાવાડી સોનાની હસ્તકળા." },
        family: { title: "પારિવારિક સંબંધ", desc: "દરેક ગ્રાહક સાથે સ્નેહપૂર્ણ આતિથ્ય અને આજીવન પારિવારિક નાતો." },
      },
    },
    gallerySection: {
      badge: "ફોટો ગેલેરી",
      title: "જ્વેલરી ગેલેરી",
      subtitle: "હાથથી ઘડેલા સોના, હીરા અને રત્નોના અલૌકિક તેજનો અનુભવ કરો.",
      filterAll: "બધા દાગીના",
      filterBridal: "બ્રાઈડલ સેટ્સ",
      filterGold: "સોનાના ઘરેણાં",
      filterDiamond: "ડાયમંડ કલેક્શન",
      filterShowroom: "શોરૂમ ફોટા",
    },
    reviewsSection: {
      badge: "ગ્રાહકોના પ્રતિભાવો",
      title: "ગુજરાતભરના પરિવારોનો ભરોસો",
      subtitle: "રાજકોટ, અમદાવાદ, સુરત અને વિદેશમાં વસતા અમારા ગ્રાહકોના સાચા અનુભવો.",
      verifiedPurchase: "પ્રમાણિત ગ્રાહક",
    },
    contactSection: {
      badge: "સંપર્ક સૂત્ર",
      title: "અમારા રાજકોટ શોરૂમની મુલાકાત લો",
      subtitle: "લક્ઝરી જ્વેલરી ખરીદીના યાદગાર અનુભવ માટે પધારો.",
      addressTitle: "શોરૂમનું સરનામું",
      addressLine1: "ડીકે જ્વેલર્સ, પેલેસ રોડ, સોની બજાર",
      addressLine2: "રાજકોટ, ગુજરાત 360001, ભારત",
      phoneTitle: "સીધા સંપર્ક નંબરો",
      hoursTitle: "શોરૂમ સમય",
      hoursWeekdays: "સોમવાર – શનિવાર: સવારે 10:00 – રાત્રે 8:30",
      hoursSundays: "રવિવાર: સવારે 10:30 – સાંજે 7:00",
      callNow: "કોલ કરો",
      whatsapp: "વોટ્સએપ કરો",
      formTitle: "મુલાકાત / પૂછપરછ બુક કરો",
      formName: "તમારું પૂરું નામ",
      formPhone: "મોબાઈલ નંબર",
      formInterest: "પસંદગી (બ્રાઈડલ, ગોલ્ડ, સિલ્વર, ડાયમંડ)",
      formMessage: "તમારી જરૂરિયાત જણાવો...",
      formSubmit: "પૂછપરછ મોકલો",
      formSuccess: "ધન્યવાદ! અમારા મુખ્ય જ્વેલરી સલાહકાર ટૂંક સમયમાં તમારો સંપર્ક કરશે.",
    },
    footer: {
      tagline: "શાશ્વત સૌંદર્ય, રાજકોટની પરંપરાગત કારીગરી",
      aboutText: "ડીકે જ્વેલર્સ એ રાજકોટમાં ૧૦૦% BIS હોલમાર્ક સોનું, પ્રમાણિત હીરા, 925 ચાંદી અને શાહી લગ્ન દાગીનાઓનું વિશ્વસનીય સરનામું છે.",
      quickLinks: "ઝડપી લિંક્સ",
      categories: "કેટેગરીઝ",
      contactInfo: "શોરૂમ સંપર્ક",
      hallmarkBadge: "100% BIS હોલમાર્ક • સર્ટિફાઇડ શુદ્ધતા",
      copyright: "© 2026 ડીકે જ્વેલર્સ, રાજકોટ. સર્વાધિકાર સુરક્ષિત.",
      seoDisclaimer: "ડીકે જ્વેલર્સ રાજકોટ | સોનાના દાગીના રાજકોટ | આજનો સોનાનો ભાવ રાજકોટ | ચાંદીનો ભાવ રાજકોટ",
    },
  },
};
