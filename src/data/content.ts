import type { Language } from '../utils/booking';

export const SITE_CONTENT = {
  en: {
    brand: {
      name: 'DK Travels',
      tagline: 'Your Journey. Our Responsibility.',
      locationShort: 'Saidapet, Arani, Tamil Nadu 632301',
      locationFull: 'M77F+5X8, Saidapet, Arani, Tamil Nadu 632301',
    },
    nav: {
      home: 'Home',
      about: 'About Us',
      vehicle: 'Our Vehicle',
      services: 'Services',
      pricing: 'Pricing',
      gallery: 'Gallery',
      contact: 'Contact',
      bookCta: 'Book Your Trip',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      themeSwitcher: 'Color theme switcher',
      lightTheme: 'Switch to light theme',
      darkTheme: 'Switch to dark theme',
    },
    hero: {
      kicker: 'Saidapet, Arani, Tamil Nadu · AC Passenger Van Rental',
      headline: 'Travel Beyond Destinations.',
      supportingHeadline: 'Comfortable Journeys. Reliable Service. Every Mile Matters.',
      intro:
        'Explore your favourite destinations with DK Travels. Enjoy comfortable AC Force Traveller transportation with a dedicated driver for family trips, group outings, pilgrimages and personal travel.',
      primaryCta: 'Book Your Journey',
      secondaryCta: 'Explore Our Vehicle',
      highlights: [
        { title: 'AC Comfort', detail: 'Air-conditioned cabin with individual vents' },
        { title: '12 Passenger Capacity', detail: '12+1 seating configuration with driver' },
        { title: 'Professional Driver', detail: 'Dedicated driver included for every trip' },
        { title: 'One-Way & Round Trips', detail: 'Flexible travel schedules from Arani' },
      ],
      photoLabel: 'Force Traveller AC · TN.97.D.7725',
    },
    booking: {
      kicker: 'Enquiry Form',
      heading: 'Plan Your Journey With Us',
      subheading:
        'Share your travel plan below. All bookings are confirmed directly after checking vehicle availability and trip details with DK Travels.',
      fields: {
        customerName: 'Customer Name',
        customerNamePlaceholder: 'Enter your full name',
        mobileNumber: 'Mobile Number',
        mobileNumberPlaceholder: 'e.g. 9486436350',
        pickupLocation: 'Pickup Location',
        pickupLocationPlaceholder: 'e.g. Arani Bus Stand',
        destination: 'Destination',
        destinationPlaceholder: 'e.g. Tirupati, Chennai, Ooty',
        departureDate: 'Departure Date',
        returnDate: 'Return Date',
        passengers: 'Number of Passengers (1–12)',
        tripType: 'Trip Type',
        additionalRequirements: 'Additional Requirements',
        additionalRequirementsPlaceholder: 'Pickup time, stops along the way, or special notes',
      },
      tripTypes: {
        'one-way': 'One-Way',
        'round-trip': 'Round Trip',
        'multiple-destinations': 'Multiple Destinations',
      },
      submitCta: 'Submit Booking Enquiry',
      disclaimer:
        'Submitting this form prepares a booking enquiry. It does not auto-confirm availability or reserve the vehicle until confirmed by Rajkumar S.',
      submitted: {
        heading: 'Enquiry Prepared Successfully',
        message:
          'Your trip enquiry is ready to send to DK Travels. Please reach out on WhatsApp, phone, or email below to confirm vehicle availability and your final fare.',
        whatsappCta: 'Send Enquiry on WhatsApp',
        emailCta: 'Send via Email',
        callCta: 'Call +91 9486436350',
        editCta: 'Edit Details',
        summaryLabels: {
          name: 'Name',
          mobile: 'Mobile',
          route: 'Route',
          dates: 'Travel Dates',
          tripType: 'Trip Type',
          passengers: 'Passengers',
          notes: 'Notes',
        },
      },
    },
    about: {
      kicker: 'About DK Travels',
      heading: 'Your Trusted Travel Companion',
      paragraphs: [
        'DK Travels is a passenger transportation service based at M77F+5X8, Saidapet, Arani, Tamil Nadu 632301. We provide comfortable AC Force Traveller rental services with a dedicated driver for individuals, families and groups.',
        "Whether it's a family vacation, pilgrimage, group outing, special occasion or personal trip, DK Travels aims to make every journey comfortable and convenient.",
      ],
      note:
        'Note: DK Travels provides passenger van rental with driver only — we are not a tour package agency.',
      highlights: [
        'Based at Saidapet, Arani, Tamil Nadu 632301',
        'AC Force Traveller passenger van',
        '12 passenger seating configuration (12+D)',
        'Dedicated driver included',
        'One-way and round-trip options',
      ],
      managementCard: {
        label: 'Management',
        role: 'Managed by',
        name: 'Rajkumar S.',
        location: 'M77F+5X8, Saidapet, Arani, Tamil Nadu 632301',
        contactLabel: 'Direct Phone & WhatsApp',
        emailLabel: 'Email',
      },
    },
    vehicle: {
      kicker: 'Our Vehicle',
      heading: 'Experience Comfortable Group Travel',
      intro:
        'Photographs of our actual Force Traveller AC (TN.97.D.7725) operated from Arani. View the exterior body, interior seating arrangement, curtains, overhead racks and lighting before you book.',
      specsHeading: 'Vehicle Specifications',
      specs: [
        { label: 'Vehicle', value: 'Force Traveller (Maxicab)' },
        { label: 'Seating Capacity', value: '12 Passengers + 1 Driver (12+D)' },
        { label: 'Air Conditioning', value: 'Available (Cabin AC vents)' },
        { label: 'Driver', value: 'Included with every rental' },
        { label: 'Vehicle Purchased', value: 'December 2023' },
        { label: 'Registration', value: 'TN.97.D.7725' },
      ],
      specsNote:
        'Seating configuration (12+D) is subject to vehicle verification. All photos shown are actual photographs of our vehicle.',
      featuresHeading: 'Observed Onboard Comfort',
      features: [
        'Quilted leatherette seats with contoured headrests',
        'Full window curtains for daytime sun shade and privacy',
        'Overhead luggage racks on both sides of the cabin',
        'Ambient interior ceiling lighting & JBL speaker system',
      ],
      inspectHint: 'Click any photo to enlarge in full screen.',
    },
    services: {
      kicker: 'Our Travel Services',
      heading: 'Reliable Van Rental for Every Occasion',
      intro:
        'Rent our AC Force Traveller with driver for private group journeys across Tamil Nadu and neighbouring states.',
      items: [
        {
          id: 'family',
          number: '01',
          title: 'Family Trips',
          description:
            'Comfortable group transportation for family vacations, weekend getaways and visiting relatives together in one vehicle.',
        },
        {
          id: 'friends',
          number: '02',
          title: 'Friends & Group Outings',
          description:
            'Travel together with your friends instead of splitting into multiple cars, with spacious seating and AC comfort.',
        },
        {
          id: 'pilgrimage',
          number: '03',
          title: 'Temple & Pilgrimage Trips',
          description:
            'Convenient, respectful transportation for religious journeys and temple circuits departing from Arani and nearby towns.',
        },
        {
          id: 'tourist',
          number: '04',
          title: 'Tourist Destinations',
          description:
            'Plan your own itinerary to hill stations, beaches or heritage towns with a dedicated driver who stays on your schedule.',
        },
        {
          id: 'weddings',
          number: '05',
          title: 'Wedding & Special Events',
          description:
            'Dependable transportation for marriage functions, receptions, engagements and family gatherings.',
        },
        {
          id: 'corporate',
          number: '06',
          title: 'Corporate & Group Travel',
          description:
            'Practical group travel for team outings, official visits, college groups and scheduled events.',
        },
      ],
    },
    pricing: {
      kicker: 'Transparent Pricing',
      heading: 'Simple & Transparent Pricing',
      intro:
        'Clear base rental package with zero hidden surprises. Confirm your exact itinerary and fuel requirements directly with DK Travels.',
      packageLabel: 'Base Rental Package',
      price: '₹4,000',
      distance: 'For 600 KM',
      packageCaption: 'Rental charge for the specified 600 KM package.',
      inclusionsTitle: 'Included & Trip Options',
      conditions: [
        'Driver included with the vehicle rental.',
        'One-way and round-trip bookings available.',
        'Rental charge covers the specified 600 KM package.',
        'Diesel expenses are completely borne by the customer.',
      ],
      fuelNoteTitle: 'Important Fuel Condition',
      fuelNote:
        'Fuel expenses are not included in the rental charge. Customers are responsible for diesel throughout the journey, from beginning to completion.',
      clarification:
        'For trips with specific routes, extra distance, toll or parking details, please enquire directly so we can share the exact applicable information.',
      cta: 'Enquire About Pricing',
      whatsappCta: 'Ask on WhatsApp',
    },
    gallery: {
      kicker: 'Travel Gallery',
      heading: 'Every Journey Has a Story',
      intro:
        'Explore genuine photographs of the DK Travels Force Traveller from exterior angles, passenger cabin interior and evening lighting.',
      filters: {
        all: 'All Photos',
        exterior: 'Exterior',
        interior: 'Interior & Cabin',
        night: 'Night View',
      },
      photoCountLabel: 'photos',
      closeLightbox: 'Close photo viewer',
      prevPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
    },
    process: {
      kicker: 'Booking Process',
      heading: 'How to Book Your Traveller',
      intro: 'Four straightforward steps from your enquiry to departure.',
      steps: [
        {
          number: '01',
          title: 'Share Your Journey',
          description: 'Submit your pickup location, destination, passenger count and travel date.',
        },
        {
          number: '02',
          title: 'Get a Quote',
          description: 'Our team reviews your requirements and shares the estimated fare.',
        },
        {
          number: '03',
          title: 'Confirm Your Booking',
          description: 'Discuss vehicle availability and confirm your trip directly with DK Travels.',
        },
        {
          number: '04',
          title: 'Enjoy Your Journey',
          description: 'Travel comfortably with our AC Force Traveller and dedicated driver.',
        },
      ],
    },
    contact: {
      kicker: 'Contact Us',
      heading: "Let's Plan Your Next Journey",
      intro:
        'Reach out directly to check vehicle availability, discuss your route or book your travel dates.',
      businessName: 'DK Travels',
      managerLabel: 'Manager',
      locationLabel: 'Location',
      phoneLabel: 'Phone & WhatsApp',
      emailLabel: 'Email',
      callCta: 'Call Now',
      whatsappCta: 'WhatsApp Enquiry',
      emailCta: 'Send Email',
      mapLabel: 'M77F+5X8, Saidapet, Arani, Tamil Nadu 632301',
      mapOpenLink: 'Open in Google Maps',
    },
    footer: {
      description:
        'AC Force Traveller (12+D) passenger van rental with a dedicated driver, based at M77F+5X8, Saidapet, Arani, Tamil Nadu 632301.',
      quickLinksTitle: 'Quick Navigation',
      servicesTitle: 'Travel Services',
      contactTitle: 'Contact Details',
      whatsappLabel: 'Chat on WhatsApp',
      copyright: '© 2026 DK Travels. All Rights Reserved.',
    },
    viewer360: {
      kicker: 'Interactive Exterior Tour · Real Vehicle',
      heading: 'Experience DK Travels in 360°',
      subtitle:
        'Drag left or right across our real Force Traveller AC (TN.97.D.7725) to glide smoothly from front-left to left side, rear doors, and right side.',
      metaLabel: '12 Passenger + Driver | AC Traveller',
      dragInstruction: 'Drag to Rotate • Pinch or Double-click to Zoom',
      scrubAria: 'Scrub vehicle angle along the real exterior orbit',
      rotateLeftAria: 'Rotate toward front-left',
      rotateRightAria: 'Rotate toward right side',
      zoomInAria: 'Zoom in',
      zoomOutAria: 'Zoom out',
      resetLabel: 'Reset View',
      autoPlayLabel: 'Auto-orbit',
      pauseLabel: 'Pause',
      fullscreenAria: 'Enter fullscreen',
      exitFullscreenAria: 'Exit fullscreen',
      views: {
        frontLeft: 'Front-Left',
        leftSide: 'Left Side',
        rear: 'Rear View',
        rightSide: 'Right Side',
      },
      assetNote:
        'Powered directly by 72 high-resolution frames extracted from your uploaded walk-around video of TN.97.D.7725 for instant, smooth drag-to-rotate viewing on desktop and mobile.',
    },
  },
  ta: {
    brand: {
      name: 'DK Travels',
      tagline: 'உங்கள் பயணம். எங்கள் பொறுப்பு.',
      locationShort: 'சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301',
      locationFull: 'M77F+5X8, சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301',
    },
    nav: {
      home: 'முகப்பு',
      about: 'பற்றி',
      vehicle: 'வாகனம்',
      services: 'சேவைகள்',
      pricing: 'கட்டணம்',
      gallery: 'படங்கள்',
      contact: 'தொடர்பு',
      bookCta: 'முன்பதிவு',
      openMenu: 'வழிசெலுத்தல் மெனுவைத் திறக்கவும்',
      closeMenu: 'வழிசெலுத்தல் மெனுவை மூடவும்',
      themeSwitcher: 'நிறத் தீம் மாற்றி',
      lightTheme: 'வெளிச்ச தீமிற்கு மாற்றவும்',
      darkTheme: 'இருள் தீமிற்கு மாற்றவும்',
    },
    hero: {
      kicker: 'சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு · ஏசி பயணிகள் வேன் வாடகை',
      headline: 'எல்லையைத் தாண்டிப் பயணியுங்கள்.',
      supportingHeadline: 'சுகமான பயணம். நம்பகமான சேவை. ஒவ்வொரு மைலும் முக்கியம்.',
      intro:
        'DK Travels உடன் உங்கள் விருப்பமான இடங்களுக்கு நிம்மதியாகப் பயணியுங்கள். குடும்பப் பயணங்கள், நண்பர்கள் சுற்றுலா, ஆன்மீகப் பயணங்கள் மற்றும் தனிப்பட்ட தேவைகளுக்கு அனுபவமிக்க ஓட்டுநருடன் கூடிய ஏசி Force Traveller வசதி.',
      primaryCta: 'பயணத்தை முன்பதிவு செய்ய',
      secondaryCta: 'வாகனத்தைப் பார்க்க',
      highlights: [
        { title: 'ஏசி வசதி', detail: 'தனித்தனி ஏசி வென்ட்களுடன் குளிரூட்டப்பட்ட வாகனம்' },
        { title: '12 பயணிகள் கொள்ளளவு', detail: 'ஓட்டுநருடன் சேர்த்து 12+1 இருக்கை அமைப்பு' },
        { title: 'அனுபவமிக்க ஓட்டுநர்', detail: 'ஒவ்வொரு பயணத்திற்கும் பிரத்யேக ஓட்டுநர்' },
        { title: 'ஒருவழி & இருவழி பயணம்', detail: 'ஆரணியிலிருந்து நெகிழ்வான பயண நேரங்கள்' },
      ],
      photoLabel: 'Force Traveller AC · TN.97.D.7725',
    },
    booking: {
      kicker: 'முன்பதிவு விசாரணை',
      heading: 'உங்கள் பயணத்தை எங்களுடன் திட்டமிடுங்கள்',
      subheading:
        'கீழே உங்கள் பயண விவரங்களைப் பகிரவும். வாகனத்தின் கிடைக்கும் தன்மை மற்றும் கட்டண விவரங்களை DK Travels உறுதிப்படுத்திய பின்னரே முன்பதிவு உறுதியாகும்.',
      fields: {
        customerName: 'வாடிக்கையாளர் பெயர்',
        customerNamePlaceholder: 'உங்கள் முழுப் பெயரை உள்ளிடவும்',
        mobileNumber: 'கைபேசி எண்',
        mobileNumberPlaceholder: 'உதா: 9486436350',
        pickupLocation: 'புறப்படும் இடம்',
        pickupLocationPlaceholder: 'உதா: ஆரணி பேருந்து நிலையம்',
        destination: 'சேரும் இடம்',
        destinationPlaceholder: 'உதா: திருப்பதி, சென்னை, ஊட்டி',
        departureDate: 'புறப்படும் தேதி',
        returnDate: 'திரும்பும் தேதி',
        passengers: 'பயணிகள் எண்ணிக்கை (1–12)',
        tripType: 'பயண வகை',
        additionalRequirements: 'கூடுதல் தேவைகள்',
        additionalRequirementsPlaceholder: 'புறப்படும் நேரம், செல்லும் வழியில் நிறுத்தங்கள் அல்லது குறிப்புகள்',
      },
      tripTypes: {
        'one-way': 'ஒருவழிப் பயணம்',
        'round-trip': 'இருவழிப் பயணம்',
        'multiple-destinations': 'பல இடங்கள் பயணம்',
      },
      submitCta: 'முன்பதிவு விசாரணையை அனுப்பவும்',
      disclaimer:
        'இந்தப் படிவத்தைச் சமர்ப்பிப்பது ஒரு விசாரணை மட்டுமே. ராஜ்குமார் எஸ். அவர்கள் உறுதிப்படுத்தும் வரை வாகனம் தானாக முன்பதிவு செய்யப்படாது.',
      submitted: {
        heading: 'விசாரணை விவரங்கள் தயாராக உள்ளன',
        message:
          'உங்கள் பயண விவரங்கள் DK Travels-க்கு அனுப்பத் தயாராக உள்ளன. வாகனத்தின் கிடைக்கும் தன்மை மற்றும் கட்டணத்தை உறுதி செய்ய கீழேயுள்ள வாட்ஸ்அப், தொலைபேசி அல்லது மின்னஞ்சல் மூலம் தொடர்பு கொள்ளவும்.',
        whatsappCta: 'வாட்ஸ்அப்பில் அனுப்பவும்',
        emailCta: 'மின்னஞ்சல் மூலம் அனுப்பவும்',
        callCta: '+91 9486436350 அழைக்க',
        editCta: 'விவரங்களைத் திருத்த',
        summaryLabels: {
          name: 'பெயர்',
          mobile: 'கைபேசி',
          route: 'பயண வழி',
          dates: 'பயணத் தேதிகள்',
          tripType: 'பயண வகை',
          passengers: 'பயணிகள்',
          notes: 'குறிப்புகள்',
        },
      },
    },
    about: {
      kicker: 'DK Travels பற்றி',
      heading: 'உங்கள் நம்பகமான பயணத் துணைவர்',
      paragraphs: [
        'DK Travels என்பது M77F+5X8, சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301 முகவரியைத் தளமாகக் கொண்ட பயணிகள் போக்குவரத்துச் சேவையாகும். தனிநபர்கள், குடும்பங்கள் மற்றும் குழுக்களுக்காக பிரத்யேக ஓட்டுநருடன் கூடிய சுகமான ஏசி Force Traveller வாடகைச் சேவையை வழங்குகிறோம்.',
        'குடும்பச் சுற்றுலா, ஆன்மீகப் பயணம், நண்பர்கள் பயணம், திருமண நிகழ்வுகள் அல்லது தனிப்பட்ட பயணம் எதுவாக இருந்தாலும், ஒவ்வொரு பயணத்தையும் சௌகரியமாகவும் வசதியாகவும் மாற்றுவதே எங்கள் நோக்கம்.',
      ],
      note:
        'குறிப்பு: DK Travels ஓட்டுநருடன் கூடிய பயணிகள் வேன் வாடகை சேவையை மட்டுமே வழங்குகிறது — சுற்றுலா பேக்கேஜ் நிறுவனம் அல்ல.',
      highlights: [
        'சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301 முகவரியில் செயல்படுகிறது',
        'ஏசி Force Traveller பயணிகள் வேன்',
        '12 பயணிகள் இருக்கை அமைப்பு (12+D)',
        'பிரத்யேக ஓட்டுநர் உட்பட',
        'ஒருவழி மற்றும் இருவழி பயண வசதி',
      ],
      managementCard: {
        label: 'நிர்வாகம்',
        role: 'நிர்வாகி',
        name: 'Rajkumar S.',
        location: 'M77F+5X8, சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301',
        contactLabel: 'நேரடி தொலைபேசி & வாட்ஸ்அப்',
        emailLabel: 'மின்னஞ்சல்',
      },
    },
    vehicle: {
      kicker: 'எங்கள் வாகனம்',
      heading: 'சுகமான குழுப் பயண அனுபவம்',
      intro:
        'ஆரணியிலிருந்து இயங்கும் எங்கள் உண்மையான Force Traveller AC (TN.97.D.7725) வாகனத்தின் புகைப்படங்கள். முன்பதிவு செய்வதற்கு முன் வெளிப்புறம், உட்புற இருக்கைகள், திரைச்சீலைகள் மற்றும் விளக்கு அமைப்பை நேரடியாகப் பாருங்கள்.',
      specsHeading: 'வாகன விவரங்கள்',
      specs: [
        { label: 'வாகனம்', value: 'Force Traveller (மேக்சிகேப்)' },
        { label: 'இருக்கை கொள்ளளவு', value: '12 பயணிகள் + 1 ஓட்டுநர் (12+D)' },
        { label: 'ஏசி வசதி', value: 'உள்ளது (தனி ஏசி வென்ட்கள்)' },
        { label: 'ஓட்டுநர்', value: 'ஒவ்வொரு வாடகைக்கும் உட்பட' },
        { label: 'வாகனம் வாங்கப்பட்ட மாதம்', value: 'டிசம்பர் 2023' },
        { label: 'பதிவு எண்', value: 'TN.97.D.7725' },
      ],
      specsNote:
        '12+D இருக்கை அமைப்பு வாகனச் சரிபார்ப்புக்கு உட்பட்டது. காட்டப்பட்டுள்ள அனைத்துப் படங்களும் எங்கள் வாகனத்தின் உண்மையான புகைப்படங்களாகும்.',
      featuresHeading: 'உட்புற வசதிகள்',
      features: [
        'மென்மையான குஷன் இருக்கைகள் மற்றும் தலைத்தாங்கிகள்',
        'வெயிலிலிருந்து பாதுகாக்க ஜன்னல் திரைச்சீலைகள்',
        'இருபுறமும் பொருட்களை வைக்க லக்கேஜ் ரேக்குகள்',
        'வண்ணமயமான கூரை விளக்குகள் மற்றும் JBL ஒலி அமைப்பு',
      ],
      inspectHint: 'பெரிதாகப் பார்க்க எந்தப் படத்தையும் கிளிக் செய்யவும்.',
    },
    services: {
      kicker: 'எங்கள் பயணச் சேவைகள்',
      heading: 'ஒவ்வொரு நிகழ்விற்கும் நம்பகமான வேன் வாடகை',
      intro:
        'தமிழ்நாடு மற்றும் அருகிலுள்ள மாநிலங்களுக்கான தனிப்பட்ட குழுப் பயணங்களுக்கு ஓட்டுநருடன் கூடிய ஏசி Force Traveller வாடகைக்குக் கிடைக்கும்.',
      items: [
        {
          id: 'family',
          number: '01',
          title: 'குடும்பப் பயணங்கள்',
          description:
            'குடும்பச் சுற்றுலா, வார இறுதிப் பயணங்கள் மற்றும் உறவினர் வீட்டுப் பயணங்களுக்கு அனைவரும் ஒன்றாகச் செல்ல ஏற்ற வசதி.',
        },
        {
          id: 'friends',
          number: '02',
          title: 'நண்பர்கள் & குழு சுற்றுலா',
          description:
            'தனித்தனி கார்களில் செல்லாமல் நண்பர்கள் அனைவரும் ஒரே வாகனத்தில் ஏசி வசதியுடன் உற்சாகமாகப் பயணிக்கலாம்.',
        },
        {
          id: 'pilgrimage',
          number: '03',
          title: 'கோவில் & ஆன்மீகப் பயணங்கள்',
          description:
            'ஆரணி மற்றும் சுற்றியுள்ள பகுதிகளிலிருந்து புனிதத் தலங்களுக்குச் செல்ல வசதியான மற்றும் அமைதியான போக்குவரத்து.',
        },
        {
          id: 'tourist',
          number: '04',
          title: 'சுற்றுலாத் தலங்கள்',
          description:
            'மலைவாசஸ்தலங்கள், கடற்கரைகள் மற்றும் வரலாற்று இடங்களுக்கு உங்கள் நேரத்திற்கேற்ப பயணம் செய்யலாம்.',
        },
        {
          id: 'weddings',
          number: '05',
          title: 'திருமணம் & விசேஷங்கள்',
          description:
            'திருமணம், வரவேற்பு, நிச்சயதார்த்தம் மற்றும் குடும்ப விசேஷங்களுக்கான நம்பகமான பயண ஏற்பாடு.',
        },
        {
          id: 'corporate',
          number: '06',
          title: 'அலுவலக & குழுப் பயணங்கள்',
          description:
            'நிறுவனப் பயணங்கள், கல்லூரி குழுக்கள் மற்றும் சிறப்பு நிகழ்வுகளுக்கு நடைமுறைக்கு ஏற்ற குழுப் போக்குவரத்து.',
        },
      ],
    },
    pricing: {
      kicker: 'வெளிப்படையான கட்டணம்',
      heading: 'எளிய & வெளிப்படையான கட்டணம்',
      intro:
        'மறைமுகக் கட்டணங்கள் இல்லாத தெளிவான வாடகைத் தொகுப்பு. உங்கள் பயண வழிக்கான துல்லியமான விவரங்களை DK Travels உடன் நேரடியாக உறுதி செய்யவும்.',
      packageLabel: 'அடிப்படை வாடகைத் தொகுப்பு',
      price: '₹4,000',
      distance: '600 கி.மீ வரை',
      packageCaption: 'குறிப்பிட்ட 600 கி.மீ தொகுப்பிற்கான வாடகைக் கட்டணம்.',
      inclusionsTitle: 'உட்பட்டவை & பயண விருப்பங்கள்',
      conditions: [
        'வாகன வாடகையுடன் ஓட்டுநர் சேவை உட்பட.',
        'ஒருவழி மற்றும் இருவழிப் பயணங்கள் கிடைக்கும்.',
        'குறிப்பிட்ட 600 கி.மீ தொகுப்பிற்கான வாடகைக் கட்டணம்.',
        'டீசல் செலவு முற்றிலும் வாடிக்கையாளரையே சாரும்.',
      ],
      fuelNoteTitle: 'முக்கிய எரிபொருள் நிபந்தனை',
      fuelNote:
        'வாடகைக் கட்டணத்தில் எரிபொருள் செலவு சேர்க்கப்படவில்லை. பயணத்தின் தொடக்கம் முதல் முடிவு வரை டீசல் செலவிற்கு வாடிக்கையாளரே முழுப் பொறுப்பு.',
      clarification:
        'கூடுதல் கிலோமீட்டர், சுங்கச்சாவடி அல்லது வாகன நிறுத்துமிட விவரங்கள் குறித்துத் தெளிவு பெற எங்களை நேரடியாகத் தொடர்பு கொள்ளவும்.',
      cta: 'கட்டணம் குறித்து விசாரிக்க',
      whatsappCta: 'வாட்ஸ்அப்பில் கேட்க',
    },
    gallery: {
      kicker: 'பயணப் படத்தொகுப்பு',
      heading: 'ஒவ்வொரு பயணத்திற்கும் ஒரு கதை உண்டு',
      intro:
        'DK Travels Force Traveller வாகனத்தின் வெளிப்புறம், உட்புற கேபின் மற்றும் இரவு நேர விளக்கு அமைப்பு ஆகியவற்றின் உண்மையான புகைப்படங்களைக் காணுங்கள்.',
      filters: {
        all: 'அனைத்துப் படங்கள்',
        exterior: 'வெளிப்புறம்',
        interior: 'உட்புறம்',
        night: 'இரவுத் தோற்றம்',
      },
      photoCountLabel: 'படங்கள்',
      closeLightbox: 'படப் பார்வையாளரை மூடவும்',
      prevPhoto: 'முந்தைய படம்',
      nextPhoto: 'அடுத்த படம்',
    },
    process: {
      kicker: 'முன்பதிவு முறை',
      heading: 'உங்கள் வாகனத்தை முன்பதிவு செய்வது எப்படி',
      intro: 'விசாரணை முதல் பயணம் வரை நான்கு எளிய படிகள்.',
      steps: [
        {
          number: '01',
          title: 'பயண விவரங்களைப் பகிரவும்',
          description: 'புறப்படும் இடம், சேரும் இடம், பயணிகள் எண்ணிக்கை மற்றும் தேதியை அனுப்பவும்.',
        },
        {
          number: '02',
          title: 'கட்டண விவரத்தைப் பெறுங்கள்',
          description: 'உங்கள் தேவைகளைப் பரிசீலித்து உத்தேச கட்டண விவரத்தைப் பகிர்வோம்.',
        },
        {
          number: '03',
          title: 'முன்பதிவை உறுதி செய்யவும்',
          description: 'வாகனத்தின் கிடைக்கும் தன்மையைக் கலந்துபேசி பயணத்தை உறுதி செய்யவும்.',
        },
        {
          number: '04',
          title: 'இனிமையான பயணம்',
          description: 'எங்கள் ஏசி Force Traveller மற்றும் ஓட்டுநருடன் சௌகரியமாகப் பயணியுங்கள்.',
        },
      ],
    },
    contact: {
      kicker: 'தொடர்பு கொள்ள',
      heading: 'உங்கள் அடுத்த பயணத்தைத் திட்டமிடுவோம்',
      intro:
        'வாகனம் கிடைக்குமா என்பதை அறிய, பயண வழியைக் கலந்துபேச அல்லது தேதிகளை முன்பதிவு செய்ய நேரடியாகத் தொடர்பு கொள்ளவும்.',
      businessName: 'DK Travels',
      managerLabel: 'நிர்வாகி',
      locationLabel: 'இடம்',
      phoneLabel: 'தொலைபேசி & வாட்ஸ்அப்',
      emailLabel: 'மின்னஞ்சல்',
      callCta: 'இப்போதே அழைக்க',
      whatsappCta: 'வாட்ஸ்அப் விசாரணை',
      emailCta: 'மின்னஞ்சல் அனுப்ப',
      mapLabel: 'M77F+5X8, சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301',
      mapOpenLink: 'Google Maps-இல் திறக்க',
    },
    footer: {
      description:
        'M77F+5X8, சைதாப்பேட்டை, ஆரணி, தமிழ்நாடு 632301 முகவரியைத் தளமாகக் கொண்ட ஓட்டுநருடன் கூடிய ஏசி Force Traveller (12+D) பயணிகள் வேன் வாடகை சேவை.',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      servicesTitle: 'பயணச் சேவைகள்',
      contactTitle: 'தொடர்பு விவரங்கள்',
      whatsappLabel: 'வாட்ஸ்அப்பில் தொடர்பு கொள்ள',
      copyright: '© 2026 DK Travels. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    },
    viewer360: {
      kicker: 'இன்டராக்டிவ் வெளிப்புறக் காட்சி · உண்மையான வாகனம்',
      heading: 'DK Travels வாகனத்தை 360°-இல் பாருங்கள்',
      subtitle:
        'எங்கள் உண்மையான Force Traveller AC (TN.97.D.7725) வாகனத்தை இடது-வலது இழுத்து முன்-இடது, பக்கவாட்டு, பின்புறம் மற்றும் வலது பக்கக் காட்சிகளை மென்மையாகப் பாருங்கள்.',
      metaLabel: '12 பயணிகள் + ஓட்டுநர் | ஏசி Traveller',
      dragInstruction: 'இழுத்துச் சுழற்று • இருமுறை தட்டி பெரிதாக்கு',
      scrubAria: 'வாகனக் கோணத்தை மாற்ற ஸ்லைடரை இழுக்கவும்',
      rotateLeftAria: 'முன்-இடது நோக்கிச் சுழற்று',
      rotateRightAria: 'வலது பக்கம் நோக்கிச் சுழற்று',
      zoomInAria: 'பெரிதாக்கு',
      zoomOutAria: 'சிறிதாக்கு',
      resetLabel: 'முதல் காட்சி',
      autoPlayLabel: 'தானாகச் சுழற்று',
      pauseLabel: 'நிறுத்து',
      fullscreenAria: 'முழுத்திரை காட்சி',
      exitFullscreenAria: 'முழுத்திரையிலிருந்து வெளியேறு',
      views: {
        frontLeft: 'முன்-இடது',
        leftSide: 'இடது பக்கம்',
        rear: 'பின்புறம்',
        rightSide: 'வலது பக்கம்',
      },
      assetNote:
        'நீங்கள் வழங்கிய TN.97.D.7725 வாகனத்தின் வீடியோவிலிருந்து எடுக்கப்பட்ட 72 தெளிவான புகைப்படங்களைக் கொண்டு கணினி மற்றும் மொபைலில் மென்மையான 360° சுழற்சி உருவாக்கப்பட்டுள்ளது.',
    },
  },
} as const;

export type SiteContent = (typeof SITE_CONTENT)[Language];
