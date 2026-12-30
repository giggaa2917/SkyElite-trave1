tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Noto Sans Georgian"', '"Plus Jakarta Sans"', 'sans-serif'],
            serif: ['"Cormorant Garamond"', 'serif'],
          },
          colors: {
            ocean: {
              950: '#041019',
              900: '#071926',
              800: '#0b2538',
            },
            turquoise: {
              300: '#67e8f9',
              400: '#22d3ee',
              500: '#06b6d4',
            },
            forest: {
              700: '#14453d',
              800: '#0d312b',
            }
          }
        }
      }
    };

    const KA_TO_EN = {
      'SkyElite — მოგზაურობა, რომელიც გახსოვს': 'SkyElite: Journeys worth remembering',
      'დანიშნულებები | SkyElite': 'Destinations | SkyElite',
      'დანიშნულების დეტალები | SkyElite': 'Destination details | SkyElite',
      'გამოცდილებები | SkyElite': 'Experiences | SkyElite',
      'ჩვენ შესახებ | SkyElite': 'About | SkyElite',
      'კონტაქტი | SkyElite': 'Contact | SkyElite',
      'მოგზაურობა, რომელიც გახსოვს': 'Journeys worth remembering',
      'SkyElite • კურირებული ჰორიზონტები': 'SkyElite • Curated horizons',
      'SkyElite-ის წევრობის ბარათი': 'SkyElite membership',
      '© 2026 SkyElite. ყველა უფლება დაცულია.': '© 2026 SkyElite. All rights reserved.',
      '12 კურირებული მიმართულება • 6 ღამის მარშრუტი': '12 curated destinations • 6 after-dark routes',
      'ავტორიზაცია დემონსტრაციისთვის ბრაუზერში ლოკალურად მოქმედებს. რეალური ელფოსტა ან პაროლი არ მოწმდება; ფორმატის შემოწმების შემდეგ მონაცემები მიიღება.': 'This is a local demo. Email addresses and passwords are not verified; any credentials that pass format checks are accepted.',
      'SkyElite ჟურნალი': 'The SkyElite journal',
      'ადგილები': 'Places',
      'ავტორიზაცია დემონსტრაციისთვის ბრაუზერში ლოკალურად მოქმედებს.': 'Demo only: credentials are not verified; any correctly formatted email and password is accepted.',
      'აზია': 'Asia',
      'აზია და ინდოეთის ოკეანე': 'Asia & the Indian Ocean',
      'ალპური ქრონიკები • 6 წუთი': 'Alpine journal • 6 min read',
      'ამერიკა': 'The Americas',
      'ანგარიშის შექმნა': 'Create account',
      'აფრიკა': 'Africa',
      'აფრიკა და საფარი': 'Africa & safari',
      'აღმოაჩინე ადგილები': 'Explore destinations',
      'აღმოაჩინე დანიშნულებები': 'Find your next destination',
      'აღმოსაჩენი თავი': 'Chapters to explore',
      'ბუნება': 'Nature',
      'გადადი პოპულარული ადგილების მიღმა — მშვიდი უბეები, ადგილობრივი რესტორნები და მზის ამოსვლის ხედები გელოდებათ.': 'Go beyond the familiar: quiet coves, local tables and sunrise viewpoints.',
      'გამჭვირვალე დღიური ბიუჯეტი': 'Clear daily budgets',
      'გეირანგერფიორდის მშრალი სიჩუმე': 'The stillness of Geirangerfjord',
      'გლობალური კოლექცია': 'A considered collection',
      'დაგეგმეთ თავდაჯერებულად რეალური, დანიშნულების მიხედვით მორგებული ყოველდღიური ხარჯებით.': 'Plan confidently with destination-specific daily budget guidance.',
      'დაგეგმოთ ერთად': 'Let’s plan together',
      'დაგვიკავშირდი': 'Get in touch',
      'დალაგება: ანბანურად': 'Sort: A–Z',
      'დალაგება: პოპულარობით': 'Sort: Most popular',
      'დალაგება: რეიტინგით': 'Sort: Highest rated',
      'დანიშნულებები': 'Destinations',
      'დილა დოლომიტის კირქვის მწვერვალებზე': 'Morning among the limestone peaks of the Dolomites',
      'დოლომიტების გზამკვლევი': 'Dolomites field guide',
      'ევროპა': 'Europe',
      'ევროპული ალპები და სანაპიროები': 'European Alps & coastlines',
      'ელფოსტა': 'Email',
      'ელფოსტა პასუხისთვის': 'Email for your reply',
      'ელფოსტის მისამართი': 'Email address',
      'ენის არჩევა': 'Choose language',
      'ზუსტი სეზონური ცნობები': 'Seasonal guidance',
      'თბილისი, საქართველო': 'Tbilisi, Georgia',
      'ინტერფეისის დემო რეჟიმი:': 'Demo mode:',
      'იპოვე ადგილი განწყობის ან სახელის მიხედვით.': 'Search by place or travel mood.',
      'ისტორიები': 'Stories',
      'იცოდეთ იდეალური თვეები ციური ალპური ცის, მშვიდი ლაგუნებისა და ალუბლის ყვავილობისთვის.': 'Find the best months for clear alpine skies, quiet lagoons and cherry blossoms.',
      'კეთილი იყოს თქვენი დაბრუნება': 'Welcome back',
      'კონსიერჟის სერვისი': 'Travel concierge',
      'კონტაქტი': 'Contact',
      'კონფიდენციალურობა': 'Privacy',
      'კულტურული': 'Cultural',
      'კურირებული ადგილები, ოქროსფერი დღეები და ქალაქები, რომლებიც მზის ჩასვლის შემდეგ იღვიძებს.': 'Thoughtfully chosen places, golden days and cities that come alive after sunset.',
      'კურირებული ადგილი': 'Curated destination',
      'მარშრუტი დაბინდების შემდეგ': 'After-dark journeys',
      'მოვლილი ბაღები და ფარნებით განათებული ხეები ქალაქის გაღვიძებამდე.': 'Quiet gardens and lantern-lit lanes before the city wakes.',
      'მთავარი': 'Home',
      'მთები': 'Mountains',
      'მოგვიყევი შენი გეგმის შესახებ': 'Tell us about your trip',
      'მოგვწერე': 'Send an enquiry',
      'მოგვწერე დანიშნულებაზე, სეზონზე ან მოგზაურობის იდეაზე. გიპასუხებთ პირადად და დაგეხმარებით შემდეგი ნაბიჯის დაგეგმვაში.': 'Tell us where you want to go, when you want to travel or what you are dreaming about. We’ll help you plan the next step.',
      'მოგზაურებისთვის, რომლებიც ჩვეულებრივ მარშრუტს არ დათანხმდებიან.': 'For travelers who want more than the usual route.',
      'მოგზაურობა,': 'Travel,',
      'მოგზაურობის დაგეგმვა მსოფლიოს მასშტაბით': 'Thoughtful travel planning, wherever you’re headed',
      'მომსახურების პირობები': 'Terms of service',
      'მოძებნე დანიშნულება': 'Search destinations',
      'დაგეგმე მოგზაურობა': 'Plan a trip',
      'შემოთავაზებული მიმართულებები': 'Suggested destinations',
      'ძიების გასუფთავება': 'Clear search',
      'სამოგზაურო პროფილი': 'Traveler profile',
      'წევრის სივრცე': 'Member area',
      'მიმართულების ნახვა': 'View destination',
      'მყუდრო კულტურა': 'Quiet culture',
      'ნავიგაცია': 'Explore',
      'ნახე ღამის მხარე': 'Explore after dark',
      'ნორვეგიის იუნესკოს წყლებზე ათასმეტრიან ჩანჩქერებთან მიცურვა.': 'Sail past towering waterfalls on Norway’s UNESCO-listed fjords.',
      'პაროლი': 'Password',
      'პლაჟები': 'Beaches',
      'პოპულარული': 'Popular',
      'რატომ SkyElite': 'Why SkyElite',
      'რეგიონები': 'Regions',
      'რედაქციული სამოგზაურო გზამკვლევი 12 განსაკუთრებული მიმართულებით — დღის სინათლიდან ქალაქის ღამის რიტმამდე.': 'A travel journal of 12 remarkable destinations, from first light to city nights.',
      'რედაქციული სტანდარტები': 'Editorial standards',
      'რეპორტაჟები, მშვიდი მოგზაურობის მარშრუტები და ვიზუალური ესეები ჩვენი კორესპონდენტებიდან.': 'Field notes, slower itineraries and visual stories from the road.',
      'როგორ აქცევს მზის ამოსვლა ჩრდილოეთ იტალიის კირქვის მწვერვალებს ევროპის ყველაზე დრამატულ მთის სცენად.': 'How sunrise turns the limestone peaks of northern Italy into a dramatic alpine stage.',
      'რომელიც გრჩება.': 'that stays with you.',
      'რჩეული მიმართულებები': 'Selected destinations',
      'სად გინდა წასვლა?': 'Where to next?',
      'სად წავიდეთ?': 'Where shall we go?',
      'საიდუმლო ადგილები': 'Hidden places',
      'სამოგზაურო ისტორიები': 'Stories from the road',
      'სრული სახელი': 'Full name',
      'ტრენდული': 'Trending',
      'ფარნებით განათებული შესახვევებიდან, ზღვისპირა მზის ჩასვლებამდე — ექვსი მიმართულება საღამოს სხვა ხასიათს იძენს.': 'From lantern-lit lanes to glowing waterfronts, six places take on a different mood after sunset.',
      'ფილტრების გაწმენდა': 'Clear filters',
      'ფილტრი გაუკეთე კონტინენტებს, ლანდშაფტებს და სამოგზაურო სტილებს — ან მოძებნე ქალაქის, ქვეყნის ან გამოცდილების მიხედვით.': 'Browse by region, landscape or travel style—or search by place, country or experience.',
      'ფორმა გახსნის შენს ელფოსტის აპს გასაგზავნი წერილის მზა მონახაზით.': 'This form opens your email app with a ready-to-send draft.',
      'ფუშიმი ინარის დილა კიოტოში': 'A quiet morning at Fushimi Inari, Kyoto',
      'ქალაქები': 'Cities',
      'ქალაქები, რომლებიც ღამით იღვიძებს': 'Cities that come alive after dark',
      'ღამის მიმართულება': 'After-dark destination',
      'ღამის მხარე': 'After dark',
      'ყველა ადგილი': 'View all places',
      'ყველა დანიშნულება': 'All destinations',
      'ყველა დანიშნულება მოწმდება ვიზუალური გამორჩეულობის, კულტურული სიღრმისა და დაუვიწყარობის მიხედვით.': 'Every selection is chosen for visual character, cultural depth and a sense of discovery.',
      'ყველა რეგიონი': 'All regions',
      'ყველა სტილი': 'All styles',
      'ყველა ქვეყანა': 'All countries',
      'შედით, რათა შენახული ადგილები და მარშრუტები შეინახოთ.': 'Sign in to keep your saved places and routes together.',
      'შენი სახელი': 'Your name',
      'შენი შემდეგი ამბავი აქ იწყება.': 'Your next story starts here.',
      'შენი შემდეგი გაჩერება': 'Your next stop',
      'შესატყვისი დანიშნულება ვერ მოიძებნა': 'No matching destinations found',
      'აირჩიეთ მიმართულება დეტალების სანახავად.': 'Choose a destination to view its details.',
      'შესვლა': 'Sign in',
      'ჩვენ რეზერვაციების ხმაურს ედიტორიული სიცხადით ვცვლით — ლოკალური ცოდნა, სეზონური პერიოდები და რეალური ბიუჯეტები ერთ მინისებრ ინტერფეისშია გაერთიანებული.': 'Local knowledge, seasonal insight and clear budget guidance—without the booking-site noise.',
      'ჩვენ შესახებ': 'About',
      'ჩრდილოეთის წყლები': 'Northern waters',
      'ცადეთ ძიების ტერმინის გასუფთავება ან სხვა კონტინენტის/კატეგორიის არჩევა.': 'Try a different search, region or travel style.',
      'ხელით შერჩეული ადგილი': 'Handpicked places',
      'ხელით შერჩეული არქიტექტურული და ბუნებრივი სიმბოლოები': 'Landmarks and landscapes, carefully selected',
      'საიდუმლო კუთხეები': 'Hidden Gems',
      'მოგზაურის ბარათის შექმნა': 'Create your traveler profile',
      'დემო ანგარიშის შექმნა': 'Create demo account',
      'შეუერთდით SkyElite-ს და დააარქივეთ დანიშნულებები.': 'Join SkyElite and keep your destinations in one place.',
      'შედით, რათა შენახული დანიშნულებები და მარშრუტები სინქრონიზდეს.': 'Sign in to sync your saved destinations and routes.',
      'შესვლა SkyElite-ში': 'Sign in to SkyElite',
      'მოძიებაზე დაბრუნება': 'Back to destinations',
      'შენახულია': 'Saved',
      'დანიშნულების შენახვა': 'Save destination',
      'შეფასება': 'rating',
      'საუკეთესო პერიოდი': 'Best time to visit',
      'საშუალო მოგზაურობის ბიუჯეტი': 'Average daily budget',
      'კოორდინატები': 'Coordinates',
      'საიდუმლო კუთხე': 'Hidden gem',
      'SkyElite-ის რჩევა': 'SkyElite tip',
      'ფოტოგალერეა': 'Photo gallery',
      'დააწკაპუნეთ ფოტოზე, რომ მთავარი საჩვენებელი შეცვალოს.': 'Select a photo to update the featured image.',
      'მთავარი ღირსშესანიშნაობები': 'Must-see highlights',
      'საუკეთესო ადგილები': 'Best areas to explore',
      'ადგილობრივი გამოცდილება': 'Local experiences',
      'მეტი განსაკუთრებული ადგილი:': 'More remarkable places in:',
      'გთხოვთ, შეავსოთ ყველა ველი და მიუთითოთ სწორი ელფოსტა.': 'Please complete every field and enter a valid email address.',
      'სამოგზაურო მოთხოვნა': 'Travel enquiry',
      'სახელი': 'Name',
      'ელფოსტა პასუხისთვის': 'Reply email',
      'ტელეფონი': 'Phone',
      'ტელეფონი (არასავალდებულო)': 'Phone (optional)',
      'ელფოსტის აპი გაიხსნება წერილის მზა მონახაზით.': 'Your email app will open with a ready-to-send draft.',
      'გთხოვთ, შეიყვანოთ სახელი.': 'Please enter your name.',
      'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.': 'Name must be at least 2 characters.',
      'გთხოვთ, მიუთითოთ ელფოსტის მისამართი.': 'Please enter your email address.',
      'ტელეფონის ნომერი უნდა შეიცავდეს 7-დან 15 ციფრამდე.': 'Phone number must contain 7 to 15 digits.',
      'გთხოვთ, შეიყვანოთ შეტყობინება.': 'Please enter a message.',
      'შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს.': 'Message must be at least 10 characters.',
      'გთხოვთ, შეასწოროთ მონიშნული ველები.': 'Please correct the highlighted fields.',
      'მოგზაურის ბარათი': 'Traveler profile',
      'გთხოვთ, შეიყვანოთ თქვენი სახელი.': 'Please enter your name.',
      'სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.': 'Name must be at least 2 characters.',
      'სახელი უნდა შეიცავდეს მხოლოდ ასოებს, გამოტოვებებს, დეფისს ან აპოსტროფს.': 'Name can contain letters, spaces, hyphens, or apostrophes only.',
      'გთხოვთ, შეიყვანოთ ელფოსტის მისამართი.': 'Please enter your email address.',
      'ელფოსტა არ უნდა შეიცავდეს გამოტოვებებს.': 'Email address cannot contain spaces.',
      'ელფოსტას აკლია @ ნიშანი. მაგალითი: name@gmail.com.': 'Email is missing @. Example: name@gmail.com.',
      'შეიყვანეთ ერთი სახელი @-მდე. მაგალითი: name@gmail.com.': 'Enter one email name before @. Example: name@gmail.com.',
      '@-ის შემდეგ მიუთითეთ სრული დომენი, მაგალითად gmail.com.': 'After @, enter a complete domain such as gmail.com.',
      'ელფოსტის ფორმატი უნდა იყოს name@gmail.com-ის მსგავსი.': 'Email must use a format like name@gmail.com.',
      'გთხოვთ, შეიყვანოთ პაროლი.': 'Please enter your password.',
      'პაროლი ძალიან მოკლეა. გამოიყენეთ მინიმუმ 6 სიმბოლო.': 'Password is too short. Use at least 6 characters.',
      'მინიმუმ 6 სიმბოლო': 'At least 6 characters',
      'ღია თემის ჩართვა': 'Switch to light mode',
      'მუქი თემის ჩართვა': 'Switch to dark mode',
      'თემის შეცვლა': 'Toggle theme',
      'მენიუს დახურვა': 'Close menu',
      'შენახვა': 'Save',
      'მეტი განსაკუთრებული ადგილი': 'More remarkable places',
      'გამარჯობა': 'Hello',
      'გასვლა': 'Sign out'
    };

    Object.assign(KA_TO_EN, {
      'SkyElite-ში შესვლა': 'Sign in to SkyElite',
      'შენახული ადგილები': 'Saved places',
      'მაგ. Kyoto, Italy...': 'e.g. Kyoto, Italy...',
      'მოძებნე Kyoto, Paris, Bali, ღამის მხარე...': 'Search Kyoto, Paris, Bali, after dark...',
      'მოგზაურობის იდეა, თარიღები ან უბრალოდ გამარჯობა...': 'Travel ideas, dates or just say hello...',
      'ნინო ბერიძე': 'Elena Rostova',
      'მოდალის დახურვა': 'Close modal',
      'პაროლის ხილვადობის შეცვლა': 'Toggle password visibility',
      'კურირებული მიმართულებები': 'Curated destinations',
      'მენიუს გახსნა': 'Open menu',
      'მოგვწერე ელფოსტაზე': 'Email SkyElite',
      'ღამის მიმართულებები': 'After-dark destinations',
      'შემდეგი ადგილები': 'Next places',
      'შემდეგი მიმართულებები': 'Next destinations',
      'შემდეგი ღამის მიმართულებები': 'Next after-dark destinations',
      'ძიება': 'Search',
      'წინა ადგილები': 'Previous places',
      'წინა მიმართულებები': 'Previous destinations',
      'წინა ღამის მიმართულებები': 'Previous after-dark destinations',
      'დოლომიტის ოქროს საათი': 'Dolomites Golden Hour',
      'კიოტოს ტორიის კარიბჭე': 'Kyoto Torii Gates',
      'ნორვეგიის ფიორდები': 'Norwegian Fjords'
    });

    const EN_TO_KA = Object.fromEntries(Object.entries(KA_TO_EN).map(([ka, en]) => [en, ka]));
    let currentLocale = localStorage.getItem('skyelite_locale') === 'en' ? 'en' : 'ka';
    let currentTheme = localStorage.getItem('skyelite_theme') === 'light' ? 'light' : 'dark';

    function translate(value) {
      const translations = currentLocale === 'en' ? KA_TO_EN : EN_TO_KA;
      return translations[value] || value;
    }

    function translateTextTree(root) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        const value = node.nodeValue;
        const trimmed = value.trim();
        if (!trimmed) continue;
        const translated = translate(trimmed);
        if (translated !== trimmed) {
          const leading = value.match(/^\s*/)[0];
          const trailing = value.match(/\s*$/)[0];
          node.nodeValue = `${leading}${translated}${trailing}`;
        }
      }
    }

    function translateAttributes(root) {
      const attributeNames = ['alt', 'aria-label', 'placeholder', 'title'];
      root.querySelectorAll(attributeNames.map(name => `[${name}]`).join(',')).forEach(element => {
        attributeNames.forEach(name => {
          if (element.hasAttribute(name)) element.setAttribute(name, translate(element.getAttribute(name)));
        });
      });
    }

    function applyTheme() {
      document.documentElement.dataset.theme = currentTheme;
      const button = document.getElementById('theme-toggle');
      if (!button) return;
      button.innerHTML = `<i data-lucide="${currentTheme === 'dark' ? 'sun' : 'moon'}" class="w-4 h-4"></i>`;
      button.setAttribute('aria-label', currentTheme === 'dark' ? translate('ღია თემის ჩართვა') : translate('მუქი თემის ჩართვა'));
      button.title = button.getAttribute('aria-label');
      lucide.createIcons();
    }

    function updateLanguageSwitch() {
      const languageSwitch = document.getElementById('language-switch');
      if (!languageSwitch) return;
      languageSwitch.classList.toggle('is-en', currentLocale === 'en');
      languageSwitch.querySelectorAll('[data-language]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.language === currentLocale));
      });
    }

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

    // State Management
    let state = {
      search: '',
      continent: 'ALL',
      country: 'ALL',
      category: 'ALL',
      sort: 'popular',
      onlySaved: false,
      savedIds: JSON.parse(localStorage.getItem(SAVED_STORAGE_KEY) || localStorage.getItem('travly_saved') || '[]')
        .filter(id => CURATED_DESTINATION_IDS.has(id)),
      user: JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || localStorage.getItem('travly_user') || 'null'),
      authMode: 'login',
      detailId: null
    };


    // Initialize Application
    document.addEventListener('DOMContentLoaded', () => {
      document.documentElement.lang = currentLocale;
      document.title = translate(document.title);
      translateTextTree(document.body);
      translateAttributes(document.body);
      updateLanguageSwitch();
      applyTheme();

      const pageQuery = new URLSearchParams(window.location.search);
      if (document.body.dataset.page === 'destinations') {
        const continent = pageQuery.get('continent');
        const category = pageQuery.get('category');
        if (['Asia', 'Europe', 'America', 'Africa'].includes(continent)) state.continent = continent;
        if (['Popular', 'Trending', 'After Dark', 'Nature', 'Beaches', 'Mountains', 'Cities', 'Cultural'].includes(category)) {
          state.category = category;
        }
      }

      populateCountryDropdown();
      renderHeroCards();
      renderExplorer();
      if (state.continent !== 'ALL') {
        const continentButton = document.querySelector(`.continent-pill[data-continent="${state.continent}"]`);
        if (continentButton) updatePillStyles('.continent-pill', continentButton, 'bg-white text-ocean-950 font-semibold', 'bg-white/10 text-white/80 font-medium');
      }
      if (state.category !== 'ALL') {
        const categoryButton = document.querySelector(`.category-pill[data-category="${state.category}"]`);
        if (categoryButton) updatePillStyles('.category-pill', categoryButton, 'bg-turquoise-400/25 border-turquoise-300/60 text-white', 'bg-white/5 border-white/15 text-white/75');
      }

      if (document.body.dataset.page === 'destination-details') {
        const destinationId = pageQuery.get('id');
        if (destinationId) openDestinationById(destinationId);
        else showDestinationUnavailable();
      }

      setupScrollAnimations();
      setupCursorGlow();
      updateSavedBadge();
      updateAuthUI();
      lucide.createIcons();

      document.querySelectorAll('[data-language]').forEach(button => {
        button.addEventListener('click', () => setLanguage(button.dataset.language));
      });
      document.getElementById('theme-toggle').addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        localStorage.setItem('skyelite_theme', currentTheme);
        applyTheme();
      });

      // Hide preloader gracefully
      setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
          preloader.classList.add('opacity-0');
          setTimeout(() => preloader.remove(), 700);
        }
      }, 450);

      // Event Listeners for Filters
      const searchInput = document.getElementById('search-input');
      if (searchInput) {
        searchInput.addEventListener('input', (e) => {
          state.search = e.target.value.trim();
          document.getElementById('clear-search-btn').classList.toggle('hidden', !state.search);
          renderExplorer(true);
        });
        bindSearchSuggestions('search-input', 'search-suggestions');
      }

      document.querySelectorAll('#contact-form input, #contact-form textarea').forEach(field => {
        field.addEventListener('blur', () => validateContactField(field));
        field.addEventListener('input', () => {
          if (field.getAttribute('aria-invalid') === 'true') validateContactField(field);
          const fields = [...document.querySelectorAll('#contact-form input, #contact-form textarea')];
          const feedback = document.getElementById('contact-feedback');
          if (feedback.classList.contains('is-error') && fields.every(input => input.getAttribute('aria-invalid') !== 'true')) {
            feedback.className = 'contact-feedback';
            feedback.textContent = translate('ფორმა გახსნის შენს ელფოსტის აპს გასაგზავნი წერილის მზა მონახაზით.');
          }
        });
      });

      const countrySelect = document.getElementById('country-select');
      if (countrySelect) {
        countrySelect.addEventListener('change', (e) => {
          state.country = e.target.value;
          renderExplorer(true);
        });
      }

      const sortSelect = document.getElementById('sort-select');
      if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
          state.sort = e.target.value;
          renderExplorer(true);
        });
      }

      document.querySelectorAll('.continent-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.continent = btn.dataset.continent;
          state.onlySaved = false;
          updateSavedFilterState();
          updatePillStyles('.continent-pill', btn, 'bg-white text-ocean-950 font-semibold', 'bg-white/10 text-white/80 font-medium');
          renderExplorer(true);
        });
      });

      document.querySelectorAll('.category-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          state.category = btn.dataset.category;
          state.onlySaved = false;
          updateSavedFilterState();
          updatePillStyles('.category-pill', btn, 'bg-turquoise-400/25 border-turquoise-300/60 text-white', 'bg-white/5 border-white/15 text-white/75');
          renderExplorer(true);
        });
      });
    });

    function updatePillStyles(selector, activeBtn, activeClasses, inactiveClasses) {
      document.querySelectorAll(selector).forEach(el => {
        el.className = `${selector.replace('.', '')} px-4 py-1.5 rounded-full text-xs border border-white/15 transition ${inactiveClasses}`;
      });
      activeBtn.className = `${selector.replace('.', '')} active px-4 py-1.5 rounded-full text-xs border transition ${activeClasses}`;
    }

    function populateCountryDropdown() {
      const select = document.getElementById('country-select');
      if (!select) return;
      const countries = [...new Set(DESTINATIONS.map(d => d.country))].sort();
      const selectedCountry = state.country;
      select.replaceChildren();
      const allCountries = document.createElement('option');
      allCountries.value = 'ALL';
      allCountries.textContent = translate('ყველა ქვეყანა');
      allCountries.className = 'bg-ocean-900 text-white';
      select.appendChild(allCountries);
      countries.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        const destination = DESTINATIONS.find(item => item.country === c);
        opt.textContent = destination ? localizeDestination(destination).country : c;
        opt.className = 'bg-ocean-900 text-white';
        select.appendChild(opt);
      });
      select.value = selectedCountry;
    }

    function translateContinent(value) {
      return translate(value === 'ALL' ? 'ყველა რეგიონი' : value);
    }

    function translateCategory(value) {
      return translate(value);
    }

    function setLanguage(locale) {
      if (locale !== 'ka' && locale !== 'en') return;
      currentLocale = locale;
      localStorage.setItem('skyelite_locale', locale);
      document.documentElement.lang = locale;
      document.title = translate(document.title);
      translateTextTree(document.body);
      translateAttributes(document.body);
      updateLanguageSwitch();
      applyTheme();
      populateCountryDropdown();
      updateAuthUI();
      renderHeroCards();
      renderExplorer();
      if (document.activeElement.id === 'search-input') {
        renderSearchSuggestions(state.search, 'search-suggestions');
      }
      if (state.detailId) openDestinationById(state.detailId);
      if (!document.getElementById('auth-modal').classList.contains('hidden')) {
        switchAuthMode(state.authMode);
      }
      lucide.createIcons();
    }

    function bindSearchSuggestions(inputId, panelId) {
      const input = document.getElementById(inputId);
      const panel = document.getElementById(panelId);

      input.addEventListener('input', () => {
        renderSearchSuggestions(input.value, panelId);
      });
      input.addEventListener('focus', () => renderSearchSuggestions(input.value, panelId));
      input.addEventListener('blur', () => {
        setTimeout(() => hideSearchSuggestions(panelId, inputId), 160);
      });
      input.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          hideSearchSuggestions(panelId, inputId);
          return;
        }
        if (event.key === 'ArrowDown') {
          const firstSuggestion = panel.querySelector('.search-suggestion');
          if (firstSuggestion) {
            event.preventDefault();
            firstSuggestion.focus();
          }
          return;
        }
        if (event.key === 'Enter' && !panel.classList.contains('hidden')) {
          const firstSuggestion = panel.querySelector('.search-suggestion');
          if (firstSuggestion) {
            event.preventDefault();
            firstSuggestion.click();
          }
        }
      });
      panel.addEventListener('keydown', event => {
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
        const suggestions = [...panel.querySelectorAll('.search-suggestion')];
        const currentIndex = suggestions.indexOf(document.activeElement);
        const nextIndex = currentIndex + (event.key === 'ArrowDown' ? 1 : -1);
        event.preventDefault();
        if (nextIndex < 0) input.focus();
        else if (suggestions[nextIndex]) suggestions[nextIndex].focus();
      });
    }

    function getSearchSuggestions(query) {
      const normalizedQuery = query.trim().toLocaleLowerCase();
      const candidates = DESTINATIONS.filter(destination => {
        if (!normalizedQuery) return true;
        const localized = localizeDestination(destination);
        const searchableText = [
          destination.name,
          localized.name,
          destination.country,
          localized.country,
          destination.continent,
          localized.continent,
          destination.description,
          localized.description,
          ...destination.categories,
          ...destination.categories.map(translateCategory)
        ].join(' ').toLocaleLowerCase();
        return searchableText.includes(normalizedQuery);
      });
      return candidates
        .sort((a, b) => b.popularity - a.popularity)
        .slice(0, 5);
    }

    function renderSearchSuggestions(query, panelId) {
      const panel = document.getElementById(panelId);
      const inputId = 'search-input';
      const suggestions = getSearchSuggestions(query);
      panel.innerHTML = suggestions.map(destination => {
        const localized = localizeDestination(destination);
        const label = `${translate('მიმართულების ნახვა')}: ${localized.name}`;
        return `
          <button type="button" class="search-suggestion" onclick="selectSearchSuggestion('${destination.id}')"
            aria-label="${label}">
            <img src="${destination.image}" alt="" loading="lazy" />
            <span class="search-suggestion-copy">
              <strong>${localized.name}</strong>
              <small>${localized.country} · ${translateCategory(destination.categories[0])}</small>
            </span>
            <span class="search-suggestion-arrow" aria-hidden="true"><i data-lucide="arrow-up-right" class="w-4 h-4"></i></span>
          </button>
        `;
      }).join('');
      panel.classList.toggle('hidden', suggestions.length === 0);
      document.getElementById(inputId).setAttribute('aria-expanded', String(suggestions.length > 0));
      translateAttributes(panel);
      lucide.createIcons();
    }

    function hideSearchSuggestions(panelId, inputId) {
      const panel = document.getElementById(panelId);
      if (panel) panel.classList.add('hidden');
      const input = document.getElementById(inputId);
      if (input) input.setAttribute('aria-expanded', 'false');
    }

    function selectSearchSuggestion(id) {
      const destination = DESTINATIONS.find(item => item.id === id);
      if (!destination) return;
      const localized = localizeDestination(destination);

      resetAllFilters();
      state.search = localized.name;
      document.getElementById('search-input').value = localized.name;
      document.getElementById('clear-search-btn').classList.remove('hidden');
      hideSearchSuggestions('search-suggestions', 'search-input');
      renderExplorer(true);
      document.getElementById('explorer-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function validateContactField(field) {
      const value = field.value.trim();
      let error = '';

      if (field.id === 'contact-name') {
        if (!value) error = translate('გთხოვთ, შეიყვანოთ სახელი.');
        else if (value.length < 2) error = translate('სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.');
      } else if (field.id === 'contact-reply') {
        if (!value) error = translate('გთხოვთ, მიუთითოთ ელფოსტის მისამართი.');
        else if (!field.validity.valid) error = translate('გთხოვთ, შეიყვანოთ ვალიდური ელფოსტა.');
      } else if (field.id === 'contact-phone' && value) {
        const digitCount = value.replace(/\D/g, '').length;
        if (!/^\+?[\d\s().-]+$/.test(value) || digitCount < 7 || digitCount > 15) {
          error = translate('ტელეფონის ნომერი უნდა შეიცავდეს 7-დან 15 ციფრამდე.');
        }
      } else if (field.id === 'contact-message') {
        if (!value) error = translate('გთხოვთ, შეიყვანოთ შეტყობინება.');
        else if (value.length < 10) error = translate('შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს.');
      }

      const errorElement = document.getElementById(`${field.id}-error`);
      errorElement.textContent = error;
      errorElement.hidden = !error;
      field.setAttribute('aria-invalid', String(Boolean(error)));
      return !error;
    }

    function handleContactSubmit(e) {
      e.preventDefault();
      const fields = [...document.querySelectorAll('#contact-form input, #contact-form textarea')];
      const invalidFields = fields.filter(field => !validateContactField(field));
      const feedback = document.getElementById('contact-feedback');

      if (invalidFields.length) {
        feedback.className = 'contact-feedback is-error';
        feedback.textContent = translate('გთხოვთ, შეასწოროთ მონიშნული ველები.');
        invalidFields[0].focus();
        return;
      }

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-reply').value.trim();
      const phone = document.getElementById('contact-phone').value.trim();
      const message = document.getElementById('contact-message').value.trim();
      const subject = `${translate('სამოგზაურო მოთხოვნა')} ${name}`;
      const body = [
        `${translate('სახელი')}: ${name}`,
        `${translate('ელფოსტა პასუხისთვის')}: ${email}`,
        ...(phone ? [`${translate('ტელეფონი')}: ${phone}`] : []),
        '',
        message
      ].join('\n');

      feedback.className = 'contact-feedback is-success';
      feedback.textContent = translate('ელფოსტის აპი გაიხსნება წერილის მზა მონახაზით.');
      window.location.href = `mailto:contact@skyelite.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    // 7. Authentication Modal Logic
    function openAuthModal() {
      if (state.user) {
        // Sign out flow if already signed in
        state.user = null;
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem('travly_user');
        updateAuthUI();
        return;
      }
      const modal = document.getElementById('auth-modal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      document.getElementById('auth-error').textContent = '';
    }

    function closeAuthModal() {
      const modal = document.getElementById('auth-modal');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function switchAuthMode(mode) {
      state.authMode = mode;
      const isReg = mode === 'register';
      document.getElementById('name-field-group').classList.toggle('hidden', !isReg);
      document.getElementById('auth-title').textContent = translate(isReg ? 'მოგზაურის ბარათის შექმნა' : 'კეთილი იყოს თქვენი დაბრუნება');
      document.getElementById('auth-subtitle').textContent = translate(isReg
        ? 'შეუერთდით SkyElite-ს და დააარქივეთ დანიშნულებები.'
        : 'შედით, რათა შენახული დანიშნულებები და მარშრუტები სინქრონიზდეს.');
      document.getElementById('auth-submit-btn').textContent = translate(isReg ? 'დემო ანგარიშის შექმნა' : 'შესვლა SkyElite-ში');

      document.getElementById('tab-login').className = !isReg
        ? 'py-2 rounded-full text-xs font-semibold bg-white text-ocean-950 transition'
        : 'py-2 rounded-full text-xs font-semibold text-white/75 hover:text-white transition';
      document.getElementById('tab-register').className = isReg
        ? 'py-2 rounded-full text-xs font-semibold bg-white text-ocean-950 transition'
        : 'py-2 rounded-full text-xs font-semibold text-white/75 hover:text-white transition';
      document.getElementById('auth-error').textContent = '';
    }

    function togglePasswordVisibility() {
      const pwd = document.getElementById('auth-password');
      const icon = document.getElementById('password-eye-icon');
      const isHidden = pwd.type === 'password';
      pwd.type = isHidden ? 'text' : 'password';
      icon.setAttribute('data-lucide', isHidden ? 'eye-off' : 'eye');
      lucide.createIcons();
    }

    function handleAuthSubmit(e) {
      e.preventDefault();
      const email = document.getElementById('auth-email').value.trim();
      const password = document.getElementById('auth-password').value;
      const name = document.getElementById('auth-name').value.trim();
      const errorEl = document.getElementById('auth-error');

      if (state.authMode === 'register') {
        if (!name) {
          errorEl.textContent = translate('გთხოვთ, შეიყვანოთ თქვენი სახელი.');
          return;
        }
        if (name.length < 2) {
          errorEl.textContent = translate('სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს.');
          return;
        }
        if (!/^[\p{L}\p{M}][\p{L}\p{M}\s.'’-]*$/u.test(name)) {
          errorEl.textContent = translate('სახელი უნდა შეიცავდეს მხოლოდ ასოებს, გამოტოვებებს, დეფისს ან აპოსტროფს.');
          return;
        }
      }
      if (!email) {
        errorEl.textContent = translate('გთხოვთ, შეიყვანოთ ელფოსტის მისამართი.');
        return;
      }
      if (/\s/.test(email)) {
        errorEl.textContent = translate('ელფოსტა არ უნდა შეიცავდეს გამოტოვებებს.');
        return;
      }
      if (!email.includes('@')) {
        errorEl.textContent = translate('ელფოსტას აკლია @ ნიშანი. მაგალითი: name@gmail.com.');
        return;
      }
      const emailParts = email.split('@');
      if (emailParts.length !== 2 || !emailParts[0]) {
        errorEl.textContent = translate('შეიყვანეთ ერთი სახელი @-მდე. მაგალითი: name@gmail.com.');
        return;
      }
      if (!emailParts[1] || !emailParts[1].includes('.')) {
        errorEl.textContent = translate('@-ის შემდეგ მიუთითეთ სრული დომენი, მაგალითად gmail.com.');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errorEl.textContent = translate('ელფოსტის ფორმატი უნდა იყოს name@gmail.com-ის მსგავსი.');
        return;
      }
      if (!password) {
        errorEl.textContent = translate('გთხოვთ, შეიყვანოთ პაროლი.');
        return;
      }
      if (password.length < 6) {
        errorEl.textContent = translate('პაროლი ძალიან მოკლეა. გამოიყენეთ მინიმუმ 6 სიმბოლო.');
        return;
      }

      const displayName = name || email.split('@')[0];
      state.user = { name: displayName, email };
      localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(state.user));
      updateAuthUI();
      closeAuthModal();
    }

    function updateAuthUI() {
      const labels = document.querySelectorAll('[data-auth-label]');
      labels.forEach(label => {
        label.textContent = state.user
          ? (currentLocale === 'en' ? `Hello, ${state.user.name} (sign out)` : `გამარჯობა, ${state.user.name} (გასვლა)`)
          : translate('შესვლა');
      });
    }

    // Mobile Menu Toggle
    function toggleMobileMenu() {
      const menu = document.getElementById('mobile-menu');
      const button = document.getElementById('mobile-menu-btn');
      const isOpen = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !isOpen);
      menu.classList.toggle('flex', isOpen);
      button.setAttribute('aria-expanded', String(isOpen));
      button.setAttribute('aria-label', translate(isOpen ? 'მენიუს დახურვა' : 'მენიუს გახსნა'));
      button.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}" class="w-4 h-4"></i>`;
      lucide.createIcons();
    }

    // Scroll-Triggered Entrance Animations
    function setupScrollAnimations() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
    }

    // Desktop Ambient Cursor Glow (Respects Reduced Motion)
    function setupCursorGlow() {
      const glow = document.getElementById('cursor-glow');
      if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      window.addEventListener('mousemove', (e) => {
        glow.style.opacity = '1';
        glow.style.left = `${e.clientX}px`;
        glow.style.top = `${e.clientY}px`;
      }, { passive: true });
    }

    // Escape key closes open modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeDestinationModal();
        closeAuthModal();
      }
    });
