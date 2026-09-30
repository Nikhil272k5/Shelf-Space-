-- Seed authors
INSERT INTO authors (name, slug, bio, photo_url, city) VALUES
    ('Arjun Patel',    'arjun-patel',    'Arjun Patel is a Mumbai-based author and mindfulness coach. His first book, The Art of Focus, became an instant bestseller in India. He holds a degree in Psychology from Mumbai University and leads corporate wellness workshops.', '/authors/arjun-patel.svg',    'Mumbai'),
    ('Raj Patel',      'raj-patel',      'Raj Patel is a chess grandmaster turned educator. He studied at IIT Delhi and draws on game theory and cognitive science to teach learning as a skill. He lives in Bengaluru.', '/authors/raj-patel.svg',      'Bengaluru'),
    ('James Wright',   'james-wright',   'James Wright spent fifteen years in Silicon Valley before burning out at forty. He traded his stock options for five years of travel and came back with a philosophy: do less, accomplish more.', '/authors/james-wright.svg',   'San Francisco'),
    ('James Adams',    'james-adams',    'James Adams is a former forensic psychologist who now writes psychological thrillers. The Midnight Hour is his debut novel, shortlisted for the CWA Gold Dagger. He lives in Edinburgh.', '/authors/james-adams.svg',    'Edinburgh'),
    ('Jessica Martin', 'jessica-martin', 'Jessica Martin grew up in Kerala and studied literature in Delhi. Her fiction explores the tension between tradition and modernity. She divides her time between Delhi and London.', '/authors/jessica-martin.svg', 'Delhi'),
    ('Laura Mitchell', 'laura-mitchell', 'Laura Mitchell spent a decade as an aerospace engineer before turning to fiction. Her novels blend hard science with high-stakes thriller plotting. She lives in Bengaluru.', '/authors/laura-mitchell.svg', 'Bengaluru'),
    ('Daniel Reed',    'daniel-reed',    'Daniel Reed sold everything he owned in 2018 and moved into a 200 square-foot apartment in Pondicherry. Joy of Minimalism chronicles that experiment, now translated into eleven languages.', '/authors/daniel-reed.svg',    'Pondicherry'),
    ('Clara Nelson',   'clara-nelson',   'Clara Nelson is a horror writer whose work appears in over thirty anthologies. She grew up in Shimla surrounded by colonial-era houses. The Vanishing House is her debut novel.', '/authors/clara-nelson.svg',   'Shimla'),
    ('Emily Parker',   'emily-parker',   'Emily Parker is a children''s author and former primary school teacher from Jaipur. Her books have warmth and clarity that parents and children both love. She has written eight books for young readers.', '/authors/emily-parker.svg',   'Jaipur'),
    ('Vikram Nair',    'vikram-nair',    'Vikram Nair is a historian specialising in the Mughal period. He has written for The Hindu and Scroll and teaches history at Jawaharlal Nehru University.', '/authors/vikram-nair.svg',    'New Delhi'),
    ('Priya Krishnan', 'priya-krishnan', 'Priya Krishnan is a molecular biologist and science communicator based in Chennai. She spent eight years in research before her popular genetics blog attracted a publisher.', '/authors/priya-krishnan.svg', 'Chennai'),
    ('Meera Iyer',     'meera-iyer',     'Meera Iyer is a travel writer who has visited over seventy countries on a shoestring. Her memoir-style travel writing blends personal narrative with sharp cultural observation.', '/authors/meera-iyer.svg',     'Kochi'),
    ('Rohan Sharma',   'rohan-sharma',   'Rohan Sharma is a poet from Varanasi whose work appears in Penguin Modern Poets and the Best Indian Poetry anthology. He also runs a popular online poetry workshop.', '/authors/rohan-sharma.svg',   'Varanasi'),
    ('Anjali Singh',   'anjali-singh',   'Anjali Singh is a food writer and former chef trained at the Culinary Institute of America. She returned to India to document regional cuisines rarely seen in mainstream cookbooks.', '/authors/anjali-singh.svg',   'Kolkata'),
    ('Kiran Desai',    'kiran-desai-bw', 'Kiran Desai (our edition) is a novelist exploring the immigrant experience. Raised between Mumbai and New York, her debut was a finalist for the International Booker Prize.', '/authors/kiran-desai.svg',    'Mumbai'),
    ('Suresh Babu',    'suresh-babu',    'Suresh Babu is a stand-up comedian, podcast host and essayist from Chennai. His essays on modern Tamil urban life have a devoted following online and in print.', '/authors/suresh-babu.svg',    'Chennai'),
    ('Nita Ambani-Rao','nita-ambani-rao','Nita Ambani-Rao is a public health researcher who has worked with WHO and UNICEF. Her book on the rural healthcare gap was cited in the Indian Parliament.', '/authors/nita-ambani-rao.svg','Hyderabad'),
    ('Deepak Mistry',  'deepak-mistry',  'Deepak Mistry is a screenwriter turned novelist from Pune. His experience in Hindi cinema gives his fiction a visual, propulsive quality. His debut thriller was a six-week bestseller.', '/authors/deepak-mistry.svg',  'Pune'),
    ('Saira Banu',     'saira-banu-bw',  'Saira Banu is a graphic novelist and illustrator based in Hyderabad. Her memoir-in-panels was shortlisted for the Broken Frontier Award and is a milestone in South Asian graphic literature.', '/authors/saira-banu.svg',     'Hyderabad'),
    ('Thomas George',  'thomas-george',  'Thomas George is a marine biologist turned philosopher who spent twelve years studying deep-sea ecosystems. He approaches philosophy from the perspective of scientific wonder.', '/authors/thomas-george.svg',  'Kochi'),
    ('Fatima Zaidi',   'fatima-zaidi',   'Fatima Zaidi is a young adult author from Lucknow whose books centre on Muslim girls navigating identity and ambition. Her debut won the Crossword Award for Children''s Literature.', '/authors/fatima-zaidi.svg',   'Lucknow'),
    ('Amrita Kaur',    'amrita-kaur',    'Amrita Kaur is a linguist and language teacher from Amritsar. She has written textbooks, novels and language-learning guides in Punjabi, Hindi and English.', '/authors/amrita-kaur.svg',    'Amritsar'),
    ('Nikhil Rao',     'nikhil-rao',     'Nikhil Rao is a Bengaluru-based technology journalist who covered the Indian startup ecosystem for a decade before turning to narrative non-fiction.', '/authors/nikhil-rao.svg',     'Bengaluru'),
    ('Preeti Shenoy',  'preeti-shenoy-bw','Preeti Shenoy is a romance novelist from Goa who has published over twelve novels. She has a following that spans two generations and hosts a popular podcast on writing.', '/authors/preeti-shenoy.svg',  'Goa'),
    ('Ravi Subramanian','ravi-subramanian','Ravi Subramanian is a thriller writer and former banker whose crime novels are set in the Indian financial sector. He is one of India''s most commercially successful thriller writers.', '/authors/ravi-subramanian.svg','Mumbai');

-- Seed books (using sub-selects for author_id and publisher_id)
INSERT INTO books (title, slug, author_id, publisher_id, description, long_description, pull_quote, isbn, language, format, price, mrp, cover_image_url, accent_colour, stock_quantity, copies_sold, average_rating, published_date)
SELECT
    b.title, b.slug,
    (SELECT id FROM authors WHERE slug = b.author_slug),
    (SELECT id FROM publishers WHERE name = b.publisher_name),
    b.description, b.long_description, b.pull_quote, b.isbn, b.language, b.format,
    b.price, b.mrp, b.cover_image_url, b.accent_colour,
    b.stock_quantity, b.copies_sold, b.average_rating, b.published_date::DATE
