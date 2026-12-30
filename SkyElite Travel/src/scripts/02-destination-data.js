const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=80';

    const CURATED_DESTINATIONS = [
      {
        id: 'bali',
        name: 'Bali',
        country: 'Indonesia',
        continent: 'Asia',
        categories: ['Popular', 'Trending', 'Beaches', 'Nature', 'Cultural'],
        rating: 4.9,
        popularity: 99,
        featuredHero: true,
        hiddenGem: false,
        coords: [-8.4095, 115.1889],
        budget: '$95 – $240 / day',
        bestTime: 'April to October (Dry & Sunny)',
        image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1555400038-63f5ba517a47?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Emerald terraced rice paddies cascading down volcanic slopes meet dramatic Indian Ocean surf cliffs and incense-scented stone temples across Indonesia’s Island of the Gods.',
        attractions: ['Uluwatu Cliff Temple', 'Tegallalang Rice Terraces', 'Nusa Penida Kelingking Cove', 'Sacred Monkey Forest Sanctuary'],
        bestPlaces: ['Ubud Highlands', 'Uluwatu Peninsula', 'Sidemen Valley', 'Canggu Coast'],
        hiddenGemSpot: 'Tukad Cepung Waterfall — a subterranean canyon waterfall illuminated by shafts of morning sunlight.',
        activities: ['Sunrise hike up Mount Batur', 'Balinese purification ritual at Tirta Empul', 'Reef snorkeling with manta rays off Nusa Lembongan'],
        tips: 'Rent a private driver for highland temple days and visit Tegallalang before 7:30 AM for mist-draped solitude.'
      },
      {
        id: 'kyoto',
        name: 'Kyoto',
        country: 'Japan',
        continent: 'Asia',
        categories: ['Popular', 'Cultural', 'Cities', 'Nature'],
        rating: 4.95,
        popularity: 98,
        featuredHero: true,
        hiddenGem: false,
        coords: [35.0116, 135.7681],
        budget: '$140 – $310 / day',
        bestTime: 'March–May (Sakura) & October–November (Autumn Foliage)',
        image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Japan’s imperial soul preserves over a thousand wooden shrines, raked Zen gravel gardens, bamboo groves, and centuries-old kaiseki culinary artistry.',
        attractions: ['Fushimi Inari Taisha', 'Kinkaku-ji Golden Pavilion', 'Arashiyama Bamboo Grove', 'Kiyomizu-dera Temple'],
        bestPlaces: ['Gion Shirakawa', 'Higashiyama Alleyways', 'Philosopher’s Path', 'Uji Tea District'],
        hiddenGemSpot: 'Otagi Nenbutsu-ji — a hillside moss temple guarded by 1,200 whimsical hand-carved stone statues.',
        activities: ['Private matcha tea ceremony in a wooden machiya', 'Evening lantern stroll along Pontocho Alley', 'Day trip to Uji green tea estates'],
        tips: 'Walk Fushimi Inari’s upper mountain loop at 6:00 AM to experience the vermilion torii tunnels completely empty.'
      },
      {
        id: 'tokyo',
        name: 'Tokyo',
        country: 'Japan',
        continent: 'Asia',
        categories: ['Popular', 'Trending', 'Cities', 'Cultural'],
        rating: 4.9,
        popularity: 97,
        featuredHero: false,
        hiddenGem: false,
        coords: [35.6762, 139.6503],
        budget: '$150 – $340 / day',
        bestTime: 'March–May & September–November',
        image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'A mesmerizing synthesis of ultra-modern neon skyscrapers, Michelin-starred culinary counters, tranquil Meiji forest shrines, and avant-garde design neighborhoods.',
        attractions: ['Meiji Jingu Shrine', 'Shibuya Sky Observatory', 'Senso-ji Temple in Asakusa', 'teamLab Planets'],
        bestPlaces: ['Daikanyama & Nakameguro', 'Ginza', 'Shinjuku Omoide Yokocho', 'Yanaka Old Town'],
        hiddenGemSpot: 'Todoroki Valley — a lush forested ravine with a crimson bridge and waterfall hidden inside southern Tokyo.',
        activities: ['Omakase sushi tasting at Toyosu', 'Architectural walk through Omotesando', 'Sunset panorama over Mount Fuji from Shibuya Sky'],
        tips: 'Load a digital Suica transit pass onto your phone before landing for seamless tap-and-go train travel.'
      },
      {
        id: 'maldives',
        name: 'Maldives',
        country: 'Maldives',
        continent: 'Asia',
        categories: ['Popular', 'Trending', 'Beaches', 'Nature'],
        rating: 4.98,
        popularity: 97,
        featuredHero: false,
        hiddenGem: false,
        coords: [3.2028, 73.2207],
        budget: '$380 – $1,200 / day',
        bestTime: 'November to April',
        image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Twenty-six coral atolls scattered like luminous turquoise rings across the Indian Ocean, celebrated for bioluminescent shores and overwater sanctuaries.',
        attractions: ['Baa Atoll UNESCO Biosphere', 'Vaadhoo Sea of Stars', 'Ari Atoll Whale Shark Reefs', 'Private Sandbank Picnics'],
        bestPlaces: ['Baa Atoll', 'Noonu Atoll', 'South Ari Atoll', 'North Malé Atoll'],
        hiddenGemSpot: 'Hanifaru Bay — where hundreds of reef manta rays gather in a swirling underwater ballet between June and November.',
        activities: ['Seaplane flight over coral atolls', 'Night snorkeling with fluorescent reefs', 'Castaway dinner on a private tidal sandbar'],
        tips: 'Choose an island with a house reef accessible directly from your villa steps for effortless daily snorkeling.'
      },
      {
        id: 'santorini',
        name: 'Santorini',
        country: 'Greece',
        continent: 'Europe',
        categories: ['Popular', 'Trending', 'Beaches', 'Cultural'],
        rating: 4.88,
        popularity: 96,
        featuredHero: false,
        hiddenGem: false,
        coords: [36.3932, 25.4615],
        budget: '$220 – $520 / day',
        bestTime: 'May–June & September–October',
        image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Sugar-white Cycladic cliff dwellings and cobalt domes perched high above a flooded volcanic caldera in the Aegean Sea.',
        attractions: ['Oia Caldera Rim', 'Fira-to-Oia Cliff Hike', 'Ancient Akrotiri', 'Red Beach & Ammoudi Bay'],
        bestPlaces: ['Imerovigli', 'Oia', 'Pyrgos Village', 'Megalochori'],
        hiddenGemSpot: 'Pyrgos Kallistis — a medieval hilltop village with 360-degree island views and quiet, vine-draped courtyard tavernas.',
        activities: ['Catamaran sunset sail inside the caldera', 'Assyrtiko volcanic wine tasting', 'Morning cliff walk from Fira to Oia'],
        tips: 'Stay in Imerovigli for uninterrupted caldera sunsets without the dense evening foot traffic of Oia.'
      },
      {
        id: 'venice',
        name: 'Venice',
        country: 'Italy',
        continent: 'Europe',
        categories: ['Popular', 'Cities', 'Cultural'],
        rating: 4.84,
        popularity: 94,
        featuredHero: false,
        hiddenGem: false,
        coords: [45.4408, 12.3155],
        budget: '$190 – $420 / day',
        bestTime: 'April–May & September–November',
        image: 'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1514890547357-a9ee288728e0?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'A floating Renaissance masterpiece of marble palazzos, arched stone bridges, and shimmering lagoon canals navigable solely by water and foot.',
        attractions: ['Piazza San Marco & Basilica', 'Rialto Bridge', 'Doge’s Palace', 'Burano’s Colorful Canals'],
        bestPlaces: ['Dorsoduro', 'Cannaregio', 'San Giorgio Maggiore', 'Burano Island'],
        hiddenGemSpot: 'Libreria Acqua Alta & Campo Santa Margherita — a bookshop stacked inside vintage gondolas and a lively local square.',
        activities: ['Private twilight boat ride along quiet back canals', 'Cicchetti & prosecco crawl in Cannaregio', 'Glassblowing studio visit in Murano'],
        tips: 'Step just two canals away from San Marco into Dorsoduro or Castello to discover silent, sunlit Venetian squares.'
      },
      {
        id: 'paris',
        name: 'Paris',
        country: 'France',
        continent: 'Europe',
        categories: ['Popular', 'Cities', 'Cultural'],
        rating: 4.91,
        popularity: 98,
        featuredHero: false,
        hiddenGem: false,
        coords: [48.8566, 2.3522],
        budget: '$210 – $460 / day',
        bestTime: 'April–June & September–October',
        image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Haussmannian limestone boulevards, world-defining art museums, candlelit corner bistros, and timeless Seine riverbanks.',
        attractions: ['The Louvre & Tuileries', 'Musée d’Orsay', 'Montmartre & Sacré-Cœur', 'Palais Royal Gardens'],
        bestPlaces: ['Le Marais', 'Saint-Germain-des-Prés', 'Canal Saint-Martin', 'Montmartre'],
        hiddenGemSpot: 'Musée de la Vie Romantique — a pastel garden villa in Pigalle serving rosewater cake beneath wisteria.',
        activities: ['Morning croissant & espresso on Place des Vosges', 'Sunset Seine river cruise', 'Private impressionist tour at Musée d’Orsay'],
        tips: 'Book Louvre and Musée d’Orsay timed entries three weeks ahead and choose the very first 9:00 AM slot.'
      },
      {
        id: 'dolomites',
        name: 'Dolomites',
        country: 'Italy',
        continent: 'Europe',
        categories: ['Trending', 'Mountains', 'Nature'],
        rating: 4.95,
        popularity: 92,
        featuredHero: false,
        hiddenGem: false,
        coords: [46.6103, 12.1678],
        budget: '$180 – $380 / day',
        bestTime: 'June–October & December–March',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Pale dolomitic limestone spires that ignite fiery pink at sunset, rising above emerald alpine meadows and Ladin mountain rifugios.',
        attractions: ['Seceda Ridgeline', 'Tre Cime di Lavaredo', 'Lago di Braies', 'Alpe di Siusi Meadow'],
        bestPlaces: ['Val Gardena', 'Cortina d’Ampezzo', 'Val di Funes', 'Alta Badia'],
        hiddenGemSpot: 'Lago di Sorapis — a milky-turquoise glacial lake cradled beneath a vertical amphitheater of rock.',
        activities: ['Sunset photography at Seceda', 'Hut-to-hut Alta Via 1 trekking', 'Rowing a wooden boat across Lago di Braies at dawn'],
        tips: 'Rent a car in Bolzano or Venice to reach high mountain passes like Passo Giau at sunrise.'
      },
      {
        id: 'norwegian-fjords',
        name: 'Norwegian Fjords',
        country: 'Norway',
        continent: 'Europe',
        categories: ['Popular', 'Nature', 'Mountains'],
        rating: 4.94,
        popularity: 91,
        featuredHero: false,
        hiddenGem: false,
        coords: [62.1049, 7.0748],
        budget: '$230 – $460 / day',
        bestTime: 'May to September',
        image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Deep sapphire glacial valleys carved between thousand-meter emerald cliffs, cascading waterfalls, and scenic hairpin mountain drives.',
        attractions: ['Geirangerfjord & Seven Sisters Falls', 'Nærøyfjord', 'Trollstigen Mountain Road', 'Preikestolen (Pulpit Rock)'],
        bestPlaces: ['Geiranger', 'Flåm & Aurlandsfjord', 'Loen', 'Ålesund'],
        hiddenGemSpot: 'Hjørundfjord — framed by the jagged Sunnmøre Alps and dotted with historic wooden fjord hotels.',
        activities: ['Silent electric fjord cruise', 'Sea kayaking beneath waterfall mist', 'Loen Skylift ascent to Mount Hoven'],
        tips: 'Combine the scenic Bergen Railway with the steep Flåm Railway for one of the world’s greatest train journeys.'
      },
      {
        id: 'rio-de-janeiro',
        name: 'Rio de Janeiro',
        country: 'Brazil',
        continent: 'America',
        categories: ['Popular', 'Trending', 'Beaches', 'Cities', 'Mountains'],
        rating: 4.88,
        popularity: 94,
        featuredHero: false,
        hiddenGem: false,
        coords: [-22.9068, -43.1729],
        budget: '$110 – $270 / day',
        bestTime: 'May to October',
        image: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1483729558449-99ef09a8c325?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Emerald granite peaks plunging directly into golden crescent beaches, samba-filled bohemian hills, and Atlantic rainforest.',
        attractions: ['Christ the Redeemer on Corcovado', 'Sugarloaf Mountain Cable Car', 'Ipanema & Arpoador Sunset', 'Tijuca National Park'],
        bestPlaces: ['Ipanema', 'Santa Teresa', 'Leblon', 'Urca'],
        hiddenGemSpot: 'Parque Lage — a grand historic mansion courtyard with palm trees framing Corcovado peak at the foot of Tijuca Forest.',
        activities: ['Sunset applause on Arpoador Rock', 'Hike Pedra Bonita above São Conrado', 'Live choro music in Santa Teresa'],
        tips: 'Ride the first morning cog train up Corcovado at 8:00 AM before coastal clouds gather around the summit.'
      },
      {
        id: 'cape-town',
        name: 'Cape Town',
        country: 'South Africa',
        continent: 'Africa',
        categories: ['Popular', 'Trending', 'Cities', 'Mountains', 'Beaches'],
        rating: 4.94,
        popularity: 95,
        featuredHero: false,
        hiddenGem: false,
        coords: [-33.9249, 18.4241],
        budget: '$130 – $320 / day',
        bestTime: 'November to April',
        image: 'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1400&q=80',
          'https://images.unsplash.com/photo-1576485290814-1c72aa4bbb8e?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Where flat-topped Table Mountain rises dramatically above Atlantic surf bays, botanical gardens, Cape Dutch vineyards, and penguin-dotted coves.',
        attractions: ['Table Mountain Aerial Cableway', 'Cape of Good Hope', 'Boulders Beach Penguins', 'Chapman’s Peak Drive'],
        bestPlaces: ['Camps Bay', 'Bo-Kaap', 'Constantia Wine Valley', 'Kirstenbosch Gardens'],
        hiddenGemSpot: 'Kloof Corner Ridge — a short 25-minute sunset climb offering arguably the finest view over Lion’s Head and the Twelve Apostles.',
        activities: ['Sunset picnic on Signal Hill', 'Wine tasting in Stellenbosch & Franschhoek', 'Kayak alongside dolphins off Sea Point'],
        tips: 'Ascend Table Mountain on the very first clear, windless morning of your trip—the famous "tablecloth" cloud can roll in quickly.'
      },
      {
        id: 'marrakech',
        name: 'Marrakech',
        country: 'Morocco',
        continent: 'Africa',
        categories: ['Popular', 'Cultural', 'Cities'],
        rating: 4.86,
        popularity: 92,
        featuredHero: false,
        hiddenGem: false,
        coords: [31.6295, -7.9811],
        budget: '$95 – $260 / day',
        bestTime: 'March–May & September–November',
        image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1400&q=80',
        gallery: [
          'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&w=1400&q=80'
        ],
        description: 'Terracotta medina walls concealing tranquil courtyard riads, cobalt Jardin Majorelle botanicals, cedarwood souks, and Atlas Mountain horizons.',
        attractions: ['Jardin Majorelle & YSL Museum', 'Bahia Palace', 'Ben Youssef Madrasa', 'Jemaa el-Fnaa'],
        bestPlaces: ['Medina Riads', 'Gueliz', 'Agafay Stone Desert', 'Ourika Valley'],
        hiddenGemSpot: 'Le Jardin Secret — a restored 19th-century Islamic palace courtyard with flowing water channels tucked quietly inside the bustling medina.',
        activities: ['Traditional hammam spa ritual', 'Sunset camel trek in the Agafay Desert', 'Moroccan tagine cooking workshop'],
        tips: 'Book a courtyard riad inside the northern medina near Dar El Bacha for quiet nights and easy walking access.'
      }
    ];

    const CURATED_DESTINATION_IDS = new Set(CURATED_DESTINATIONS.map(destination => destination.id));
    const SAVED_STORAGE_KEY = 'skyelite_saved';
    const USER_STORAGE_KEY = 'skyelite_user';
    const NIGHT_DESTINATION_IDS = new Set([
      'kyoto', 'tokyo', 'venice', 'paris', 'rio-de-janeiro', 'marrakech'
    ]);
    const AFTER_DARK_STORIES = {
      kyoto: 'Walk lantern-lit Pontocho and Gion after dusk, when the old streets settle into a softer rhythm.',
      tokyo: 'Watch Shibuya Crossing and the city skyline glow as the evening crowds fill the streets.',
      venice: 'Take a quiet vaporetto ride at blue hour while the Grand Canal catches the last city lights.',
      paris: 'Follow the Seine after sunset for illuminated bridges and the Eiffel Tower sparkling overhead.',
      'rio-de-janeiro': 'See the city lights ripple across Guanabara Bay from the Sugarloaf Mountain viewpoint.',
      marrakech: 'After sunset, Jemaa el-Fnaa fills with food stalls, music and warm lantern light.'
    };
    const GEORGIAN_DESTINATIONS = {
      bali: {
        name: 'ბალი', country: 'ინდონეზია', continent: 'აზია',
        budget: 'დღეში $95 – $240', bestTime: 'აპრილიდან ოქტომბრამდე (მშრალი და მზიანი სეზონი)',
        description: 'ვულკანურ ფერდობებზე ჩამოშვებული ზურმუხტისფერი ბრინჯის ტერასები, ინდოეთის ოკეანის კლდეები და საკმევლის სურნელით გაჟღენთილი ქვის ტაძრები ღმერთების კუნძულზე.',
        attractions: ['ულუვატუს კლდის ტაძარი', 'ტეგალალანგის ბრინჯის ტერასები', 'ნუსა პენიდას კელინგკინგის ყურე', 'წმინდა მაიმუნების ტყე'],
        bestPlaces: ['უბუდის მთიანეთი', 'ულუვატუს ნახევარკუნძული', 'სიდემენის ხეობა', 'ჩანგუს სანაპირო'],
        hiddenGemSpot: 'ტუკად ჩეპუნგის ჩანჩქერი — მიწისქვეშა კანიონში დამალული ჩანჩქერი, რომელსაც დილის მზის სხივები ანათებს.',
        activities: ['მზის ამოსვლისას ბატურის მთაზე ლაშქრობა', 'ბალინური განწმენდის რიტუალი ტირტა ემპულში', 'მანტა-სხივებთან სნორკელინგი ნუსა ლემბონგანის მახლობლად'],
        tips: 'მთიანეთის ტაძრების მოსანახულებლად კერძო მძღოლი იქირავეთ, ტეგალალანგს კი დილის 7:30-მდე ეწვიეთ.'
      },
      kyoto: {
        name: 'კიოტო', country: 'იაპონია', continent: 'აზია',
        budget: 'დღეში $140 – $310', bestTime: 'მარტი–მაისი (საკურა) და ოქტომბერი–ნოემბერი (შემოდგომის ფერები)',
        description: 'იაპონიის იმპერიული სული ინახავს ათასზე მეტ ხის სალოცავს, ზენის ბაღებს, ბამბუკის კორომებსა და კაისეკის მრავალსაუკუნოვან კულინარიულ ტრადიციას.',
        attractions: ['ფუშიმი ინარი ტაიშა', 'კინკაკუ-ჯის ოქროს პავილიონი', 'არაშიამას ბამბუკის კორომი', 'კიომიძუ-დერას ტაძარი'],
        bestPlaces: ['გიონ შირაკავა', 'ჰიგაშიიამას ქუჩები', 'ფილოსოფოსის ბილიკი', 'უჯის ჩაის უბანი'],
        hiddenGemSpot: 'ოტაგი ნენბუცუ-ჯი — ხავსით დაფარული მთის ტაძარი, რომელსაც ხელით გამოკვეთილი 1,200 მხიარული ქანდაკება იცავს.',
        activities: ['მატჩას პირადი ჩაის ცერემონია ხის მაჩიაში', 'საღამოს გასეირნება პონტოჩოს ფარნებიან ქუჩაზე', 'ერთდღიანი ვიზიტი უჯის მწვანე ჩაის მამულებში'],
        tips: 'ფუშიმი ინარის მთის ზედა ბილიკზე დილის 6 საათზე გაისეირნეთ, როცა ტორიის ალისფერი გვირაბები ჯერ კიდევ ცარიელია.',
        nightStory: 'დაბინდების შემდეგ გაისეირნეთ ფარნებით განათებულ პონტოჩოსა და გიონში, როცა ძველი ქუჩები მშვიდ რიტმს უბრუნდება.'
      },
      tokyo: {
        name: 'ტოკიო', country: 'იაპონია', continent: 'აზია',
        budget: 'დღეში $150 – $340', bestTime: 'მარტი–მაისი და სექტემბერი–ნოემბერი',
        description: 'ნეონის ცათამბჯენები, მიშლენის ვარსკვლავიანი რესტორნები, მეიჯის ტყიანი სალოცავები და ავანგარდული დიზაინის უბნები ერთ შთამბეჭდავ ქალაქში.',
        attractions: ['მეიჯი ჯინგუს სალოცავი', 'შიბუია სკაის ობსერვატორია', 'სენსო-ჯის ტაძარი ასაკუსაში', 'teamLab Planets'],
        bestPlaces: ['დაიკანიიამა და ნაკამეგურო', 'გინძა', 'შინჯუკუს ომოიდე იოკოჩო', 'ძველი იანაკა'],
        hiddenGemSpot: 'ტოდოროკის ხეობა — სამხრეთ ტოკიოში დამალული ტყიანი ხევი, ჟოლოსფერი ხიდითა და ჩანჩქერით.',
        activities: ['ომაკასეს სუშის დეგუსტაცია ტოიოსუში', 'არქიტექტურული გასეირნება ომოტესანდოში', 'ფუჯის მთის ხედები მზის ჩასვლისას შიბუია სკაიდან'],
        tips: 'ჩასვლამდე ტელეფონში ციფრული Suica დაამატეთ, რათა მატარებლით მგზავრობა მარტივად შეძლოთ.',
        nightStory: 'უყურეთ შიბუიას გადასასვლელსა და განათებულ ცათამბჯენებს, როცა საღამოს ხალხმრავლობა ქუჩებს ავსებს.'
      },
      maldives: {
        name: 'მალდივები', country: 'მალდივები', continent: 'აზია',
        budget: 'დღეში $380 – $1,200', bestTime: 'ნოემბრიდან აპრილამდე',
        description: 'ინდოეთის ოკეანეში გაფანტული 26 მარჯნის ატოლი, ფირუზისფერი რგოლებით, ბიოლუმინესცენტური სანაპიროებითა და წყალზე აშენებული ვილებით.',
        attractions: ['ბაას ატოლის იუნესკოს ბიოსფერო', 'ვაადჰუს ვარსკვლავებიანი ზღვა', 'არის ატოლის ვეშაპზვიგენების რიფები', 'პიკნიკი კერძო ქვიშიან კუნძულზე'],
        bestPlaces: ['ბაას ატოლი', 'ნუნუს ატოლი', 'სამხრეთ არის ატოლი', 'ჩრდილოეთ მალე'],
        hiddenGemSpot: 'ჰანიფარუს ყურე — ივნისიდან ნოემბრამდე აქ ასობით მანტა-სხივი წყალქვეშ შთამბეჭდავ მორევებს ქმნის.',
        activities: ['საზღვაო თვითმფრინავით მარჯნის ატოლებზე გადაფრენა', 'ღამის სნორკელინგი მანათობელ რიფებთან', 'ვახშამი კერძო მოქცევის ქვიშის ზოლზე'],
        tips: 'შეარჩიეთ კუნძული, სადაც ვილის კარიდან პირდაპირ სახლის რიფზე ჩახვალთ და სნორკელინგს ყოველდღე შეძლებთ.'
      },
      santorini: {
        name: 'სანტორინი', country: 'საბერძნეთი', continent: 'ევროპა',
        budget: 'დღეში $220 – $520', bestTime: 'მაისი–ივნისი და სექტემბერი–ოქტომბერი',
        description: 'თეთრი ციკლადური სახლები და ლურჯი გუმბათები ეგეოსის ზღვის დატბორილი ვულკანური კალდეირის თავზეა შეფენილი.',
        attractions: ['ოიას კალდეირის ბილიკი', 'ფირადან ოიამდე კლდის ბილიკი', 'ძველი აკროტირი', 'წითელი სანაპირო და ამუდის ყურე'],
        bestPlaces: ['იმეროვიგლი', 'ოია', 'პირგოსის სოფელი', 'მეგალოხორი'],
        hiddenGemSpot: 'პირგოს კალისტისი — შუა საუკუნეების სოფელი გორაკზე, კუნძულის 360-გრადუსიანი ხედებითა და ვაზით დაფარული ეზოებით.',
        activities: ['კატამარანით მზის ჩასვლის კრუიზი კალდეირაში', 'ასირტიკოს ვულკანური ღვინის დეგუსტაცია', 'დილის გასეირნება ფირადან ოიამდე'],
        tips: 'დარჩით იმეროვიგლიში, რომ კალდეირაზე მზის ჩასვლა ხალხის სიმრავლის გარეშე დატკბეთ.'
      },
      venice: {
        name: 'ვენეცია', country: 'იტალია', continent: 'ევროპა',
        budget: 'დღეში $190 – $420', bestTime: 'აპრილი–მაისი და სექტემბერი–ნოემბერი',
        description: 'მარმარილოს სასახლეები, ქვის თაღოვანი ხიდები და მოციმციმე ლაგუნის არხები ქმნის რენესანსის მცურავ შედევრს.',
        attractions: ['სან-მარკოს მოედანი და ბაზილიკა', 'რიალტოს ხიდი', 'დოჟების სასახლე', 'ფერადი ბურანოს არხები'],
        bestPlaces: ['დორსოდურო', 'კანარეჯო', 'სან-ჯორჯო-მაჯორე', 'კუნძული ბურანო'],
        hiddenGemSpot: 'Libreria Acqua Alta და კამპო სანტა-მარგერიტა — ძველ გონდოლებში მოწყობილი წიგნის მაღაზია და ცოცხალი ადგილობრივი მოედანი.',
        activities: ['მშვიდ არხებში ნავით გასეირნება ბინდზე', 'ჩიკეტის და პროსეკოს დაგემოვნება კანარეჯოში', 'მურანოს მინის სახელოსნოს მონახულება'],
        tips: 'სან-მარკოდან ორი არხით მოშორებით, დორსოდუროსა და კასტელოში, წყნარ ვენეციურ მოედნებს აღმოაჩენთ.',
        nightStory: 'ბინდზე მშვიდი ვაპორეტოთი გაისეირნეთ, როცა დიდი არხი ქალაქის ბოლო განათებებს ირეკლავს.'
      },
      paris: {
        name: 'პარიზი', country: 'საფრანგეთი', continent: 'ევროპა',
        budget: 'დღეში $210 – $460', bestTime: 'აპრილი–ივნისი და სექტემბერი–ოქტომბერი',
        description: 'ჰაუსმანის კირქვის ბულვარები, მსოფლიო დონის მუზეუმები, სანთლებით განათებული ბისტროები და სენის მარადიული სანაპიროები.',
        attractions: ['ლუვრი და ტუილრის ბაღი', 'ორსეს მუზეუმი', 'მონმარტრი და საკრე-კიორი', 'პალე-როიალის ბაღები'],
        bestPlaces: ['ლე მარე', 'სენ-ჟერმენ-დე-პრე', 'სენ-მარტენის არხი', 'მონმარტრი'],
        hiddenGemSpot: 'რომანტიკული ცხოვრების მუზეუმი — პიგალის პასტელური ბაღის ვილა, სადაც ვისტერიების ქვეშ ვარდის წყლის ნამცხვარს მიირთმევენ.',
        activities: ['დილის კრუასანი და ესპრესო ვოჟის მოედანზე', 'მზის ჩასვლისას კრუიზი სენაზე', 'იმპრესიონისტების პირადი ტური ორსეს მუზეუმში'],
        tips: 'ლუვრისა და ორსეს მუზეუმის ბილეთები სამი კვირით ადრე დაჯავშნეთ და დილის პირველ, 9 საათის სესიას მიანიჭეთ უპირატესობა.',
        nightStory: 'მზის ჩასვლის შემდეგ სენას გაჰყევით, განათებული ხიდებითა და ციმციმა ეიფელის კოშკით დატკბით.'
      },
      dolomites: {
        name: 'დოლომიტები', country: 'იტალია', continent: 'ევროპა',
        budget: 'დღეში $180 – $380', bestTime: 'ივნისი–ოქტომბერი და დეკემბერი–მარტი',
        description: 'ღამით ვარდისფრად აელვარებული ფერმკრთალი კირქვის მწვერვალები ზურმუხტისფერ ალპურ მდელოებსა და ლადინურ მთის თავშესაფრებს გადმოჰყურებს.',
        attractions: ['სეცედას ქედი', 'ლავარედოს სამი მწვერვალი', 'ბრაიესის ტბა', 'სიუსის ალპური მდელო'],
        bestPlaces: ['ვალ გარდენა', 'კორტინა დ’ამპეცო', 'ვალ დი ფუნესი', 'ალტა ბადია'],
        hiddenGemSpot: 'სორაპისის ტბა — რძისფერი ფირუზისფერი მყინვარული ტბა, კლდეების ვერტიკალურ ამფითეატრში მოქცეული.',
        activities: ['მზის ჩასვლის ფოტოგრაფია სეცედაზე', 'ალტა-ვიას ბილიკზე თავშესაფრიდან თავშესაფრამდე ლაშქრობა', 'ბრაიესის ტბაზე ხის ნავით გასეირნება განთიადზე'],
        tips: 'დაიქირავეთ მანქანა ბოლცანოში ან ვენეციაში, რათა მზის ამოსვლისას ისეთ მაღალ უღელტეხილებს მიაღწიოთ, როგორიც პასო ჯაუა.'
      },
      'norwegian-fjords': {
        name: 'ნორვეგიის ფიორდები', country: 'ნორვეგია', continent: 'ევროპა',
        budget: 'დღეში $230 – $460', bestTime: 'მაისიდან სექტემბრამდე',
        description: 'ღრმა საფირონისფერი მყინვარული ხეობები ათასმეტრიან მწვანე კლდეებს, ჩანჩქერებსა და მთის მიხვეულ-მოხვეულ გზებს შორის იშლება.',
        attractions: ['გეირანგერფიორდი და შვიდი დის ჩანჩქერი', 'ნეროიფიორდი', 'ტროლსტიგენის მთის გზა', 'პრეკესტულენი (ამბიონის კლდე)'],
        bestPlaces: ['გეირანგერი', 'ფლომი და აურლანდსფიორდი', 'ლუნი', 'ოლესუნი'],
        hiddenGemSpot: 'ჰიორუნდფიორდი — სუნმიორეს ალპების წვეტიანი მწვერვალებით მოქცეული და ისტორიული ხის სასტუმროებით გაფორმებული ფიორდი.',
        activities: ['მშვიდი ელექტრო კრუიზი ფიორდში', 'ზღვის კაიაკით გასეირნება ჩანჩქერის ნისლში', 'ლუნის საბაგიროთი ჰოვენის მთაზე ასვლა'],
        tips: 'შეუთავსეთ ბერგენის რკინიგზა და ციცაბო ფლომის რკინიგზა — მატარებლით მგზავრობის ერთ-ერთი ულამაზესი მარშრუტი.',
        nightStory: 'ნორვეგიის იუნესკოს ფიორდებში მზის ჩასვლისას ნავით გაცურეთ და კლდეებზე დაშვებული ჩანჩქერები იხილეთ.'
      },
      'rio-de-janeiro': {
        name: 'რიო-დე-ჟანეირო', country: 'ბრაზილია', continent: 'ამერიკა',
        budget: 'დღეში $110 – $270', bestTime: 'მაისიდან ოქტომბრამდე',
        description: 'ზურმუხტისფერი გრანიტის მწვერვალები ოქროსფერ სანაპიროებს ეშვება, ხოლო ბოჰემურ ბორცვებზე სამბა და ატლანტიკური ტყე გელოდებათ.',
        attractions: ['ქრისტე მხსნელი კორკოვადოზე', 'შაქრისთავის საბაგირო', 'იპანემა და არპოადორის მზის ჩასვლა', 'ტიჟუკას ეროვნული პარკი'],
        bestPlaces: ['იპანემა', 'სანტა-ტერეზა', 'ლებლონი', 'ურკა'],
        hiddenGemSpot: 'პარკე ლაჟი — ისტორიული სასახლის ეზო პალმებით, საიდანაც ტიჟუკას ტყის ძირში კორკოვადოს მწვერვალი მოჩანს.',
        activities: ['მზის ჩასვლისას არპოადორის კლდეზე ტაშის დაკვრა', 'პედრა ბონიტაზე ლაშქრობა სან-კონსრადუს ზემოთ', 'ცოცხალი შოროს მუსიკა სანტა-ტერეზაში'],
        tips: 'კორკოვადოზე პირველი დილის მატარებლით, 8 საათზე ავიდეთ — მოგვიანებით სანაპიროს ღრუბლები მწვერვალს ხშირად ფარავს.',
        nightStory: 'შაქრისთავის მთის ხედიდან დააკვირდით, როგორ ირეკლება ქალაქის განათება გუანაბარას ყურეში.'
      },
      'cape-town': {
        name: 'კეიპტაუნი', country: 'სამხრეთ აფრიკა', continent: 'აფრიკა',
        budget: 'დღეში $130 – $320', bestTime: 'ნოემბრიდან აპრილამდე',
        description: 'მაგიდის მთა ატლანტიკის ტალღებს, ბოტანიკურ ბაღებს, კეიპ-ჰოლანდიურ ვენახებსა და პინგვინებით სავსე ყურეებს გადმოჰყურებს.',
        attractions: ['მაგიდის მთის საბაგირო', 'კეთილი იმედის კონცხი', 'ბოულდერსის სანაპიროს პინგვინები', 'ჩეპმენს-პიკის გზა'],
        bestPlaces: ['კემპს-ბეი', 'ბო-კააპი', 'კონსტანციის ღვინის ხეობა', 'კირსტენბოშის ბაღები'],
        hiddenGemSpot: 'კლუფ-კორნერის ქედი — 25-წუთიანი მზის ჩასვლის ბილიკი, საიდანაც ლაიონს-ჰედისა და თორმეტი მოციქულის საუკეთესო ხედი იშლება.',
        activities: ['მზის ჩასვლისას პიკნიკი სიგნალ-ჰილზე', 'ღვინის დეგუსტაცია სტელენბოშსა და ფრანშჰუკში', 'ზღვის კაიაკით დელფინებთან გასეირნება'],
        tips: 'მაგიდის მთაზე ასასვლელად მოგზაურობის პირველივე უქარო და ნათელი დილა შეარჩიეთ — ღრუბლები სწრაფად შეიძლება ჩამოწვეს.'
      },
      marrakech: {
        name: 'მარაკეში', country: 'მაროკო', continent: 'აფრიკა',
        budget: 'დღეში $95 – $260', bestTime: 'მარტი–მაისი და სექტემბერი–ნოემბერი',
        description: 'თიხისფერი მედინის კედლებს მიღმა მშვიდი რიადები იმალება; კობალტისფერი ჟარდენ მაჟორელი, კედრის ბაზრები და ატლასის მთები ქალაქის იერს ავსებს.',
        attractions: ['ჟარდენ მაჟორელი და ივ სენ-ლორანის მუზეუმი', 'ბაჰიას სასახლე', 'ბენ იუსეფის მედრესე', 'ჯემა ელ-ფნაას მოედანი'],
        bestPlaces: ['მედინის რიადები', 'გელიზი', 'აგაფაის ქვის უდაბნო', 'ურიკას ხეობა'],
        hiddenGemSpot: 'ლე ჟარდენ სეკრე — მე-19 საუკუნის აღდგენილი ისლამური სასახლის ეზო, წყლის არხებით, ხმაურიანი მედინის შუაგულში.',
        activities: ['ტრადიციული ჰამამის რიტუალი', 'მზის ჩასვლისას აქლემით გასეირნება აგაფაის უდაბნოში', 'მაროკოული ტაჟინის მომზადების გაკვეთილი'],
        tips: 'მშვიდი ღამეებისა და ფეხით გადაადგილებისთვის ჩრდილოეთ მედინაში, დარ ელ-ბაჩასთან ახლოს, ეზოიანი რიადი დაჯავშნეთ.',
        nightStory: 'მზის ჩასვლის შემდეგ ჯემა ელ-ფნაა საჭმლის დახლებით, მუსიკითა და თბილი ფარნების შუქით ივსება.'
      }
    };
    const DESTINATIONS = CURATED_DESTINATIONS.map(destination => {
      const afterDark = NIGHT_DESTINATION_IDS.has(destination.id);
      return {
        ...destination,
        timeOfDay: afterDark ? 'after-dark' : 'daylight',
        nightStory: AFTER_DARK_STORIES[destination.id] || '',
        hiddenGem: afterDark,
        categories: afterDark ? [...destination.categories, 'After Dark'] : destination.categories
      };
    });

    function localizeDestination(destination) {
      if (currentLocale === 'en') return destination;
      return { ...destination, ...GEORGIAN_DESTINATIONS[destination.id] };
    }

