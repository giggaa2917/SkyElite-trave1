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