FROM (VALUES
    ('The Art of Focus',         'the-art-of-focus',         'arjun-patel',      'Westland Books',               'A practical guide to reclaiming your attention in the age of endless distraction.',    'We live in an age designed to scatter our attention. The Art of Focus is a field manual for anyone who wants to take back control. Arjun Patel distils decades of research into a twelve-week programme that fits around a full-time life.', '''This book gave me back my mornings.'' — A reader review',       '9788195674201', 'English', 'PAPERBACK', 399.00, 499.00, '/covers/the-art-of-focus.svg',         '#e84b3a', 145, 3420, 4.5, '2023-03-15'),
    ('The Art of Learning',      'the-art-of-learning',      'raj-patel',        'HarperCollins India',          'How to learn anything faster, retain it longer and apply it more effectively.',       'Raj Patel was a chess grandmaster at nineteen. The Art of Learning breaks down the learning process and shows you how to accelerate each part. This is not a book about talent. It is a book about method.',                                '''Finally, a book that treats learning as a skill.'' — Education Weekly', '9789353576141', 'English', 'PAPERBACK', 259.00, 350.00, '/covers/the-art-of-learning.svg',      '#1a5276',  89, 2105, 4.3, '2022-08-10'),
    ('The Path to Success',      'the-path-to-success',      'james-wright',     'Fingerprint Publishing',       'James Wright left Silicon Valley at forty and spent five years learning what success actually means.',  'After fifteen years of ninety-hour weeks James Wright had everything he had been told success looked like and felt completely empty. The Path to Success challenges every assumption the self-help industry has sold us.',          '''Honest, practical and genuinely moving.'' — The Economic Times',  '9789356015432', 'English', 'PAPERBACK', 359.00, 450.00, '/covers/the-path-to-success.svg',      '#1e8449',  67, 1870, 4.2, '2023-06-01'),
    ('The Midnight Hour',        'the-midnight-hour',        'james-adams',      'ABC Publishers',               'A forensic psychologist is called to a village where four people have vanished on the same night every year.',            'Detective Constable Nadia Osei does not believe in ghosts. The Midnight Hour is a psychological thriller that works as a tightly plotted mystery and a meditation on grief and memory.',                                              '''Unputdownable. I read it in one sitting.'' — Crime Fiction Lover', '9789356781234', 'English', 'PAPERBACK', 299.00, 399.00, '/covers/the-midnight-hour.svg',        '#1c1c2e', 203, 4521, 4.7, '2024-01-20'),
    ('Beneath the Stars',        'beneath-the-stars',        'jessica-martin',   'Penguin Random House India',   'Two childhood friends reunite after fifteen years. One is married. One has never stopped waiting.',                          'Kavya and Aryan grew up on the same street in Kochi. Fifteen years later they meet at a wedding and everything they thought they had resolved comes undone. Beneath the Stars is a novel about love as a place you return to.',       '''A love story with the depth of a literary novel.'' — Femina',     '9789387234891', 'English', 'HARDCOVER', 499.00, 650.00, '/covers/beneath-the-stars.svg',        '#1a237e',  54, 2890, 4.6, '2024-03-08'),
    ('The Final Frontier',       'the-final-frontier',       'laura-mitchell',   'Bloomsbury India',             'An aerospace engineer discovers that data from the last three Mars missions has been systematically falsified.',           'When ISRO systems engineer Preethi Narayanan notices an anomaly in the telemetry data, she assumes it is an error. When her supervisor dies four days later, she starts to believe otherwise.',                                        '''The thinking person''s thriller.'' — Indian Express',            '9789356891234', 'English', 'PAPERBACK', 359.00, 450.00, '/covers/the-final-frontier.svg',       '#0d47a1',  78, 1654, 4.1, '2023-11-15'),
    ('Joy of Minimalism',        'joy-of-minimalism',        'daniel-reed',      'Juggernaut Books',             'Daniel Reed sold everything he owned and discovered what he actually needed. A practical, non-preachy guide.',            'This is not a book about Zen aesthetics. It is a book about what happens when you remove the things you do not need. Daniel Reed''s approach to minimalism is pragmatic, unsentimental and surprisingly funny.',                     '''The least preachy book about minimalism ever written.'' — Vogue', '9789356234567', 'English', 'PAPERBACK', 149.00, 199.00, '/covers/joy-of-minimalism.svg',        '#f39c12', 312, 5670, 4.4, '2022-04-22'),
    ('The Vanishing House',      'the-vanishing-house',      'clara-nelson',     'Rupa Publications',            'A family moves into their grandmother''s childhood home in Shimla and begins to hear things no one can explain.',         'The Mehta family needed a fresh start. Within a week of moving into the Shimla bungalow, their daughter is talking to someone who is not there. Clara Nelson builds horror from the inside out.',                                      '''Clara Nelson is the future of Indian horror.'' — Asian Books Blog','9789356789012', 'English', 'EBOOK',     99.00, 129.00, '/covers/the-vanishing-house.svg',      '#2d1b2e', 999, 3201, 4.3, '2024-05-01'),
    ('The Lost Kitten',          'the-lost-kitten',          'emily-parker',     'Fingerprint Publishing',       'When Mia''s kitten goes missing in the city, she and her best friend Rafi set off on a big adventure to find it.',       'Mia''s kitten Biscuit has escaped through the garden gate. Mia and Rafi follow clues through the park and into the neighbourhood where the old bookshop is. Along the way they discover the city is full of kind people.',         '''A book to read again and again.'' — BookTrust India',            '9789356123456', 'English', 'HARDCOVER', 339.00, 399.00, '/covers/the-lost-kitten.svg',          '#ff6b35',  88, 1234, 4.8, '2023-09-01'),
    ('The Mughal Code',          'the-mughal-code',          'vikram-nair',      'Penguin Random House India',   'A fast-paced narrative history of the Mughal diplomatic system and intelligence networks.',                               'Vikram Nair draws on Persian court documents never before published in English to reveal an intelligence apparatus of startling sophistication. History as gripping as any novel.',                                                    '''History as gripping as any novel.'' — The Wire',                 '9789352789012', 'English', 'HARDCOVER', 599.00, 749.00, '/covers/the-mughal-code.svg',          '#8d1b2e',  43,  987, 4.4, '2023-07-10'),
    ('The Gene Machine',         'the-gene-machine',         'priya-krishnan',   'Westland Books',               'A molecular biologist explains CRISPR, genetic testing and the future of human biology in language anyone can understand.','Priya Krishnan has spent eight years in a research lab and ten years explaining it to everyone. The Gene Machine is the book she wished had existed when she was first learning about her own genome.',                           '''Essential reading for the genomic age.'' — Nature India',        '9789353456789', 'English', 'PAPERBACK', 349.00, 449.00, '/covers/the-gene-machine.svg',         '#2e7d32',  92, 1543, 4.2, '2023-02-14'),
    ('Slow Roads',               'slow-roads',               'meera-iyer',       'Juggernaut Books',             'A year of slow travel across India — by bus, by train, by foot — looking for places that have not been photographed yet.','Meera Iyer spent a year travelling between cities the slow way: third-class sleeper trains, state roadways buses, shared autos. Slow Roads is a travel memoir that is also a quiet argument for patience.',                         '''The best India travel writing in years.'' — Scroll',             '9789356234891', 'English', 'PAPERBACK', 299.00, 399.00, '/covers/slow-roads.svg',               '#e65100',  74, 1876, 4.5, '2023-05-20'),
    ('Still Water',              'still-water',              'rohan-sharma',     'Penguin Random House India',   'Forty poems on grief, rivers and the Banaras that tourists do not see.',                                                 'Rohan Sharma''s fourth collection was written in the year after his father''s death. The poems move between the sacred and the domestic, always in pursuit of something true.',                                                       '''Grief transmuted into art.'' — The Hindu Literary Review',        '9789352678901', 'English', 'PAPERBACK', 249.00, 299.00, '/covers/still-water.svg',              '#1565c0',  56,  678, 4.6, '2024-02-14'),
    ('Curry Without Fear',       'curry-without-fear',       'anjali-singh',     'Rupa Publications',            'A former chef''s guide to Indian regional cooking for beginners. Seventy recipes, zero assumptions.',                    'Anjali Singh believes Indian cooking looks difficult because of how it has been taught. Curry Without Fear starts from scratch. No assumed vocabulary, no shortcuts. Just clear instruction and seventy recipes that work.',          '''Finally, an Indian cookbook that explains everything.'' — Bon Appétit', '9789353123456', 'English', 'HARDCOVER', 549.00, 699.00, '/covers/curry-without-fear.svg',       '#bf360c',  67, 2345, 4.7, '2023-10-05'),
    ('The City of Mirrors',      'the-city-of-mirrors',      'kiran-desai-bw',   'HarperCollins India',          'Three generations of a family in Bombay, reflected across seventy years.',                                              'In 1952 Leila arrives in Bombay from a small village. In 2022 her granddaughter Zara is leaving for Berlin. The City of Mirrors moves between these moments building a portrait of a family and a city that change together.',      '''A major work of Indian fiction.'' — Outlook',                     '9789352345678', 'English', 'HARDCOVER', 649.00, 799.00, '/covers/the-city-of-mirrors.svg',      '#4a148c',  38, 1432, 4.5, '2024-04-15'),
    ('Rasam and Revolutions',    'rasam-and-revolutions',    'suresh-babu',      'Juggernaut Books',             'Eighteen essays on growing up Tamil in contemporary Chennai — on language, caste, cricket, cinema and the city.',        'These essays range from a childhood memory of a Chennai Super Kings defeat to the politics of Tamil medium education. They are funny, sharp and shot through with honesty.',                                                         '''Suresh Babu writes the way Chennai talks.'' — The Hindu',         '9789356901234', 'English', 'PAPERBACK', 279.00, 349.00, '/covers/rasam-and-revolutions.svg',    '#c62828', 104, 2109, 4.4, '2024-01-01'),
    ('The Village Clinic',       'the-village-clinic',       'nita-ambani-rao',  'Westland Books',               'What it takes to build a functioning healthcare system in rural India. Fifteen years of evidence.',                      'Nita Ambani-Rao joined a WHO project to improve maternal health in Telangana for six months. She stayed for fifteen years. This is the human story of what she and her colleagues built.',                                             '''Urgent and important.'' — Lancet India',                          '9789353789012', 'English', 'PAPERBACK', 329.00, 429.00, '/covers/the-village-clinic.svg',       '#1b5e20',  59,  876, 4.3, '2023-08-18'),
    ('Dark Protocol',            'dark-protocol',            'deepak-mistry',    'ABC Publishers',               'A software engineer discovers a back door in the country''s biometric identity database.',                              'Nitin Joshi is a systems architect. He is not political. He is not brave. He just happens to notice an anomaly in a data pipeline. What follows is seven days that change everything he understands about the state.',               '''Reads like Snowden wrote a Bollywood thriller.'' — Mint Lounge',  '9789356012345', 'English', 'PAPERBACK', 319.00, 399.00, '/covers/dark-protocol.svg',             '#37474f', 121, 3102, 4.4, '2023-12-01'),
    ('Panel by Panel',           'panel-by-panel',           'saira-banu-bw',    'Rupa Publications',            'A memoir in panels: growing up queer in Hyderabad in the nineties.',                                                    'Saira Banu did not have a word for what she was until she was twenty-three. Panel by Panel covers the years in between. The art is ink-washed and textured, always in service of the story.',                                         '''One of the most important graphic novels from India.'' — Comics Grid', '9789356789345', 'English', 'PAPERBACK', 449.00, 549.00, '/covers/panel-by-panel.svg',           '#6a1b9a',  45, 1234, 4.8, '2024-06-01'),
    ('The Ocean Thinks',         'the-ocean-thinks',         'thomas-george',    'Bloomsbury India',             'What twelve years studying deep-sea ecosystems taught one marine biologist about consciousness and scale.',               'At three kilometres below the surface there is no light. Thomas George spent twelve years visiting this world and discovered it changed how he thought about everything above the surface.',                                            '''Genuinely new thinking about consciousness.'' — TLS',            '9789353901234', 'English', 'HARDCOVER', 579.00, 699.00, '/covers/the-ocean-thinks.svg',         '#006064',  34,  645, 4.5, '2024-03-20'),
    ('Between Two Worlds',       'between-two-worlds',       'fatima-zaidi',     'HarperCollins India',          'Sixteen-year-old Zara is the only Muslim girl in her school who wants to be an astrophysicist.',                        'Zara Siddiqui is obsessed with the James Webb Space Telescope and terrified of her grandmother''s opinion. Between Two Worlds is about identity, ambition and the pressure of being the first to want something different.',          '''A YA novel that respects its readers.'' — Young India',           '9789356567890', 'English', 'PAPERBACK', 249.00, 299.00, '/covers/between-two-worlds.svg',       '#283593',  96, 2345, 4.6, '2023-09-15'),
    ('Learn Hindi in 30 Days',   'learn-hindi-30-days',      'amrita-kaur',      'Fingerprint Publishing',       'A structured, jargon-free course for complete beginners. By day 30 you will hold a conversation in Hindi.',             'Amrita Kaur has taught languages for twenty years. Each day''s lesson is fifteen minutes, builds on the last and ends with a real conversation you could have that day.',                                                           '''The best language learning book I have used.'' — Language Digest', '9789353234567', 'English', 'PAPERBACK', 199.00, 249.00, '/covers/learn-hindi-30-days.svg',      '#ff6f00', 187, 4231, 4.3, '2022-11-01'),
    ('India''s Fintech Revolution','indias-fintech-revolution','nikhil-rao',    'Westland Books',               'How UPI, Aadhaar and startup founders rewired how a billion people handle money.',                                      'In 2016 India had one of the most cash-dependent economies on earth. By 2024 it had the world''s largest real-time payments network. Nikhil Rao spent three years interviewing the architects of this transformation.',             '''The essential guide to India''s financial transformation.'' — BS', '9789356890123', 'English', 'HARDCOVER', 549.00, 699.00, '/covers/indias-fintech-revolution.svg','#1565c0',  61, 1432, 4.4, '2024-02-01'),
    ('Every Goodbye',            'every-goodbye',            'preeti-shenoy-bw', 'ABC Publishers',               'Two strangers on a flight from Mumbai to London tell each other things they have never told anyone else.',               'Anika is flying to London for a fellowship. Rohan is flying to take his father off life support. Every Goodbye is a love story that unfolds in a single night and reverberates across years.',                                          '''Preeti Shenoy at her most honest.'' — Femina',                    '9789356234678', 'English', 'PAPERBACK', 279.00, 349.00, '/covers/every-goodbye.svg',            '#880e4f', 134, 3876, 4.5, '2024-01-15'),
    ('The Banker''s Gambit',     'the-bankers-gambit',       'ravi-subramanian', 'HarperCollins India',          'A risk officer discovers a fund that will bankrupt sixty thousand retirees. He has seventy-two hours to stop it.',      'Vikram Prasad has survived fifteen years in Indian banking by knowing one rule: do not be in the room when things go wrong. He is about to run out of luck.',                                                                         '''Subramanian makes banking thrilling.'' — Livemint',               '9789356678901', 'English', 'PAPERBACK', 329.00, 399.00, '/covers/the-bankers-gambit.svg',       '#004d40',  89, 2543, 4.3, '2023-04-10'),
    ('Jungle Whispers',          'jungle-whispers',          'meera-iyer',       'Juggernaut Books',             'Six weeks following wildlife researchers tracking tigers at night in the Western Ghats.',                               'Meera Iyer arrived in the Anamalai Tiger Reserve with a notebook and no particular plan. Six weeks later she had spent more time in forest at night than most people do in a lifetime.',                                               '''Nature writing at its most alive.'' — Down to Earth',             '9789356789456', 'English', 'PAPERBACK', 319.00, 399.00, '/covers/jungle-whispers.svg',          '#1b5e20',  47,  987, 4.4, '2024-01-25'),
    ('The Memory Palace',        'the-memory-palace',        'vikram-nair',      'Penguin Random House India',   'How the ancient technique of the memory palace works and what it can still teach us about how the mind holds knowledge.','Vikram Nair traces the history of the memory palace from classical antiquity to the age of the search engine, then argues for its revival as a way of rebuilding the relationship between mind and knowledge.',                  '''Illuminating and quietly urgent.'' — Literary Review',            '9789352567890', 'English', 'HARDCOVER', 499.00, 599.00, '/covers/the-memory-palace.svg',        '#3e2723',  38,  756, 4.4, '2023-07-01'),
    ('Midnight Raga',            'midnight-raga',            'rohan-sharma',     'ABC Publishers',               'A classical musician returns to Banaras after twenty years to care for his dying teacher.',                             'Ustad Farouk Mirza left Banaras at twenty-two on a scholarship. Now he is fifty-two, his teacher is dying and the city he fled has been waiting. A novella about music, time and devotion.',                                          '''As close to music as fiction can get.'' — Frontline',             '9789356890456',   'Hindi', 'PAPERBACK', 189.00, 249.00, '/covers/midnight-raga.svg',             '#4e342e',  63, 1102, 4.5, '2023-11-01'),
    ('The Spice Route',          'the-spice-route',          'anjali-singh',     'Rupa Publications',            'A culinary history of the Indian spice trade — how pepper, cardamom and turmeric shaped empires and the global economy.','Anjali Singh traces the journeys of twelve spices from their origins in South Asia to kitchens on every continent. Each chapter is built around a single spice, a single story and a single recipe.',                              '''A feast for the mind and an inspiration for the kitchen.'' — HT', '9789353678901', 'English', 'HARDCOVER', 599.00, 749.00, '/covers/the-spice-route.svg',          '#e65100',  52, 1543, 4.6, '2022-12-01'),
    ('The Quiet Forest',         'the-quiet-forest',         'emily-parker',     'Fingerprint Publishing',       'Mia and Rafi discover a tree older than their town — and fight to save it when the council wants to cut it down.',      'The giant mango tree at the edge of school has been there longer than anyone can remember. When the council approves a road that will require removing it, Mia and Rafi start a campaign.',                                          '''Another perfect adventure.'' — BookTrust India',                  '9789356234890', 'English', 'PAPERBACK', 219.00, 279.00, '/covers/the-quiet-forest.svg',         '#2e7d32',  72,  876, 4.7, '2024-04-01'),
    ('The Glass House',          'the-glass-house',          'clara-nelson',     'ABC Publishers',               'A detective investigates a retired judge''s death in a hill station where a snowstorm has locked in six suspects.',      'Inspector Kavitha Reddy does not follow the rulebook. The Glass House is a classic locked-room mystery with an Indian setting and a detective who earns her solutions.',                                                              '''A locked-room mystery for the 21st century.'' — Crime Fiction India', '9789356456789', 'English', 'PAPERBACK', 269.00, 349.00, '/covers/the-glass-house.svg',          '#263238',  91, 2345, 4.4, '2023-06-15'),
    ('Know Your Karma',          'know-your-karma',          'thomas-george',    'Bloomsbury India',             'A philosopher explores karma across Hindu, Buddhist and Jain traditions — and what modern science might say about it.',   'Karma is one of the most misunderstood concepts in religious thought. Thomas George approaches it as both a practising scientist and a seriously curious layperson. A genuinely open-minded philosophical inquiry.',               '''Thoughtful and free of mysticism.'' — Outlook India',             '9789353901567', 'English', 'PAPERBACK', 299.00, 379.00, '/covers/know-your-karma.svg',          '#bf360c',  68, 1234, 4.2, '2023-10-20'),
    ('Silver Nights',            'silver-nights',            'preeti-shenoy-bw', 'ABC Publishers',               'A retired nurse and a retired army officer meet at a senior living community and discover love has no age limit.',       'Kamala has been a widow for six years. Colonel Rajan has been at Serenity Gardens for three years. Then Kamala rearranges the community library. Silver Nights is a romance novel written with warmth and intelligence.',             '''The love story the romance genre has been missing.'' — Femina',   '9789356345678', 'English', 'PAPERBACK', 259.00, 329.00, '/covers/silver-nights.svg',            '#78909c',  83, 2109, 4.5, '2023-08-01'),
    ('The Algorithm',            'the-algorithm',            'nikhil-rao',       'Westland Books',               'How recommendation algorithms decide what you see, buy, vote for and believe — and what to do about it.',               'Nikhil Rao spent two years interviewing engineers who build recommendation systems and psychologists who study their effects. The Algorithm helps you understand these systems so you can use them rather than be used by them.',      '''Rigorous, readable and important.'' — The Hindu',                 '9789356901567', 'English', 'PAPERBACK', 329.00, 399.00, '/covers/the-algorithm.svg',            '#0d47a1', 113, 2876, 4.3, '2024-05-15'),
    ('Echoes of the Raj',        'echoes-of-the-raj',        'vikram-nair',      'Penguin Random House India',   'What colonial-era architecture, legal codes and administrative habits still shape daily life in India today.',          'Seventy-five years after independence the Indian state still uses a colonial-era criminal code. Vikram Nair takes the long view on what Britain left behind — not to judge it but to understand how it persists.',                    '''Nair makes history feel urgently present.'' — Caravan',           '9789352789345', 'English', 'HARDCOVER', 549.00, 699.00, '/covers/echoes-of-the-raj.svg',        '#795548',  29,  654, 4.3, '2022-08-15'),
    ('Starfall',                 'starfall',                 'fatima-zaidi',     'HarperCollins India',          'In a city where stars can be caught and worn as jewellery, a girl discovers she can catch stars no one else can see.',  'Sixteen-year-old Anaya is a star-catcher''s apprentice who can see the black stars that traders call impossible. Starfall is a fantasy debut with a beautifully worked magic system and extraordinary worldbuilding.',             '''A fantasy debut of rare imagination.'' — SFX India',              '9789356123789', 'English', 'PAPERBACK', 299.00, 379.00, '/covers/starfall.svg',                 '#1a237e', 143, 3102, 4.7, '2024-06-15'),
    ('The Wandering Monk',       'the-wandering-monk',       'thomas-george',    'Bloomsbury India',             'A sceptic spends a year following a Theravada Buddhist monk on his alms round in Kerala.',                             'Thomas George does not believe in the supernatural. He spent a year following a Buddhist monk around Kerala anyway. What he found was a practice that does not require belief and a relationship to time that makes everything look hurried.','One of the strangest and most affecting travel books.'' — Telegraph', '9789353901890', 'English', 'PAPERBACK', 289.00, 369.00, '/covers/the-wandering-monk.svg',       '#e65100',  54,  876, 4.4, '2023-03-01'),
    ('The Inheritance',          'the-inheritance',          'kiran-desai-bw',   'HarperCollins India',          'Three siblings return to their ancestral home in Kolkata to settle their father''s estate.',                           'Their father spent forty years building a textile business and refused to talk about any of it. Now he is dead and the three children are in the same house for the first time in twelve years.',                                       '''Kiran Desai writes family with surgical precision.'' — Open',     '9789352456789', 'English', 'PAPERBACK', 319.00, 399.00, '/covers/the-inheritance.svg',          '#37474f',  76, 1543, 4.4, '2023-05-01'),
    ('Circuit Breaker',          'circuit-breaker',          'ravi-subramanian', 'HarperCollins India',          'When a hacker breaches SEBI''s trading systems before the budget, a former RBI governor must find them before markets open.','The budget is announced at 11:00 AM. By 11:03, three thousand crores have moved in ways the regulator does not understand. Circuit Breaker opens in crisis and never slows down.',                                                  '''A financial thriller for the digital age.'' — Financial Express', '9789356789678', 'English', 'PAPERBACK', 309.00, 389.00, '/covers/circuit-breaker.svg',          '#1b5e20',  98, 2876, 4.4, '2024-02-20'),
    ('Mango Summer',             'mango-summer',             'jessica-martin',   'Rupa Publications',            'A food writer on a heritage mango research project in Rajasthan finds more than she expected.',                         'Divya is writing a book about India''s two thousand varieties of mango. When she visits the Chaudhary orchard in Barmer for a single chapter, she stays for the whole summer.',                                                         '''Warm, sensual and completely delightful.'' — Scroll Women',       '9789353456890', 'English', 'PAPERBACK', 269.00, 349.00, '/covers/mango-summer.svg',             '#f9a825',  67, 1987, 4.5, '2023-07-15'),
    ('The Night Bus',            'the-night-bus',            'suresh-babu',      'Rupa Publications',            'Ten passengers on an overnight bus from Chennai to Madurai. Three hours in, it breaks down.',                          'The 11:45 PM Madurai Express has broken down. The Night Bus alternates between ten perspectives — each passenger''s inner monologue, their secret reasons for being on this bus, their gradual reluctant softening.',                 '''A Tamil Short Cuts by way of Beckett.'' — The Hindu',             '9789356901890',  'Tamil', 'PAPERBACK', 189.00, 249.00, '/covers/the-night-bus.svg',             '#c62828',  88, 1654, 4.6, '2023-10-01'),
    ('The Cartographer''s Daughter','the-cartographers-daughter','jessica-martin','Penguin Random House India',  'Kerala, 1903. A surveyor''s daughter secretly completes her father''s maps after his death — and discovers why someone killed him.','Meenakshi has been drawing maps since she could hold a pencil. When her father dies in what is recorded as an accident, Meenakshi knows it was not. The evidence is in the maps.',                                               '''Jessica Martin at her most ambitious.'' — Outlook',               '9789387234567', 'English', 'HARDCOVER', 549.00, 699.00, '/covers/the-cartographers-daughter.svg','#4e342e',41, 1234, 4.7, '2024-07-01'),
    ('Paleo Tamil',              'paleo-tamil',              'amrita-kaur',      'Rupa Publications',            'An introduction to classical Tamil literature for readers who already speak modern Tamil.',                             'Amrita Kaur''s guide assumes you can read modern Tamil and builds from there: the letter forms that have changed, the grammar that has not and the cultural references that make the Sangam poems legible.',                          '''A bridge across two thousand years.'' — Frontline',              '9789353234890',  'Tamil', 'PAPERBACK', 229.00, 289.00, '/covers/paleo-tamil.svg',               '#880e4f',  45,  567, 4.5, '2023-04-01'),
    ('Monsoon Letters',          'monsoon-letters',          'priya-krishnan',   'Westland Books',               'A scientist''s letters to her younger self across twenty years: on failure, discovery and the loneliness of being the only woman in the room.','Priya Krishnan wrote a letter to her younger self on every birthday from thirty to fifty. Monsoon Letters is a memoir in epistolary form — personal, precise and unflinching.',                                                  '''One of the most honest memoirs about science.'' — Nature',        '9789353456123', 'English', 'PAPERBACK', 289.00, 369.00, '/covers/monsoon-letters.svg',          '#4a148c',  74, 1432, 4.6, '2024-03-01'),
    ('The Boundary Commission',  'the-boundary-commission',  'deepak-mistry',    'ABC Publishers',               'Delhi, 1947. A cartographer discovers the partition boundary lines he is drawing will displace three million people.',  'Cyril Radcliffe had six weeks and no knowledge of India. The cartographer he hired had too much knowledge and no idea what he had agreed to. The Boundary Commission dramatises one of the most consequential administrative decisions in history.', '''Partition fiction at its most precise.'' — Caravan',           '9789356012678', 'English', 'HARDCOVER', 479.00, 599.00, '/covers/the-boundary-commission.svg',  '#37474f',  36,  876, 4.6, '2024-08-15'),
    ('Seeds and Seasons',        'seeds-and-seasons',        'anjali-singh',     'Rupa Publications',            'A garden-to-table cookbook organised by season, with forty recipes for the Bengali pantry staples you actually have.',   'Anjali Singh grew up watching her grandmother plan menus around what was available. Seeds and Seasons is organised by month. Each chapter covers what is in season and four or five recipes that showcase it honestly.',             '''The Bengali cookbook for people who actually cook.'' — Telegraph','9789353678234', 'English', 'PAPERBACK', 399.00, 499.00, '/covers/seeds-and-seasons.svg',        '#2e7d32',  58, 1102, 4.5, '2023-11-20'),
    ('The Space Between Words',  'the-space-between-words',  'saira-banu-bw',    'Bloomsbury India',             'A graphic novel about a translator who discovers some things cannot be translated — only felt.',                        'Leila translates Arabic literature into Hindi. She is increasingly convinced that the most important things happen in the silence between the words. A formally adventurous graphic novel about the limits of language.',              '''Formally daring and emotionally true.'' — New Internationalist', '9789356789901', 'English', 'PAPERBACK', 499.00, 599.00, '/covers/the-space-between-words.svg',  '#4a148c',  32,  765, 4.7, '2024-09-01'),
    ('Learning French with Priya','learning-french-with-priya','amrita-kaur',    'Fingerprint Publishing',       'A beginner''s French course designed for Indian learners, with vocabulary from the Francophone world.',                  'Most French textbooks are written for European or American learners. Amrita Kaur has taught French in India for fifteen years and knows exactly which explanations work for Hindi and Tamil speakers.',                                '''The French course for India.'' — Alliance Française de Delhi',    '9789353234123',  'French', 'PAPERBACK', 239.00, 299.00, '/covers/learning-french-with-priya.svg','#1565c0', 93, 1876, 4.4, '2022-09-01'),
    ('The Weight of Wings',      'the-weight-of-wings',      'fatima-zaidi',     'HarperCollins India',          'Sequel to Between Two Worlds. Zara has made it to her university physics programme. Now she has to survive it.',        'Getting into IIT was the hard part. Or so Zara thought. Now she is in a department where the male students quote Feynman in the corridors and the professors assume confidence is the same as competence.',                            '''YA fiction that punches up.'' — The Hindu',                       '9789356567123', 'English', 'PAPERBACK', 259.00, 329.00, '/covers/the-weight-of-wings.svg',      '#1a237e',  87, 1987, 4.6, '2024-10-01'),
    ('The Bones of the Earth',   'the-bones-of-the-earth',   'laura-mitchell',   'Bloomsbury India',             'A team of geologists drilling in the Himalayas at 6000 metres discovers something in the ice that rewrites history.',    'The Kailash Deep Drilling Project is behind schedule and under-staffed. Chief geologist Ritu Verma does not need an anomaly at 6000 metres. The Bones of the Earth opens slowly then detonates a revelation.',                       '''Hard SF at its most compelling.'' — Resonance Magazine',          '9789356891567', 'English', 'HARDCOVER', 499.00, 629.00, '/covers/the-bones-of-the-earth.svg',   '#4e342e',  55, 1432, 4.5, '2024-07-20'),
    ('Night Market',             'night-market',             'meera-iyer',       'Juggernaut Books',             'A travel writer''s year eating at street food markets across twelve Indian cities.',                                    'The best food in India is not in restaurants. Meera Iyer spent a year tracking night market cooks — their stories, their techniques, their disappearing recipes. With fifty portraits.',                                               '''The best food writing about India I have read.'' — Lucky Peach', '9789356789789', 'English', 'HARDCOVER', 549.00, 699.00, '/covers/night-market.svg',              '#e65100',  43, 1234, 4.7, '2024-04-10'),
    ('The Colour of Hunger',     'the-colour-of-hunger',     'nita-ambani-rao',  'Westland Books',               'Six women. Six different relationships to food insecurity. A portrait of hunger in modern India.',                     'Nita Ambani-Rao spent four years following six women across India documenting how food insecurity is actually lived. A landmark work of public health journalism.',                                                                    '''Essential, devastating, impossible to ignore.'' — Wire Science',  '9789353789345', 'English', 'PAPERBACK', 349.00, 429.00, '/covers/the-colour-of-hunger.svg',     '#4e342e',  57,  987, 4.5, '2024-01-10'),
    ('Smoke and Mirrors',        'smoke-and-mirrors',        'ravi-subramanian', 'HarperCollins India',          'A senior journalist is found dead in her office. Her story was ready to publish. Her editor says there was no story.',  'Sunita Mehta had been investigating the same man for eighteen months. She had enough to publish. By Monday morning she was dead and her hard drive was empty. A searing portrait of Indian media and power.',                    '''A searing portrait of Indian media and power.'' — The Quint',    '9789356678234', 'English', 'PAPERBACK', 289.00, 369.00, '/covers/smoke-and-mirrors.svg',        '#212121',  76, 2109, 4.3, '2023-09-20'),
    ('The Reluctant Saint',      'the-reluctant-saint',      'thomas-george',    'Bloomsbury India',             'A biography of Narayan Guru, the Kerala reformer who dismantled caste barriers using education and Sanskrit.',          'Narayan Guru was born in a caste considered untouchable. He died as one of the most influential reformers in Indian history. Thomas George''s biography is rigorous, vivid and a meditation on how social change actually happens.',''''Biography as history of ideas at its best.'' — Indian Express',  '9789353901123', 'English', 'HARDCOVER', 579.00, 729.00, '/covers/the-reluctant-saint.svg',      '#795548',  28,  543, 4.6, '2022-06-15'),
    ('Half Light',               'half-light',               'rohan-sharma',     'ABC Publishers',               'Twenty-five love poems written at dawn, for people who are neither asleep nor awake.',                                  'Half Light is Rohan Sharma''s smallest and most accessible collection. The poems are about love in its daily form: the particular weight of the person sleeping beside you, the anxiety of caring too much.',                           '''Rohan Sharma writes about love the way it actually feels.'' — TimeOut', '9789356890789', 'English', 'PAPERBACK', 149.00, 199.00, '/covers/half-light.svg',             '#1a237e', 112, 1987, 4.7, '2024-02-01'),
    ('The Honest Plate',         'the-honest-plate',         'anjali-singh',     'Rupa Publications',            'A chef''s guide to cooking with what is in season, on a budget, without pretending kale is a substitute for anything.','Anjali Singh spent two years testing recipes from ingredients available in a standard Indian neighbourhood market. No specialist shops, no imported cheese, no ''a drizzle of truffle oil''.',                                     '''Refreshingly real.'' — Times Food',                               '9789353678567', 'English', 'PAPERBACK', 349.00, 449.00, '/covers/the-honest-plate.svg',         '#bf360c',  89, 2345, 4.5, '2023-01-15'),
    ('The Noise Floor',          'the-noise-floor',          'deepak-mistry',    'ABC Publishers',               'A sound engineer discovers that a track released twenty years ago contains a message — and the person who put it there is still alive.','Anand is restoring a twenty-year-old master tape when he notices something in the waveform. The sound inside the silence is not tape degradation. It is a message. The Noise Floor is a thriller that understands both technology and music.', '''A thriller like no other.'' — Rolling Stone India',           '9789356012901', 'English', 'PAPERBACK', 299.00, 379.00, '/covers/the-noise-floor.svg',          '#212121',  95, 1654, 4.3, '2024-06-20')
) AS b(title, slug, author_slug, publisher_name, description, long_description, pull_quote, isbn, language, format, price, mrp, cover_image_url, accent_colour, stock_quantity, copies_sold, average_rating, published_date);

-- Assign categories to books
INSERT INTO book_categories (book_id, category_id)
SELECT b.id, c.id
FROM (VALUES
    ('the-art-of-focus',         'non-fiction'),
    ('the-art-of-focus',         'self-help'),
    ('the-art-of-learning',      'non-fiction'),
    ('the-art-of-learning',      'self-help'),
    ('the-path-to-success',      'non-fiction'),
    ('the-path-to-success',      'self-help'),
    ('the-midnight-hour',        'fiction'),
    ('the-midnight-hour',        'thriller'),
    ('the-midnight-hour',        'horror'),
    ('beneath-the-stars',        'fiction'),
    ('beneath-the-stars',        'love'),
    ('beneath-the-stars',        'drama'),
    ('the-final-frontier',       'fiction'),
    ('the-final-frontier',       'thriller'),
    ('joy-of-minimalism',        'non-fiction'),
    ('joy-of-minimalism',        'self-help'),
    ('the-vanishing-house',      'fiction'),
    ('the-vanishing-house',      'horror'),
    ('the-lost-kitten',          'fiction'),
    ('the-lost-kitten',          'childrens'),
    ('the-mughal-code',          'non-fiction'),
    ('the-mughal-code',          'historical'),
    ('the-gene-machine',         'non-fiction'),
    ('the-gene-machine',         'science'),
    ('slow-roads',               'non-fiction'),
    ('slow-roads',               'travel'),
    ('still-water',              'fiction'),
    ('still-water',              'poetry'),
    ('curry-without-fear',       'non-fiction'),
    ('curry-without-fear',       'cooking'),
    ('the-city-of-mirrors',      'fiction'),
    ('the-city-of-mirrors',      'drama'),
    ('rasam-and-revolutions',    'non-fiction'),
    ('rasam-and-revolutions',    'memoir'),
    ('the-village-clinic',       'non-fiction'),
    ('the-village-clinic',       'biography'),
    ('dark-protocol',            'fiction'),
    ('dark-protocol',            'thriller'),
    ('panel-by-panel',           'fiction'),
    ('panel-by-panel',           'comics-graphic-novels'),
    ('the-ocean-thinks',         'non-fiction'),
    ('the-ocean-thinks',         'philosophy'),
    ('between-two-worlds',       'fiction'),
    ('between-two-worlds',       'young-adult'),
    ('learn-hindi-30-days',      'non-fiction'),
    ('learn-hindi-30-days',      'language-learning'),
    ('indias-fintech-revolution','non-fiction'),
    ('indias-fintech-revolution','science'),
    ('every-goodbye',            'fiction'),
    ('every-goodbye',            'romance'),
    ('the-bankers-gambit',       'fiction'),
    ('the-bankers-gambit',       'thriller'),
    ('jungle-whispers',          'non-fiction'),
    ('jungle-whispers',          'travel'),
    ('the-memory-palace',        'non-fiction'),
    ('the-memory-palace',        'philosophy'),
    ('midnight-raga',            'fiction'),
    ('midnight-raga',            'drama'),
    ('the-spice-route',          'non-fiction'),
    ('the-spice-route',          'historical'),
    ('the-quiet-forest',         'fiction'),
    ('the-quiet-forest',         'childrens'),
    ('the-glass-house',          'fiction'),
    ('the-glass-house',          'mystery'),
    ('know-your-karma',          'non-fiction'),
    ('know-your-karma',          'religion'),
    ('silver-nights',            'fiction'),
    ('silver-nights',            'romance'),
    ('the-algorithm',            'non-fiction'),
    ('the-algorithm',            'science'),
    ('echoes-of-the-raj',        'non-fiction'),
    ('echoes-of-the-raj',        'historical'),
    ('starfall',                 'fiction'),
    ('starfall',                 'fantasy'),
    ('the-wandering-monk',       'non-fiction'),
    ('the-wandering-monk',       'religion'),
    ('the-inheritance',          'fiction'),
    ('the-inheritance',          'drama'),
    ('circuit-breaker',          'fiction'),
    ('circuit-breaker',          'thriller'),
    ('mango-summer',             'fiction'),
    ('mango-summer',             'romance'),
    ('the-night-bus',            'fiction'),
    ('the-night-bus',            'drama'),
    ('the-cartographers-daughter','fiction'),
    ('the-cartographers-daughter','historical'),
    ('paleo-tamil',              'non-fiction'),
    ('paleo-tamil',              'language-learning'),
    ('monsoon-letters',          'non-fiction'),
    ('monsoon-letters',          'memoir'),
    ('the-boundary-commission',  'fiction'),
    ('the-boundary-commission',  'historical'),
    ('seeds-and-seasons',        'non-fiction'),
    ('seeds-and-seasons',        'cooking'),
    ('the-space-between-words',  'fiction'),
    ('the-space-between-words',  'comics-graphic-novels'),
    ('learning-french-with-priya','non-fiction'),
    ('learning-french-with-priya','language-learning'),
    ('the-weight-of-wings',      'fiction'),
    ('the-weight-of-wings',      'young-adult'),
    ('the-bones-of-the-earth',   'fiction'),
    ('the-bones-of-the-earth',   'science-fiction'),
    ('night-market',             'non-fiction'),
    ('night-market',             'travel'),
    ('the-colour-of-hunger',     'non-fiction'),
    ('the-colour-of-hunger',     'biography'),
    ('smoke-and-mirrors',        'fiction'),
    ('smoke-and-mirrors',        'mystery'),
    ('the-reluctant-saint',      'non-fiction'),
    ('the-reluctant-saint',      'biography'),
    ('half-light',               'fiction'),
    ('half-light',               'poetry'),
    ('the-honest-plate',         'non-fiction'),
    ('the-honest-plate',         'cooking'),
    ('the-noise-floor',          'fiction'),
    ('the-noise-floor',          'thriller')
) AS m(book_slug, cat_slug)
JOIN books b ON b.slug = m.book_slug
JOIN categories c ON c.slug = m.cat_slug;

-- Related reads
INSERT INTO book_related (book_id, related_book_id)
SELECT a.id, b.id FROM books a, books b WHERE a.slug != b.slug AND (
    (a.slug = 'the-art-of-focus'    AND b.slug IN ('the-art-of-learning', 'the-path-to-success', 'joy-of-minimalism')) OR
    (a.slug = 'the-art-of-learning' AND b.slug IN ('the-art-of-focus', 'the-path-to-success', 'the-algorithm')) OR
    (a.slug = 'joy-of-minimalism'   AND b.slug IN ('the-art-of-focus', 'the-path-to-success', 'the-art-of-learning')) OR
    (a.slug = 'the-midnight-hour'   AND b.slug IN ('the-glass-house', 'dark-protocol', 'the-bankers-gambit')) OR
    (a.slug = 'beneath-the-stars'   AND b.slug IN ('every-goodbye', 'mango-summer', 'silver-nights')) OR
    (a.slug = 'the-vanishing-house' AND b.slug IN ('the-midnight-hour', 'the-glass-house', 'dark-protocol')) OR
    (a.slug = 'starfall'            AND b.slug IN ('between-two-worlds', 'the-bones-of-the-earth', 'the-weight-of-wings'))
);

-- Demo users (passwords BCrypt-hashed; raw passwords in docs/05-local-setup.md)
INSERT INTO users (email, password_hash, first_name, last_name, phone, role, gift_points) VALUES
    ('admin@bookworm.in',    '$2a$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lh4K', 'Admin',  'User',   '9000000001', 'ADMIN',    0),
    ('priya@example.com',    '$2a$12$PGe60oRmpSmW/OmxTRTPZetF7k4iVi6xT.Sz3W/Afu/LrL0kfakha', 'Priya',  'Sharma', '9876543210', 'CUSTOMER', 340),
    ('arun@example.com',     '$2a$12$2UiB7oW38d2Mf7AGG.f8/eGhc/lnHMuHHbXhPHVYMKtZ9h3rLFBgi', 'Arun',   'Kumar',  '9876543211', 'CUSTOMER',  85),
    ('newuser@example.com',  '$2a$12$3s0iT0PJiE4n7xWCxJQSZuk4phrQqIMa6fvIDTVPsGnHcP0/CerAe', 'New',    'User',   '9876543212', 'CUSTOMER',   0);
-- Note: Admin@123 | Priya@123 | Arun@123 | NewUser@123

-- Default addresses for demo users
INSERT INTO addresses (user_id, line1, city, state, pin, country, is_default, label)
SELECT u.id, addr.line1, addr.city, addr.state, addr.pin, 'India', TRUE, addr.label
FROM (VALUES
    ('priya@example.com',   '12, Lake View Road, Adyar',     'Chennai',   'Tamil Nadu',      '600020', 'Home'),
    ('arun@example.com',    '45, Residency Road, Indiranagar','Bengaluru','Karnataka',        '560038', 'Home'),
    ('admin@bookworm.in',   '1, Bookworm Towers, MG Road',   'Mumbai',    'Maharashtra',      '400001', 'Office')
) AS addr(email, line1, city, state, pin, label)
JOIN users u ON u.email = addr.email;

-- Wishlists for demo users
INSERT INTO wishlists (user_id)
SELECT id FROM users WHERE email IN ('priya@example.com', 'arun@example.com', 'newuser@example.com');

INSERT INTO wishlist_items (wishlist_id, book_id)
SELECT w.id, b.id
FROM wishlists w
JOIN users u ON u.id = w.user_id
JOIN books b ON b.slug IN ('the-midnight-hour', 'starfall', 'the-city-of-mirrors')
WHERE u.email = 'priya@example.com';

-- Author follows for Priya
INSERT INTO author_follows (user_id, author_id)
SELECT u.id, a.id
FROM users u, authors a
WHERE u.email = 'priya@example.com'
  AND a.slug IN ('arjun-patel', 'jessica-martin', 'laura-mitchell');

-- Sample past orders for Priya (6 orders across several statuses)
DO $$
DECLARE
    v_priya_id    BIGINT;
    v_arun_id     BIGINT;
    v_addr_priya  BIGINT;
    v_addr_arun   BIGINT;
    v_focus_id    BIGINT;
    v_learning_id BIGINT;
    v_midnight_id BIGINT;
    v_stars_id    BIGINT;
    v_minimalism_id BIGINT;
    v_order_id    BIGINT;
BEGIN
    SELECT id INTO v_priya_id   FROM users WHERE email = 'priya@example.com';
    SELECT id INTO v_arun_id    FROM users WHERE email = 'arun@example.com';
    SELECT id INTO v_addr_priya FROM addresses WHERE user_id = v_priya_id LIMIT 1;
    SELECT id INTO v_addr_arun  FROM addresses WHERE user_id = v_arun_id  LIMIT 1;
    SELECT id INTO v_focus_id       FROM books WHERE slug = 'the-art-of-focus';
    SELECT id INTO v_learning_id    FROM books WHERE slug = 'the-art-of-learning';
    SELECT id INTO v_midnight_id    FROM books WHERE slug = 'the-midnight-hour';
    SELECT id INTO v_stars_id       FROM books WHERE slug = 'beneath-the-stars';
    SELECT id INTO v_minimalism_id  FROM books WHERE slug = 'joy-of-minimalism';

    -- Order 1: DELIVERED
    INSERT INTO orders (order_number, user_id, address_id, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_pin, shipping_country, status, subtotal, discount, gift_points_redeemed, tax, delivery_charge, total_amount, idempotency_key, placed_at, cancellable_until)
    VALUES ('BW-2026-000001', v_priya_id, v_addr_priya, 'Priya Sharma', '12, Lake View Road', 'Chennai', 'Tamil Nadu', '600020', 'India', 'DELIVERED', 548.00, 0, 0, 67.73, 0, 615.73, gen_random_uuid()::text, NOW() - INTERVAL '60 days', NOW() - INTERVAL '58 days')
    RETURNING id INTO v_order_id;
    INSERT INTO order_items (order_id, book_id, title_snapshot, quantity, unit_price, line_total) VALUES
        (v_order_id, v_focus_id,    'The Art of Focus',    1, 399.00, 399.00),
        (v_order_id, v_learning_id, 'The Art of Learning', 1, 149.00, 149.00);
    INSERT INTO payments (order_id, method, status, amount, card_last4, masked_reference, transaction_reference, gateway_response, idempotency_key)
    VALUES (v_order_id, 'CREDIT_CARD', 'SUCCESS', 615.73, '4242', 'XXXX-XXXX-XXXX-4242', 'TXN-BW-000001', '{"status":"success"}', gen_random_uuid()::text);
    INSERT INTO shipments (order_id, courier_name, tracking_number, status, shipped_at, expected_delivery_date, delivered_at)
    VALUES (v_order_id, 'Delhivery', 'DLV-2026-000001', 'DELIVERED', NOW() - INTERVAL '58 days', (NOW() - INTERVAL '55 days')::DATE, NOW() - INTERVAL '55 days');
    INSERT INTO wallet_transactions (user_id, type, points, reason, order_id)
    VALUES (v_priya_id, 'CREDIT', 12, 'Earned on order BW-2026-000001', v_order_id);

    -- Order 2: SHIPPED
    INSERT INTO orders (order_number, user_id, address_id, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_pin, shipping_country, status, subtotal, discount, gift_points_redeemed, tax, delivery_charge, total_amount, idempotency_key, placed_at, cancellable_until)
    VALUES ('BW-2026-000002', v_priya_id, v_addr_priya, 'Priya Sharma', '12, Lake View Road', 'Chennai', 'Tamil Nadu', '600020', 'India', 'SHIPPED', 299.00, 0, 0, 36.94, 0, 335.94, gen_random_uuid()::text, NOW() - INTERVAL '5 days', NOW() - INTERVAL '3 days')
    RETURNING id INTO v_order_id;
    INSERT INTO order_items (order_id, book_id, title_snapshot, quantity, unit_price, line_total) VALUES
        (v_order_id, v_midnight_id, 'The Midnight Hour', 1, 299.00, 299.00);
    INSERT INTO payments (order_id, method, status, amount, card_last4, masked_reference, transaction_reference, gateway_response, idempotency_key)
    VALUES (v_order_id, 'UPI', 'SUCCESS', 335.94, NULL, 'priya@upi', 'TXN-BW-000002', '{"status":"success"}', gen_random_uuid()::text);
    INSERT INTO shipments (order_id, courier_name, tracking_number, status, shipped_at, expected_delivery_date)
    VALUES (v_order_id, 'BlueDart', 'BD-2026-000002', 'IN_TRANSIT', NOW() - INTERVAL '3 days', (NOW() + INTERVAL '1 day')::DATE);

    -- Order 3: CREATED within 48 hours (cancellable)
    INSERT INTO orders (order_number, user_id, address_id, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_pin, shipping_country, status, subtotal, discount, gift_points_redeemed, tax, delivery_charge, total_amount, idempotency_key, placed_at, cancellable_until)
    VALUES ('BW-2026-000003', v_priya_id, v_addr_priya, 'Priya Sharma', '12, Lake View Road', 'Chennai', 'Tamil Nadu', '600020', 'India', 'CREATED', 499.00, 0, 0, 61.60, 0, 560.60, gen_random_uuid()::text, NOW() - INTERVAL '10 hours', NOW() + INTERVAL '38 hours')
    RETURNING id INTO v_order_id;
    INSERT INTO order_items (order_id, book_id, title_snapshot, quantity, unit_price, line_total) VALUES
        (v_order_id, v_stars_id, 'Beneath the Stars', 1, 499.00, 499.00);
    INSERT INTO payments (order_id, method, status, amount, card_last4, masked_reference, transaction_reference, gateway_response, idempotency_key)
    VALUES (v_order_id, 'DEBIT_CARD', 'SUCCESS', 560.60, '1111', 'XXXX-XXXX-XXXX-1111', 'TXN-BW-000003', '{"status":"success"}', gen_random_uuid()::text);

    -- Orders 4-6: DELIVERED (older)
    FOR i IN 4..6 LOOP
        INSERT INTO orders (order_number, user_id, address_id, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_pin, shipping_country, status, subtotal, discount, gift_points_redeemed, tax, delivery_charge, total_amount, idempotency_key, placed_at, cancellable_until)
        VALUES ('BW-2026-00000' || i, v_priya_id, v_addr_priya, 'Priya Sharma', '12, Lake View Road', 'Chennai', 'Tamil Nadu', '600020', 'India', 'DELIVERED', 149.00, 0, 0, 18.41, 40.00, 207.41, gen_random_uuid()::text, NOW() - INTERVAL (i * 30 || ' days'), NOW() - INTERVAL (i * 30 - 2 || ' days'))
        RETURNING id INTO v_order_id;
        INSERT INTO order_items (order_id, book_id, title_snapshot, quantity, unit_price, line_total) VALUES
            (v_order_id, v_minimalism_id, 'Joy of Minimalism', 1, 149.00, 149.00);
        INSERT INTO payments (order_id, method, status, amount, masked_reference, transaction_reference, gateway_response, idempotency_key)
        VALUES (v_order_id, 'WALLET', 'SUCCESS', 207.41, 'GIFT-POINTS', 'TXN-BW-00000' || i, '{"status":"success"}', gen_random_uuid()::text);
        INSERT INTO wallet_transactions (user_id, type, points, reason, order_id)
        VALUES (v_priya_id, 'CREDIT', 4, 'Earned on order BW-2026-00000' || i, v_order_id);
    END LOOP;

    -- Arun's orders
    INSERT INTO orders (order_number, user_id, address_id, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_pin, shipping_country, status, subtotal, discount, gift_points_redeemed, tax, delivery_charge, total_amount, idempotency_key, placed_at, cancellable_until)
    VALUES ('BW-2026-000010', v_arun_id, v_addr_arun, 'Arun Kumar', '45, Residency Road', 'Bengaluru', 'Karnataka', '560038', 'India', 'DELIVERED', 359.00, 100.00, 0, 32.01, 0, 291.01, gen_random_uuid()::text, NOW() - INTERVAL '45 days', NOW() - INTERVAL '43 days')
    RETURNING id INTO v_order_id;
    INSERT INTO order_items (order_id, book_id, title_snapshot, quantity, unit_price, line_total) VALUES
        (v_order_id, v_focus_id, 'The Art of Focus', 1, 359.00, 359.00);
    INSERT INTO payments (order_id, method, status, amount, card_last4, masked_reference, transaction_reference, gateway_response, idempotency_key)
    VALUES (v_order_id, 'CREDIT_CARD', 'SUCCESS', 291.01, '9999', 'XXXX-XXXX-XXXX-9999', 'TXN-BW-000010', '{"status":"success"}', gen_random_uuid()::text);
    INSERT INTO wallet_transactions (user_id, type, points, reason, order_id)
    VALUES (v_arun_id, 'CREDIT', 6, 'Earned on order BW-2026-000010', v_order_id);

    INSERT INTO orders (order_number, user_id, address_id, shipping_name, shipping_line1, shipping_city, shipping_state, shipping_pin, shipping_country, status, subtotal, discount, gift_points_redeemed, tax, delivery_charge, total_amount, idempotency_key, placed_at, cancellable_until)
    VALUES ('BW-2026-000011', v_arun_id, v_addr_arun, 'Arun Kumar', '45, Residency Road', 'Bengaluru', 'Karnataka', '560038', 'India', 'CONFIRMED', 299.00, 0, 0, 36.94, 0, 335.94, gen_random_uuid()::text, NOW() - INTERVAL '3 hours', NOW() + INTERVAL '45 hours')
    RETURNING id INTO v_order_id;
    INSERT INTO order_items (order_id, book_id, title_snapshot, quantity, unit_price, line_total) VALUES
        (v_order_id, v_midnight_id, 'The Midnight Hour', 1, 299.00, 299.00);
    INSERT INTO payments (order_id, method, status, amount, card_last4, masked_reference, transaction_reference, gateway_response, idempotency_key)
    VALUES (v_order_id, 'CREDIT_CARD', 'SUCCESS', 335.94, '5678', 'XXXX-XXXX-XXXX-5678', 'TXN-BW-000011', '{"status":"success"}', gen_random_uuid()::text);
END $$;

-- Sample reviews
INSERT INTO reviews (book_id, user_id, rating, body)
SELECT b.id, u.id, rv.rating, rv.body
FROM (VALUES
    ('the-art-of-focus',   'priya@example.com',   5, 'Changed how I work. The time-blocking chapter alone is worth the price.'),
    ('the-art-of-focus',   'arun@example.com',    4, 'Very practical. Some sections feel repetitive but overall excellent.'),
    ('joy-of-minimalism',  'priya@example.com',   5, 'Funny, honest and surprisingly useful. Best book on the topic.'),
    ('the-midnight-hour',  'arun@example.com',    5, 'Read it in one sitting. The ending is perfect.'),
    ('beneath-the-stars',  'priya@example.com',   5, 'I cried. Multiple times. A beautiful book.'),
    ('the-art-of-learning','arun@example.com',    4, 'Dense but rewarding. The chess analogies really work.'),
    ('the-final-frontier', 'priya@example.com',   4, 'Technically accurate and genuinely thrilling. Rare combination.'),
    ('the-lost-kitten',    'priya@example.com',   5, 'Read this to my daughter. She asked for it again the next night.'),
    ('the-mughal-code',    'arun@example.com',    4, 'History writing at its most gripping. Couldn''t put it down.'),
    ('slow-roads',         'priya@example.com',   5, 'This is the India travel writing I have been waiting for.'),
    ('curry-without-fear', 'arun@example.com',    5, 'Actually cooked from this. The Kerala fish curry is perfect.'),
    ('dark-protocol',      'priya@example.com',   4, 'Frighteningly plausible. Read it on a work trip and couldn''t sleep.'),
    ('the-gene-machine',   'arun@example.com',    4, 'Explains CRISPR better than any textbook I have read.'),
    ('still-water',        'priya@example.com',   5, 'The most honest collection of grief poems I have found.'),
    ('the-city-of-mirrors','arun@example.com',    5, 'A modern Indian epic. Deserves to be read in schools.'),
    ('every-goodbye',      'priya@example.com',   4, 'Warm and moving. The airport scene in chapter three is unforgettable.'),
    ('the-algorithm',      'arun@example.com',    4, 'Scary and important. Changed how I use my phone.'),
    ('starfall',           'priya@example.com',   5, 'The magic system is original and the heroine earns everything.'),
    ('between-two-worlds', 'arun@example.com',    5, 'The best YA novel I have read since I stopped being a YA.'),
    ('panel-by-panel',     'priya@example.com',   5, 'Art and story at the same extraordinary level.'),
    ('the-glass-house',    'arun@example.com',    4, 'Tight plotting and a detective I want to read more of.'),
    ('mango-summer',       'priya@example.com',   5, 'Warm and sensory and completely joyful.'),
    ('the-bankers-gambit', 'arun@example.com',    4, 'Pacy and authentic. Subramanian really knows banks.'),
    ('rasam-and-revolutions','priya@example.com', 4, 'Funny and sharp. The essay on cricket is the best piece of sports writing I have read.'),
    ('night-market',       'arun@example.com',    5, 'Made me hungry on every page. The portraits are extraordinary.'),
    ('the-night-bus',      'priya@example.com',   5, 'Funny, moving, perfectly observed. Read it in an hour.'),
    ('monsoon-letters',    'arun@example.com',    5, 'One of the most honest memoirs about being a woman in science.'),
    ('half-light',         'priya@example.com',   5, 'Read one every morning for a week. Exactly what I needed.'),
    ('the-honest-plate',   'arun@example.com',    5, 'Actually tested five recipes. All excellent. This is the cookbook I wanted.'),
    ('the-lost-kitten',    'arun@example.com',    5, 'Perfect book for my nephew. Simple, warm and beautifully illustrated.'),
    ('the-wandering-monk', 'priya@example.com',   4, 'Unexpectedly funny and unexpectedly moving. The ending is quiet and perfect.'),
    ('circuit-breaker',    'arun@example.com',    4, 'Fastest-paced thriller I have read this year.'),
    ('the-bones-of-the-earth','priya@example.com',5, 'Hard SF that does not sacrifice character. Laura Mitchell at her best.'),
    ('learn-hindi-30-days','arun@example.com',    4, 'Was able to have a basic conversation at day 25. It works.'),
    ('the-village-clinic', 'priya@example.com',   5, 'Essential and moving. Nita Ambani-Rao writes like she has nothing left to prove.'),
    ('echoes-of-the-raj',  'arun@example.com',    4, 'Made me look at government buildings differently. Excellent research.'),
    ('the-ocean-thinks',   'priya@example.com',   5, 'The best philosophy book I have read: curious, humble and genuinely new.'),
    ('the-spice-route',    'arun@example.com',    5, 'History and food and beautiful writing. I cooked every recipe.'),
    ('the-cartographers-daughter','priya@example.com',5,'A historical thriller with a heroine I would follow anywhere.'),
    ('the-reluctant-saint','arun@example.com',    5, 'A biography that reads like a novel. Narayan Guru deserves this treatment.')
) AS rv(book_slug, user_email, rating, body)
JOIN books b ON b.slug = rv.book_slug
JOIN users u ON u.email = rv.user_email;

-- Update average ratings after inserting reviews
UPDATE books b
SET average_rating = ROUND((
    SELECT AVG(r.rating)::NUMERIC FROM reviews r WHERE r.book_id = b.id
), 1)
WHERE EXISTS (SELECT 1 FROM reviews r WHERE r.book_id = b.id);
