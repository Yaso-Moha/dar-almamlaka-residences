window.DAR_DATA = {
  destinations: [
    {
      id: 'riyadh',
      num: '01',
      region: 'Riyadh',
      regionAr: 'الرياض',
      name: 'KAFD Sky Tower',
      nameAr: 'برج كافد السماوي',
      subtitle: 'King Abdullah Financial District · Floor 26 Signature Penthouse',
      subtitleAr: 'مركز الملك عبدالله المالي · بنتهاوس الطابق ٢٦',
      coords: '24.7648° N, 46.6401° E',
      weather: '21°C · Clear Twilight',
      availability: '2 Suites Available',
      availabilityAr: 'جناحان متاحان',
      status: 'available',
      heroImage: 'assets/riyadh_tower.jpg',
      rateSar: 6800,
      areaSqm: 480,
      guests: 6,
      description: 'Double-height sky residences sculpted in warm travertine and fluted walnut, overlooking the entire Riyadh skyline from the 26th floor.',
      descriptionAr: 'مساكن سماوية بارتفاع مزدوج من الحجر الطبيعي وخشب الجوز، بإطلالة بانورامية كاملة على أفق الرياض من الطابق السادس والعشرين.',
      floors: [
        { num: '26', name: 'The Sky Penthouse', nameAr: 'البنتهاوس السماوي', meta: '480 m² · 360° KAFD View', price: '6,800 SAR / night', roomId: 'majlis' },
        { num: '22', name: 'Chef’s Residence', nameAr: 'جناح الضيافة والطهي', meta: '340 m² · Private Culinary Bar', price: '5,200 SAR / night', roomId: 'kitchen' },
        { num: '18', name: 'Courtyard Terrace Suite', nameAr: 'جناح التراس المفتوح', meta: '290 m² · Twilight Lounge', price: '4,400 SAR / night', roomId: 'diriyah_court' }
      ]
    },
    {
      id: 'alula',
      num: '02',
      region: 'AlUla',
      regionAr: 'العلا',
      name: 'Ashar Canyon Pavilion',
      nameAr: 'جناح وادي عشار',
      subtitle: 'Sandstone Cliff Sanctuary · Private Infinity Pool',
      subtitleAr: 'ملاذ صخري وسط الجبال · مسبح لا متناهي خاص',
      coords: '26.6174° N, 37.9232° E',
      weather: '19°C · Desert Breeze',
      availability: 'Last Pavilion',
      availabilityAr: 'آخر جناح متاح',
      status: 'limited',
      heroImage: 'assets/alula_desert.jpg',
      rateSar: 8400,
      areaSqm: 520,
      guests: 4,
      description: 'Carved quietly into golden sandstone cliffs with a cantilevered infinity pool, firepit majlis, and private astronomer stargazing deck.',
      descriptionAr: 'تصميم معماري هادئ منحوت وسط صخور العلا الذهبية، مع مسبح لا متناهي ومجلس نار وتراس خاص لمراقبة النجوم.',
      floors: [
        { num: '01', name: 'Canyon Infinity Deck', nameAr: 'تراس الوادي والمسبح', meta: '520 m² · Heated Pool', price: '8,400 SAR / night', roomId: 'alula_ext' },
        { num: '02', name: 'Panoramic Desert Majlis', nameAr: 'المجلس الصحراوي', meta: '180 m² · Glass Facade', price: '7,200 SAR / night', roomId: 'majlis' },
        { num: '03', name: 'Private Dining Kitchen', nameAr: 'مطبخ الشيف الخاص', meta: '110 m² · Marble Island', price: '6,500 SAR / night', roomId: 'kitchen' }
      ]
    },
    {
      id: 'redsea',
      num: '03',
      region: 'Red Sea',
      regionAr: 'البحر الأحمر',
      name: 'Umluj Coral Villa',
      nameAr: 'فيلا أملج المائية',
      subtitle: 'Overwater Glass Sanctuary · Private Coral Lagoon',
      subtitleAr: 'فيلا زجاجية فوق الماء · بحيرة مرجانية خاصة',
      coords: '25.5621° N, 36.9845° E',
      weather: '26°C · Calm Lagoon',
      availability: '3 Villas Available',
      availabilityAr: '٣ فلل متاحة',
      status: 'available',
      heroImage: 'assets/red_sea_villa.jpg',
      rateSar: 9200,
      areaSqm: 410,
      guests: 4,
      description: 'Suspended directly above crystal-clear turquoise reefs with warm teak timber decks, glass floor panels, and private yacht mooring.',
      descriptionAr: 'فيلا معلّقة فوق المياه الفيروزية والشعاب المرجانية مع شرفات خشبية دافئة ومرسى خاص لليخوت.',
      floors: [
        { num: '01', name: 'Lagoon Sunset Deck', nameAr: 'الشرفة المائية', meta: '410 m² · Direct Reef Access', price: '9,200 SAR / night', roomId: 'redsea_ext' },
        { num: '02', name: 'Oceanfront Majlis', nameAr: 'صالة البحر البانورامية', meta: '165 m² · Full Glass Walls', price: '8,100 SAR / night', roomId: 'majlis' },
        { num: '03', name: 'Culinary Salon', nameAr: 'ركن الضيافة الفاخر', meta: '95 m² · Private Chef', price: '7,400 SAR / night', roomId: 'kitchen' }
      ]
    },
    {
      id: 'diriyah',
      num: '04',
      region: 'Diriyah',
      regionAr: 'الدرعية',
      name: 'At-Turaif Najdi Residence',
      nameAr: 'دار الطريف النجدية',
      subtitle: 'Modern Najdi Mud-Brick Courtyard · Reflection Pool',
      subtitleAr: 'فناء نجدي معاصر · بركة عاكسة وخصوصية تامة',
      coords: '24.7332° N, 46.5729° E',
      weather: '20°C · Crisp Evening',
      availability: 'Available Now',
      availabilityAr: 'متاح للحجز الفوري',
      status: 'available',
      heroImage: 'assets/diriyah_heritage.jpg',
      rateSar: 5900,
      areaSqm: 440,
      guests: 6,
      description: 'Authentic Najdi architectural geometry reimagined with serene reflection pools, palm-shaded courtyards, and warm twilight lighting.',
      descriptionAr: 'العمارة النجدية الأصيلة برؤية عصرية مع فناء داخلي هادئ وبركة مائية عاكسة وإضاءة معمارية دافئة.',
      floors: [
        { num: '01', name: 'Najdi Reflection Courtyard', nameAr: 'الفناء النجدي والبركة', meta: '440 m² · Private Oasis', price: '5,900 SAR / night', roomId: 'diriyah_court' },
        { num: '02', name: 'Grand Majlis Lounge', nameAr: 'المجلس الرئيسي', meta: '175 m² · Walnut & Stone', price: '5,900 SAR / night', roomId: 'majlis' },
        { num: '03', name: 'Private Chef’s Kitchen', nameAr: 'مطبخ الضيافة الخاص', meta: '105 m² · Full Concierge', price: '5,900 SAR / night', roomId: 'kitchen' }
      ]
    }
  ],

  rooms: [
    {
      id: 'majlis',
      title: 'Grand Sky Majlis',
      titleAr: 'المجلس السماوي الرئيسي',
      tag: 'KAFD · Floor 26',
      area: '185 m²',
      orientation: 'West Sunset View',
      image: 'assets/penthouse_majlis.jpg',
      hx: 36,
      hy: 38,
      desc: 'Panoramic floor-to-ceiling glass framing the Riyadh skyline with travertine stone, warm walnut paneling, and bespoke low seating.'
    },
    {
      id: 'kitchen',
      title: 'Chef’s Marble Kitchen',
      titleAr: 'مطبخ الشيف الرخامي',
      tag: 'Private Culinary Salon',
      area: '105 m²',
      orientation: 'City Lights Terrace',
      image: 'assets/chef_kitchen.jpg',
      hx: 70,
      hy: 35,
      desc: 'Fluted dark walnut cabinetry, dramatic black-and-gold marble waterfall island, and direct access to an illuminated dining terrace.'
    },
    {
      id: 'diriyah_court',
      title: 'Najdi Reflection Courtyard',
      titleAr: 'فناء الدرعية النجدي',
      tag: 'Diriyah Heritage Wing',
      area: '220 m²',
      orientation: 'Private Palm Oasis',
      image: 'assets/diriyah_heritage.jpg',
      hx: 34,
      hy: 70,
      desc: 'Sculpted mud-brick Najdi geometry with illuminated triangular wall niches and a tranquil twilight reflection pool.'
    },
    {
      id: 'alula_ext',
      title: 'AlUla Canyon Infinity Deck',
      titleAr: 'تراس وادي العلا',
      tag: 'Ashar Valley Sanctuary',
      area: '260 m²',
      orientation: 'Sandstone Cliff Horizon',
      image: 'assets/alula_desert.jpg',
      hx: 71,
      hy: 71,
      desc: 'Heated cliffside infinity pool mirroring golden AlUla sandstone formations under open desert skies.'
    }
  ]
};
