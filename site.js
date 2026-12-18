const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });

  navLinks.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
}

document.querySelectorAll('[data-year]').forEach((item) => {
  item.textContent = new Date().getFullYear();
});

const socialIcons = {
  instagram: {
    label: 'Queenie’s on Instagram',
    viewBox: '0 0 448 512',
    path: 'M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z'
  },
  facebook: {
    label: 'Queenie’s on Facebook',
    viewBox: '0 0 320 512',
    path: 'M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z'
  },
  tiktok: {
    label: 'Queenie’s on TikTok',
    viewBox: '0 0 448 512',
    path: 'M448 209.91a210.06 210.06 0 0 1-122.77-39.25v178.72A162.55 162.55 0 1 1 185 188.31v89.89a74.62 74.62 0 1 0 52.23 71.18V0h88a121.18 121.18 0 0 0 1.86 22.17A122.18 122.18 0 0 0 381 102.39a121.43 121.43 0 0 0 67 20.14Z'
  }
};

document.querySelectorAll('.footer-social a, .social-placeholder a').forEach((link) => {
  const href = link.getAttribute('href') || '';
  const platform = href.includes('instagram') ? 'instagram' : href.includes('facebook') ? 'facebook' : href.includes('tiktok') ? 'tiktok' : '';
  if (!platform) return;
  const icon = socialIcons[platform];
  link.classList.add('social-icon-link', platform);
  link.setAttribute('aria-label', icon.label);
  link.setAttribute('title', icon.label);
  link.innerHTML = `<svg viewBox="${icon.viewBox}" aria-hidden="true" focusable="false"><path d="${icon.path}"></path></svg>`;
});

const translations = {
  es: {
    'Skip to content': 'Saltar al contenido',
    'Language': 'Idioma',
    'Menu': 'Menú',
    'Home': 'Inicio',
    'Drinks & What’s On': 'Bebidas y eventos',
    'Visit Us': 'Visítanos',
    'Meet': 'Descubre',
    'A premium, relaxed LGBTQ+ cocktail bar in the heart of Playa del Inglés—made for beautifully mixed drinks, good music and easy conversation.': 'Un bar de cócteles LGBTQ+ premium y relajado en el corazón de Playa del Inglés, creado para disfrutar de cócteles bien preparados, buena música y conversaciones agradables.',
    'Explore Queenie’s': 'Descubre Queenie’s',
    'Find us in the Yumbo': 'Encuéntranos en el Yumbo',
    'The Queenie’s mood': 'El ambiente de Queenie’s',
    'Premium without the pretence.': 'Calidad premium, sin pretensiones.',
    'Come as you are, settle in and enjoy a calmer corner of the Yumbo—welcoming, sociable and proudly LGBTQ+.': 'Ven tal como eres, ponte cómodo y disfruta de un rincón más tranquilo del Yumbo: acogedor, sociable y orgullosamente LGBTQ+.',
    'Cocktails': 'Cócteles',
    'Mixed with care': 'Preparados con mimo',
    'Classics, signature serves, Pride specials and a regularly changing cocktail of the month.': 'Clásicos, cócteles de autor, especiales Pride y un cóctel del mes que cambia regularmente.',
    'Atmosphere': 'Ambiente',
    'Relaxed by design': 'Diseñado para relajarse',
    'A wide range of music videos spanning genres and decades—something for everyone—in an electric-blue and purple setting made for comfortable conversation.': 'Una amplia selección de videoclips de distintos géneros y décadas, con algo para todos, en un ambiente azul eléctrico y morado pensado para conversar cómodamente.',
    'Everyone welcome': 'Todo el mundo es bienvenido',
    'Friendly & inclusive': 'Amable e inclusivo',
    'A proudly LGBTQ+ venue for visitors, locals, friends—and well-behaved four-legged companions.': 'Un espacio orgullosamente LGBTQ+ para visitantes, residentes, amigos y compañeros de cuatro patas bien educados.',
    'Planned opening hours': 'Horario previsto',
    'Early drinks. Great evenings.': 'Copas desde temprano. Grandes noches.',
    'We plan to open from late afternoon, giving you somewhere polished and welcoming before the Yumbo evening gets into full swing.': 'Tenemos previsto abrir desde última hora de la tarde, ofreciéndote un lugar elegante y acogedor antes de que la noche del Yumbo esté en pleno apogeo.',
    'Typical opening': 'Apertura habitual',
    'Typical closing': 'Cierre habitual',
    'Peak events': 'Eventos especiales',
    'Later where permitted': 'Hasta más tarde cuando esté permitido',
    'Final opening days and confirmed hours will be published here before launch.': 'Los días y horarios definitivos se publicarán aquí antes de la apertura.',
    'Good drinks.': 'Buenas copas.',
    'Great nights.': 'Grandes noches.',
    'Queenie’s is being created around thoughtful cocktails, relaxed service and entertainment that brings people together without taking over the room.': 'Queenie’s nace alrededor de cócteles cuidados, un servicio relajado y entretenimiento que une a la gente sin dominar el ambiente.',
    'At the bar': 'En la barra',
    'A cocktail for every mood.': 'Un cóctel para cada momento.',
    'The full menu is still being perfected. Here is what you can expect when we open.': 'Seguimos perfeccionando la carta completa. Esto es lo que podrás encontrar cuando abramos.',
    'Signatures': 'De autor',
    'Only at Queenie’s': 'Solo en Queenie’s',
    'Distinctive house cocktails with premium spirits, considered flavours and unapologetically colourful presentation.': 'Cócteles exclusivos de la casa con destilados premium, sabores bien pensados y presentaciones llenas de color.',
    'Favourites': 'Favoritos',
    'Classics, properly made': 'Clásicos, bien preparados',
    'Well-known cocktails served with consistency, generous hospitality and no unnecessary fuss.': 'Cócteles conocidos, preparados con constancia, hospitalidad y sin complicaciones innecesarias.',
    'Something different': 'Algo diferente',
    'Seasonal specials': 'Especiales de temporada',
    'Pride-themed serves, a cocktail of the month and alcohol-free choices worth getting excited about.': 'Cócteles temáticos Pride, un cóctel del mes y opciones sin alcohol que realmente apetecen.',
    'What’s on': 'Qué hay',
    'Reasons to come back.': 'Razones para volver.',
    'Play': 'Juega',
    'Music bingo': 'Bingo musical',
    'Coming soon': 'Próximamente',
    'Familiar songs, a little friendly competition and a lively Queenie’s finish.': 'Canciones conocidas, un poco de competición amistosa y un final animado al estilo Queenie’s.',
    'Gather': 'Reúnete',
    'Sunday Funday': 'Sunday Funday',
    'We turn the vibe up a little with club anthems, dancefloor classics and a touch of that irresistible Spanish-night energy.': 'Subimos un poco el ambiente con himnos de club, clásicos de la pista de baile y un toque de esa irresistible energía de las noches españolas.',
    'Celebrate': 'Celebra',
    'Special nights': 'Noches especiales',
    'Occasional DJs, artists and themed events, announced as the calendar develops.': 'DJs, artistas y eventos temáticos ocasionales que anunciaremos a medida que avance el calendario.',
    'Plan your visit': 'Planea tu visita',
    'Visit Queenie’s': 'Visita Queenie’s',
    'Find your way': 'Encuentra el camino',
    'to us.': 'hasta nosotros.',
    'We’re on the second floor of the Yumbo Centre, close to the main square in Playa del Inglés.': 'Estamos en la segunda planta del Centro Yumbo, cerca de la plaza principal de Playa del Inglés.',
    'Open in Google Maps': 'Abrir en Google Maps',
    'Address': 'Dirección',
    'Second Floor, Sector 5': 'Segunda planta, Sector 5',
    'Gran Canaria, Spain': 'Gran Canaria, España',
    'Where to look': 'Dónde encontrarnos',
    'Above Wunderbar, near the main square.': 'Encima de Wunderbar, cerca de la plaza principal.',
    'Opening': 'Apertura',
    'Contact': 'Contacto',
    'Email and WhatsApp details will be added before opening.': 'Añadiremos el correo electrónico y WhatsApp antes de abrir.',
    'Accessibility': 'Accesibilidad',
    'Planning your visit.': 'Planifica tu visita.',
    'Queenie’s is on the second floor of the Yumbo Centre. The centre has lift access between levels, though routes and lift availability can vary. Contact details will be added before opening so guests can check their individual access needs with us directly.': 'Queenie’s está en la segunda planta del Centro Yumbo. El centro dispone de ascensores entre plantas, aunque las rutas y su disponibilidad pueden variar. Añadiremos nuestros datos de contacto antes de abrir para que cada persona pueda consultarnos directamente sus necesidades de acceso.',
    'Stay connected': 'Mantente al día',
    'Follow Queenie’s': 'Sigue a Queenie’s',
    'Follow our official channels for opening updates, drinks, entertainment and everything happening at Queenie’s.': 'Sigue nuestros canales oficiales para conocer las novedades sobre la apertura, las bebidas, el entretenimiento y todo lo que ocurre en Queenie’s.',
    'Social media': 'Redes sociales',
    'Primary navigation': 'Navegación principal',
    'Open navigation': 'Abrir navegación',
    'Queenie’s home': 'Inicio de Queenie’s',
    'Queenie’s neon Q': 'Logotipo de neón de Queenie’s',
    'Stylised location marker for Queenie’s in the Yumbo Centre': 'Marcador de ubicación de Queenie’s en el Centro Yumbo',
    'Queenie’s social media': 'Redes sociales de Queenie’s',
    'Queenie’s on Instagram': 'Queenie’s en Instagram',
    'Queenie’s on Facebook': 'Queenie’s en Facebook',
    'Queenie’s on TikTok': 'Queenie’s en TikTok'
  },
  de: {
    'Skip to content': 'Zum Inhalt springen',
    'Language': 'Sprache',
    'Menu': 'Menü',
    'Home': 'Startseite',
    'Drinks & What’s On': 'Drinks & Programm',
    'Visit Us': 'Besuche uns',
    'Meet': 'Entdecke',
    'A premium, relaxed LGBTQ+ cocktail bar in the heart of Playa del Inglés—made for beautifully mixed drinks, good music and easy conversation.': 'Eine hochwertige, entspannte LGBTQ+ Cocktailbar im Herzen von Playa del Inglés – für hervorragend gemixte Drinks, gute Musik und ungezwungene Gespräche.',
    'Explore Queenie’s': 'Queenie’s entdecken',
    'Find us in the Yumbo': 'Finde uns im Yumbo',
    'The Queenie’s mood': 'Das Queenie’s Gefühl',
    'Premium without the pretence.': 'Premium, aber ungezwungen.',
    'Come as you are, settle in and enjoy a calmer corner of the Yumbo—welcoming, sociable and proudly LGBTQ+.': 'Komm, wie du bist, mach es dir bequem und genieße eine ruhigere Ecke des Yumbo – herzlich, gesellig und stolz LGBTQ+.',
    'Cocktails': 'Cocktails',
    'Mixed with care': 'Mit Sorgfalt gemixt',
    'Classics, signature serves, Pride specials and a regularly changing cocktail of the month.': 'Klassiker, Signature Drinks, Pride Specials und ein regelmäßig wechselnder Cocktail des Monats.',
    'Atmosphere': 'Atmosphäre',
    'Relaxed by design': 'Entspannung mit Konzept',
    'A wide range of music videos spanning genres and decades—something for everyone—in an electric-blue and purple setting made for comfortable conversation.': 'Eine große Auswahl an Musikvideos aus verschiedenen Genres und Jahrzehnten – für jeden etwas – in einem elektrisierend blauen und violetten Ambiente, das zu entspannten Gesprächen einlädt.',
    'Everyone welcome': 'Alle sind willkommen',
    'Friendly & inclusive': 'Herzlich & inklusiv',
    'A proudly LGBTQ+ venue for visitors, locals, friends—and well-behaved four-legged companions.': 'Ein stolzer LGBTQ+ Treffpunkt für Urlauber, Einheimische, Freunde und gut erzogene Vierbeiner.',
    'Planned opening hours': 'Geplante Öffnungszeiten',
    'Early drinks. Great evenings.': 'Frühe Drinks. Großartige Abende.',
    'We plan to open from late afternoon, giving you somewhere polished and welcoming before the Yumbo evening gets into full swing.': 'Wir planen, ab dem späten Nachmittag zu öffnen – ein stilvoller, einladender Ort, bevor der Abend im Yumbo richtig beginnt.',
    'Typical opening': 'Übliche Öffnung',
    'Typical closing': 'Üblicher Schluss',
    'Peak events': 'Besondere Events',
    'Later where permitted': 'Später, sofern erlaubt',
    'Final opening days and confirmed hours will be published here before launch.': 'Die endgültigen Öffnungstage und bestätigten Zeiten werden vor der Eröffnung hier veröffentlicht.',
    'Good drinks.': 'Gute Drinks.',
    'Great nights.': 'Großartige Nächte.',
    'Queenie’s is being created around thoughtful cocktails, relaxed service and entertainment that brings people together without taking over the room.': 'Queenie’s entsteht rund um durchdachte Cocktails, entspannten Service und Unterhaltung, die Menschen zusammenbringt, ohne den Raum zu beherrschen.',
    'At the bar': 'An der Bar',
    'A cocktail for every mood.': 'Ein Cocktail für jede Stimmung.',
    'The full menu is still being perfected. Here is what you can expect when we open.': 'Die vollständige Karte wird noch perfektioniert. Darauf kannst du dich zur Eröffnung freuen.',
    'Signatures': 'Signatures',
    'Only at Queenie’s': 'Nur bei Queenie’s',
    'Distinctive house cocktails with premium spirits, considered flavours and unapologetically colourful presentation.': 'Unverwechselbare Hauscocktails mit Premium-Spirituosen, ausgewogenen Aromen und farbenfroher Präsentation.',
    'Favourites': 'Favoriten',
    'Classics, properly made': 'Klassiker, richtig gemacht',
    'Well-known cocktails served with consistency, generous hospitality and no unnecessary fuss.': 'Bekannte Cocktails, zuverlässig serviert, mit herzlicher Gastfreundschaft und ohne unnötigen Schnickschnack.',
    'Something different': 'Etwas Besonderes',
    'Seasonal specials': 'Saisonale Specials',
    'Pride-themed serves, a cocktail of the month and alcohol-free choices worth getting excited about.': 'Pride-Drinks, ein Cocktail des Monats und alkoholfreie Alternativen, auf die man sich freuen kann.',
    'What’s on': 'Programm',
    'Reasons to come back.': 'Gründe, wiederzukommen.',
    'Play': 'Spielen',
    'Music bingo': 'Musik-Bingo',
    'Coming soon': 'Demnächst',
    'Familiar songs, a little friendly competition and a lively Queenie’s finish.': 'Bekannte Songs, ein wenig freundschaftlicher Wettbewerb und ein schwungvolles Queenie’s Finale.',
    'Gather': 'Zusammenkommen',
    'Sunday Funday': 'Sunday Funday',
    'We turn the vibe up a little with club anthems, dancefloor classics and a touch of that irresistible Spanish-night energy.': 'Wir drehen die Stimmung ein wenig auf – mit Clubhymnen, Dancefloor-Klassikern und einem Hauch unwiderstehlicher spanischer Nachtenergie.',
    'Celebrate': 'Feiern',
    'Special nights': 'Besondere Nächte',
    'Occasional DJs, artists and themed events, announced as the calendar develops.': 'Gelegentliche DJs, Künstler und Themenabende werden angekündigt, sobald das Programm steht.',
    'Plan your visit': 'Besuch planen',
    'Visit Queenie’s': 'Besuche Queenie’s',
    'Find your way': 'Finde den Weg',
    'to us.': 'zu uns.',
    'We’re on the second floor of the Yumbo Centre, close to the main square in Playa del Inglés.': 'Du findest uns im zweiten Stock des Yumbo Centre, nahe dem Hauptplatz in Playa del Inglés.',
    'Open in Google Maps': 'In Google Maps öffnen',
    'Address': 'Adresse',
    'Second Floor, Sector 5': 'Zweiter Stock, Sektor 5',
    'Gran Canaria, Spain': 'Gran Canaria, Spanien',
    'Where to look': 'Wo du uns findest',
    'Above Wunderbar, near the main square.': 'Über der Wunderbar, nahe dem Hauptplatz.',
    'Opening': 'Eröffnung',
    'Contact': 'Kontakt',
    'Email and WhatsApp details will be added before opening.': 'E-Mail- und WhatsApp-Kontaktdaten werden vor der Eröffnung ergänzt.',
    'Accessibility': 'Barrierefreiheit',
    'Planning your visit.': 'Plane deinen Besuch.',
    'Queenie’s is on the second floor of the Yumbo Centre. The centre has lift access between levels, though routes and lift availability can vary. Contact details will be added before opening so guests can check their individual access needs with us directly.': 'Queenie’s befindet sich im zweiten Stock des Yumbo Centre. Das Zentrum verfügt über Aufzüge zwischen den Ebenen, Wege und Verfügbarkeit können jedoch variieren. Vor der Eröffnung ergänzen wir Kontaktdaten, damit Gäste ihre individuellen Zugangsbedürfnisse direkt mit uns klären können.',
    'Stay connected': 'Bleib auf dem Laufenden',
    'Follow Queenie’s': 'Folge Queenie’s',
    'Follow our official channels for opening updates, drinks, entertainment and everything happening at Queenie’s.': 'Folge unseren offiziellen Kanälen für Neuigkeiten zur Eröffnung, zu Drinks, Unterhaltung und allem, was bei Queenie’s passiert.',
    'Social media': 'Soziale Medien',
    'Primary navigation': 'Hauptnavigation',
    'Open navigation': 'Navigation öffnen',
    'Queenie’s home': 'Queenie’s Startseite',
    'Queenie’s neon Q': 'Queenie’s Neonlogo',
    'Stylised location marker for Queenie’s in the Yumbo Centre': 'Stilisierte Standortmarkierung für Queenie’s im Yumbo Centre',
    'Queenie’s social media': 'Queenie’s soziale Medien',
    'Queenie’s on Instagram': 'Queenie’s auf Instagram',
    'Queenie’s on Facebook': 'Queenie’s auf Facebook',
    'Queenie’s on TikTok': 'Queenie’s auf TikTok'
  }
};


const translatedTitles = {
  'Queenie’s Cocktail Bar | Yumbo Centre': { es: 'Queenie’s Cocktail Bar | Centro Yumbo', de: 'Queenie’s Cocktail Bar | Yumbo Centre' },
  'Drinks & What’s On | Queenie’s': { es: 'Bebidas y eventos | Queenie’s', de: 'Drinks & Programm | Queenie’s' },
  'Visit Us | Queenie’s Cocktail Bar': { es: 'Visítanos | Queenie’s Cocktail Bar', de: 'Besuche uns | Queenie’s Cocktail Bar' }
};

const translatedDescriptions = {
  'Queenie’s Cocktail Bar — premium cocktails and a relaxed, welcoming atmosphere in the Yumbo Centre, Playa del Inglés.': { es: 'Queenie’s Cocktail Bar: cócteles premium y un ambiente relajado y acogedor en el Centro Yumbo, Playa del Inglés.', de: 'Queenie’s Cocktail Bar – Premium-Cocktails und eine entspannte, einladende Atmosphäre im Yumbo Centre, Playa del Inglés.' },
  'Find Queenie’s Cocktail Bar on the second floor of the Yumbo Centre in Playa del Inglés, Gran Canaria.': { es: 'Encuentra Queenie’s Cocktail Bar en la segunda planta del Centro Yumbo, en Playa del Inglés, Gran Canaria.', de: 'Du findest Queenie’s Cocktail Bar im zweiten Stock des Yumbo Centre in Playa del Inglés, Gran Canaria.' }
};

translations.fr = {
  "Skip to content": "Aller au contenu",
  "Language": "Langue",
  "Menu": "Menu",
  "Home": "Accueil",
  "Drinks & What’s On": "Boissons et événements",
  "Visit Us": "Nous trouver",
  "Meet": "Découvrez",
  "A premium, relaxed LGBTQ+ cocktail bar in the heart of Playa del Inglés—made for beautifully mixed drinks, good music and easy conversation.": "Un bar à cocktails LGBTQ+ haut de gamme et décontracté au cœur de Playa del Inglés, pour savourer de délicieux cocktails, écouter de la bonne musique et discuter en toute simplicité.",
  "Explore Queenie’s": "Découvrez Queenie’s",
  "Find us in the Yumbo": "Retrouvez-nous au Yumbo",
  "The Queenie’s mood": "L’esprit Queenie’s",
  "Premium without the pretence.": "Le raffinement, sans prétention.",
  "Come as you are, settle in and enjoy a calmer corner of the Yumbo—welcoming, sociable and proudly LGBTQ+.": "Venez comme vous êtes, installez-vous et profitez d’un coin plus calme du Yumbo : accueillant, convivial et fièrement LGBTQ+.",
  "Cocktails": "Cocktails",
  "Mixed with care": "Préparés avec soin",
  "Classics, signature serves, Pride specials and a regularly changing cocktail of the month.": "Des classiques, des créations maison, des spécialités Pride et un cocktail du mois régulièrement renouvelé.",
  "Atmosphere": "Ambiance",
  "Relaxed by design": "Pensé pour se détendre",
  "A wide range of music videos spanning genres and decades—something for everyone—in an electric-blue and purple setting made for comfortable conversation.": "Un vaste choix de clips musicaux de tous les styles et de toutes les époques, pour tous les goûts, dans un décor bleu électrique et violet propice à la conversation.",
  "Everyone welcome": "Tout le monde est bienvenu",
  "Friendly & inclusive": "Convivial et inclusif",
  "A proudly LGBTQ+ venue for visitors, locals, friends—and well-behaved four-legged companions.": "Un lieu fièrement LGBTQ+ pour les visiteurs, les habitants, les amis et les compagnons à quatre pattes bien élevés.",
  "Planned opening hours": "Horaires prévus",
  "Early drinks. Great evenings.": "Un verre dès l’après-midi. De belles soirées.",
  "We plan to open from late afternoon, giving you somewhere polished and welcoming before the Yumbo evening gets into full swing.": "Nous prévoyons d’ouvrir en fin d’après-midi, pour vous offrir un cadre élégant et accueillant avant que la soirée ne batte son plein au Yumbo.",
  "Typical opening": "Ouverture habituelle",
  "Typical closing": "Fermeture habituelle",
  "Peak events": "Grands événements",
  "Later where permitted": "Plus tard si autorisé",
  "Final opening days and confirmed hours will be published here before launch.": "Les jours et horaires d’ouverture définitifs seront publiés ici avant l’ouverture.",
  "Good drinks.": "De bons cocktails.",
  "Great nights.": "De belles soirées.",
  "Queenie’s is being created around thoughtful cocktails, relaxed service and entertainment that brings people together without taking over the room.": "Queenie’s prend forme autour de cocktails soignés, d’un service décontracté et d’animations qui rassemblent sans envahir l’espace.",
  "At the bar": "Au bar",
  "A cocktail for every mood.": "Un cocktail pour chaque envie.",
  "The full menu is still being perfected. Here is what you can expect when we open.": "Nous peaufinons encore la carte complète. Voici ce qui vous attend à l’ouverture.",
  "Signatures": "Créations maison",
  "Only at Queenie’s": "Seulement chez Queenie’s",
  "Distinctive house cocktails with premium spirits, considered flavours and unapologetically colourful presentation.": "Des cocktails maison uniques, des spiritueux haut de gamme, des saveurs équilibrées et une présentation résolument colorée.",
  "Favourites": "Les incontournables",
  "Classics, properly made": "Des classiques bien préparés",
  "Well-known cocktails served with consistency, generous hospitality and no unnecessary fuss.": "Des cocktails appréciés, préparés avec régularité, servis avec générosité et sans complications inutiles.",
  "Something different": "Envie d’autre chose",
  "Seasonal specials": "Spécialités de saison",
  "Pride-themed serves, a cocktail of the month and alcohol-free choices worth getting excited about.": "Des cocktails sur le thème de la Pride, un cocktail du mois et des options sans alcool qui donnent envie.",
  "What’s on": "Au programme",
  "Reasons to come back.": "De bonnes raisons de revenir.",
  "Play": "Jouez",
  "Music bingo": "Bingo musical",
  "Coming soon": "Bientôt",
  "Familiar songs, a little friendly competition and a lively Queenie’s finish.": "Des chansons connues, un peu de compétition amicale et un final animé à la Queenie’s.",
  "Gather": "Retrouvons-nous",
  "Sunday Funday": "Sunday Funday",
  "Queenie’s Sunday Sessions": "Queenie’s Sunday Sessions",
  "We turn the vibe up a little with club anthems, dancefloor classics and a touch of that irresistible Spanish-night energy.": "On fait monter l’ambiance avec des hymnes de club, des classiques du dancefloor et une touche de cette irrésistible énergie des nuits espagnoles.",
  "Celebrate": "Célébrez",
  "Special nights": "Soirées spéciales",
  "Occasional DJs, artists and themed events, announced as the calendar develops.": "Des DJ, des artistes et des soirées à thème ponctuels, annoncés au fil de la programmation.",
  "Plan your visit": "Préparez votre visite",
  "Visit Queenie’s": "Venez chez Queenie’s",
  "Find your way": "Trouvez le chemin",
  "to us.": "jusqu’à nous.",
  "Find your way to us.": "Comment nous trouver.",
  "We’re on the second floor of the Yumbo Centre, close to the main square in Playa del Inglés.": "Nous sommes au deuxième étage du Yumbo Centre, près de la place principale de Playa del Inglés.",
  "Open in Google Maps": "Ouvrir dans Google Maps",
  "Address": "Adresse",
  "Second Floor, Sector 5": "Deuxième étage, secteur 5",
  "Gran Canaria, Spain": "Grande Canarie, Espagne",
  "Where to look": "Où nous trouver",
  "Above Wunderbar, near the main square.": "Au-dessus du Wunderbar, près de la place principale.",
  "Opening": "Ouverture",
  "Contact": "Contact",
  "Email and WhatsApp details will be added before opening.": "Nos coordonnées e-mail et WhatsApp seront ajoutées avant l’ouverture.",
  "Accessibility": "Accessibilité",
  "Planning your visit.": "Préparez votre visite.",
  "Queenie’s is on the second floor of the Yumbo Centre. The centre has lift access between levels, though routes and lift availability can vary. Contact details will be added before opening so guests can check their individual access needs with us directly.": "Queenie’s se trouve au deuxième étage du Yumbo Centre. Des ascenseurs relient les différents niveaux, mais les itinéraires et leur disponibilité peuvent varier. Nos coordonnées seront ajoutées avant l’ouverture pour vous permettre de nous contacter directement au sujet de vos besoins d’accès.",
  "Stay connected": "Gardez le contact",
  "Follow Queenie’s": "Suivez Queenie’s",
  "Follow our official channels for opening updates, drinks, entertainment and everything happening at Queenie’s.": "Suivez nos comptes officiels pour découvrir les actualités de l’ouverture, les boissons, les animations et tout ce qui se passe chez Queenie’s.",
  "Social media": "Réseaux sociaux",
  "Primary navigation": "Navigation principale",
  "Open navigation": "Ouvrir le menu de navigation",
  "Queenie’s home": "Accueil de Queenie’s",
  "Queenie’s neon Q": "Q néon de Queenie’s",
  "Stylised location marker for Queenie’s in the Yumbo Centre": "Repère de localisation de Queenie’s au Yumbo Centre",
  "Queenie’s social media": "Réseaux sociaux de Queenie’s",
  "Queenie’s on Instagram": "Queenie’s sur Instagram",
  "Queenie’s on Facebook": "Queenie’s sur Facebook",
  "Queenie’s on TikTok": "Queenie’s sur TikTok",
};
translations.nl = {
  "Skip to content": "Ga naar inhoud",
  "Language": "Taal",
  "Menu": "Menu",
  "Home": "Home",
  "Drinks & What’s On": "Drankjes & agenda",
  "Visit Us": "Bezoek ons",
  "Meet": "Ontdek",
  "A premium, relaxed LGBTQ+ cocktail bar in the heart of Playa del Inglés—made for beautifully mixed drinks, good music and easy conversation.": "Een ontspannen LGBTQ+ cocktailbar met premiumkwaliteit in het hart van Playa del Inglés, voor heerlijk gemixte drankjes, goede muziek en gezellige gesprekken.",
  "Explore Queenie’s": "Ontdek Queenie’s",
  "Find us in the Yumbo": "Vind ons in het Yumbo",
  "The Queenie’s mood": "De sfeer van Queenie’s",
  "Premium without the pretence.": "Premium, zonder pretenties.",
  "Come as you are, settle in and enjoy a calmer corner of the Yumbo—welcoming, sociable and proudly LGBTQ+.": "Kom zoals je bent, neem plaats en geniet van een rustiger plekje in het Yumbo: gastvrij, gezellig en met trots LGBTQ+.",
  "Cocktails": "Cocktails",
  "Mixed with care": "Met zorg gemixt",
  "Classics, signature serves, Pride specials and a regularly changing cocktail of the month.": "Klassiekers, huiscocktails, Pride-specials en een regelmatig wisselende cocktail van de maand.",
  "Atmosphere": "Sfeer",
  "Relaxed by design": "Gemaakt om te ontspannen",
  "A wide range of music videos spanning genres and decades—something for everyone—in an electric-blue and purple setting made for comfortable conversation.": "Een ruime keuze aan muziekvideo’s uit allerlei genres en decennia, voor ieder wat wils, in een elektrisch blauw en paars decor waar je ontspannen kunt bijpraten.",
  "Everyone welcome": "Iedereen welkom",
  "Friendly & inclusive": "Vriendelijk & inclusief",
  "A proudly LGBTQ+ venue for visitors, locals, friends—and well-behaved four-legged companions.": "Een plek die met trots LGBTQ+ is, voor bezoekers, locals, vrienden en goed opgevoede viervoeters.",
  "Planned opening hours": "Geplande openingstijden",
  "Early drinks. Great evenings.": "Vroeg een drankje. Heerlijke avonden.",
  "We plan to open from late afternoon, giving you somewhere polished and welcoming before the Yumbo evening gets into full swing.": "We zijn van plan vanaf de late namiddag open te gaan, zodat je al terechtkunt op een stijlvolle, gastvrije plek voordat de avond in het Yumbo echt losbarst.",
  "Typical opening": "Gebruikelijke openingstijd",
  "Typical closing": "Gebruikelijke sluitingstijd",
  "Peak events": "Grote evenementen",
  "Later where permitted": "Langer open waar toegestaan",
  "Final opening days and confirmed hours will be published here before launch.": "De definitieve openingsdagen en bevestigde tijden worden hier vóór de opening gepubliceerd.",
  "Good drinks.": "Goede drankjes.",
  "Great nights.": "Geweldige avonden.",
  "Queenie’s is being created around thoughtful cocktails, relaxed service and entertainment that brings people together without taking over the room.": "Bij Queenie’s draait het om zorgvuldig gemaakte cocktails, ontspannen service en entertainment dat mensen samenbrengt zonder de hele ruimte over te nemen.",
  "At the bar": "Aan de bar",
  "A cocktail for every mood.": "Een cocktail voor elke stemming.",
  "The full menu is still being perfected. Here is what you can expect when we open.": "We leggen nog de laatste hand aan de volledige kaart. Dit kun je bij de opening verwachten.",
  "Signatures": "Huiscocktails",
  "Only at Queenie’s": "Alleen bij Queenie’s",
  "Distinctive house cocktails with premium spirits, considered flavours and unapologetically colourful presentation.": "Bijzondere huiscocktails met premiumdistillaten, doordachte smaken en een uitgesproken kleurrijke presentatie.",
  "Favourites": "Favorieten",
  "Classics, properly made": "Klassiekers, goed gemaakt",
  "Well-known cocktails served with consistency, generous hospitality and no unnecessary fuss.": "Bekende cocktails, elke keer met dezelfde kwaliteit, royaal gastheerschap en zonder onnodig gedoe.",
  "Something different": "Iets anders",
  "Seasonal specials": "Seizoensspecials",
  "Pride-themed serves, a cocktail of the month and alcohol-free choices worth getting excited about.": "Drankjes in Pride-thema, een cocktail van de maand en alcoholvrije opties om enthousiast van te worden.",
  "What’s on": "Wat is er te doen",
  "Reasons to come back.": "Redenen om terug te komen.",
  "Play": "Speel mee",
  "Music bingo": "Muziekbingo",
  "Coming soon": "Binnenkort",
  "Familiar songs, a little friendly competition and a lively Queenie’s finish.": "Bekende nummers, een beetje vriendschappelijke competitie en een bruisende afsluiting op z’n Queenie’s.",
  "Gather": "Kom samen",
  "Sunday Funday": "Sunday Funday",
  "Queenie’s Sunday Sessions": "Queenie’s Sunday Sessions",
  "We turn the vibe up a little with club anthems, dancefloor classics and a touch of that irresistible Spanish-night energy.": "We voeren de sfeer een beetje op met clubanthems, dancefloorklassiekers en een vleugje van die onweerstaanbare Spaanse nachtenergie.",
  "Celebrate": "Vier mee",
  "Special nights": "Bijzondere avonden",
  "Occasional DJs, artists and themed events, announced as the calendar develops.": "Af en toe dj’s, artiesten en thema-evenementen, die we aankondigen zodra het programma vorm krijgt.",
  "Plan your visit": "Plan je bezoek",
  "Visit Queenie’s": "Bezoek Queenie’s",
  "Find your way": "Vind de weg",
  "to us.": "naar ons.",
  "Find your way to us.": "Zo vind je ons.",
  "We’re on the second floor of the Yumbo Centre, close to the main square in Playa del Inglés.": "Je vindt ons op de tweede verdieping van het Yumbo Centre, vlak bij het centrale plein in Playa del Inglés.",
  "Open in Google Maps": "Openen in Google Maps",
  "Address": "Adres",
  "Second Floor, Sector 5": "Tweede verdieping, sector 5",
  "Gran Canaria, Spain": "Gran Canaria, Spanje",
  "Where to look": "Waar je ons vindt",
  "Above Wunderbar, near the main square.": "Boven Wunderbar, vlak bij het centrale plein.",
  "Opening": "Opening",
  "Contact": "Contact",
  "Email and WhatsApp details will be added before opening.": "Ons e-mailadres en WhatsApp-nummer worden vóór de opening toegevoegd.",
  "Accessibility": "Toegankelijkheid",
  "Planning your visit.": "Je bezoek plannen.",
  "Queenie’s is on the second floor of the Yumbo Centre. The centre has lift access between levels, though routes and lift availability can vary. Contact details will be added before opening so guests can check their individual access needs with us directly.": "Queenie’s bevindt zich op de tweede verdieping van het Yumbo Centre. Er zijn liften tussen de verdiepingen, maar routes en de beschikbaarheid van liften kunnen variëren. Onze contactgegevens worden vóór de opening toegevoegd, zodat je specifieke toegankelijkheidsbehoeften rechtstreeks met ons kunt bespreken.",
  "Stay connected": "Blijf op de hoogte",
  "Follow Queenie’s": "Volg Queenie’s",
  "Follow our official channels for opening updates, drinks, entertainment and everything happening at Queenie’s.": "Volg onze officiële kanalen voor nieuws over de opening, drankjes, entertainment en alles wat er bij Queenie’s gebeurt.",
  "Social media": "Sociale media",
  "Primary navigation": "Hoofdnavigatie",
  "Open navigation": "Navigatie openen",
  "Queenie’s home": "Queenie’s startpagina",
  "Queenie’s neon Q": "Queenie’s neon-Q",
  "Stylised location marker for Queenie’s in the Yumbo Centre": "Gestileerde locatiemarkering voor Queenie’s in het Yumbo Centre",
  "Queenie’s social media": "Sociale media van Queenie’s",
  "Queenie’s on Instagram": "Queenie’s op Instagram",
  "Queenie’s on Facebook": "Queenie’s op Facebook",
  "Queenie’s on TikTok": "Queenie’s op TikTok",
};

Object.assign(translatedTitles["Queenie’s Cocktail Bar | Yumbo Centre"], {"fr":"Queenie’s Cocktail Bar | Yumbo Centre","nl":"Queenie’s Cocktail Bar | Yumbo Centre"});
Object.assign(translatedTitles["Drinks & What’s On | Queenie’s"], {"fr":"Boissons et événements | Queenie’s","nl":"Drankjes & agenda | Queenie’s"});
Object.assign(translatedTitles["Visit Us | Queenie’s Cocktail Bar"], {"fr":"Nous trouver | Queenie’s Cocktail Bar","nl":"Bezoek ons | Queenie’s Cocktail Bar"});
Object.assign(translatedDescriptions["Queenie’s Cocktail Bar — premium cocktails and a relaxed, welcoming atmosphere in the Yumbo Centre, Playa del Inglés."], {"fr":"Queenie’s Cocktail Bar : des cocktails haut de gamme et une ambiance détendue et accueillante au Yumbo Centre, à Playa del Inglés.","nl":"Queenie’s Cocktail Bar: premiumcocktails en een ontspannen, gastvrije sfeer in het Yumbo Centre, Playa del Inglés."});
Object.assign(translatedDescriptions["Find Queenie’s Cocktail Bar on the second floor of the Yumbo Centre in Playa del Inglés, Gran Canaria."], {"fr":"Retrouvez Queenie’s Cocktail Bar au deuxième étage du Yumbo Centre, à Playa del Inglés, Grande Canarie.","nl":"Je vindt Queenie’s Cocktail Bar op de tweede verdieping van het Yumbo Centre in Playa del Inglés, Gran Canaria."});

Object.assign(translations.es, {
  "Opening very soon · Yumbo Centre": "Apertura muy pronto · Centro Yumbo",
  "Our doors open very soon": "Abrimos muy pronto",
  "We’re ironing out the final technical issues and can’t wait to welcome you with open arms.": "Estamos resolviendo los últimos problemas técnicos y tenemos muchas ganas de recibiros con los brazos abiertos.",
  "Our cocktail menu is coming soon": "Nuestra carta de cócteles estará disponible muy pronto",
  "Opening update": "Novedades sobre la apertura",
  "Queenie’s is opening very soon!": "¡Queenie’s abre muy pronto!",
  "We’re ironing out the final technical issues and can’t wait to share our cocktail menu with you. It’s full of unique, unexpected flavour combinations we’re excited for you to try. We’re so close to opening our doors and welcoming you with open arms.": "Estamos resolviendo los últimos problemas técnicos y tenemos muchas ganas de compartir nuestra carta de cócteles. Está llena de combinaciones de sabores únicas y sorprendentes que estamos deseando que probéis. Ya queda muy poco para abrir nuestras puertas y recibiros con los brazos abiertos.",
  "We’ll share our opening date here as soon as it’s confirmed.": "Publicaremos aquí la fecha de apertura en cuanto esté confirmada.",
  "Opening very soon. We’ll share the date once it’s confirmed.": "Abrimos muy pronto. Anunciaremos la fecha en cuanto esté confirmada."
});
Object.assign(translations.de, {
  "Opening very soon · Yumbo Centre": "Eröffnung in Kürze · Yumbo Centre",
  "Our doors open very soon": "Wir öffnen in Kürze",
  "We’re ironing out the final technical issues and can’t wait to welcome you with open arms.": "Wir beheben die letzten technischen Probleme und freuen uns darauf, euch mit offenen Armen zu empfangen.",
  "Our cocktail menu is coming soon": "Unsere Cocktailkarte kommt bald",
  "Opening update": "Aktuelles zur Eröffnung",
  "Queenie’s is opening very soon!": "Queenie’s öffnet in Kürze!",
  "We’re ironing out the final technical issues and can’t wait to share our cocktail menu with you. It’s full of unique, unexpected flavour combinations we’re excited for you to try. We’re so close to opening our doors and welcoming you with open arms.": "Wir beheben die letzten technischen Probleme und können es kaum erwarten, euch unsere Cocktailkarte zu zeigen. Darauf findet ihr einzigartige, überraschende Geschmackskombinationen, die ihr unbedingt probieren solltet. Bald öffnen wir unsere Türen und empfangen euch mit offenen Armen.",
  "We’ll share our opening date here as soon as it’s confirmed.": "Sobald der Eröffnungstermin feststeht, geben wir ihn hier bekannt.",
  "Opening very soon. We’ll share the date once it’s confirmed.": "Wir öffnen in Kürze. Den Termin geben wir bekannt, sobald er feststeht."
});
Object.assign(translations.fr, {
  "Opening very soon · Yumbo Centre": "Ouverture très prochaine · Yumbo Centre",
  "Our doors open very soon": "Nous ouvrons très bientôt",
  "We’re ironing out the final technical issues and can’t wait to welcome you with open arms.": "Nous réglons les derniers problèmes techniques et avons hâte de vous accueillir à bras ouverts.",
  "Our cocktail menu is coming soon": "Notre carte de cocktails arrive bientôt",
  "Opening update": "Infos sur l’ouverture",
  "Queenie’s is opening very soon!": "Queenie’s ouvre très bientôt !",
  "We’re ironing out the final technical issues and can’t wait to share our cocktail menu with you. It’s full of unique, unexpected flavour combinations we’re excited for you to try. We’re so close to opening our doors and welcoming you with open arms.": "Nous réglons les derniers problèmes techniques et avons hâte de vous faire découvrir notre carte de cocktails. Elle regorge d’associations de saveurs originales et inattendues que nous sommes impatients de vous faire goûter. Nous sommes tout près d’ouvrir nos portes et de vous accueillir à bras ouverts.",
  "We’ll share our opening date here as soon as it’s confirmed.": "Nous annoncerons ici la date d’ouverture dès qu’elle sera confirmée.",
  "Opening very soon. We’ll share the date once it’s confirmed.": "Nous ouvrons très bientôt. Nous annoncerons la date dès qu’elle sera confirmée."
});
Object.assign(translations.nl, {
  "Opening very soon · Yumbo Centre": "Binnenkort open · Yumbo Centre",
  "Our doors open very soon": "We openen heel binnenkort",
  "We’re ironing out the final technical issues and can’t wait to welcome you with open arms.": "We lossen de laatste technische problemen op en kunnen niet wachten om jullie met open armen te ontvangen.",
  "Our cocktail menu is coming soon": "Onze cocktailkaart komt binnenkort",
  "Opening update": "Nieuws over de opening",
  "Queenie’s is opening very soon!": "Queenie’s opent heel binnenkort!",
  "We’re ironing out the final technical issues and can’t wait to share our cocktail menu with you. It’s full of unique, unexpected flavour combinations we’re excited for you to try. We’re so close to opening our doors and welcoming you with open arms.": "We lossen de laatste technische problemen op en kunnen niet wachten om onze cocktailkaart met jullie te delen. Die zit vol unieke, verrassende smaakcombinaties die we jullie graag laten proeven. Het duurt niet lang meer voordat we onze deuren openen en jullie met open armen ontvangen.",
  "We’ll share our opening date here as soon as it’s confirmed.": "Zodra de openingsdatum vaststaat, maken we die hier bekend.",
  "Opening very soon. We’ll share the date once it’s confirmed.": "We openen heel binnenkort. We maken de datum bekend zodra die vaststaat."
});
translatedDescriptions["Explore our cocktail menu and opening updates for Queenie’s Cocktail Bar in the Yumbo Centre."] = {"es":"Descubre nuestra carta de cócteles y las novedades sobre la apertura de Queenie’s Cocktail Bar en el Centro Yumbo.","de":"Entdecke unsere Cocktailkarte und Neuigkeiten zur Eröffnung von Queenie’s Cocktail Bar im Yumbo Centre.","fr":"Découvrez notre carte de cocktails et les dernières nouvelles sur l’ouverture de Queenie’s Cocktail Bar au Yumbo Centre.","nl":"Ontdek onze cocktailkaart en het laatste nieuws over de opening van Queenie’s Cocktail Bar in het Yumbo Centre."};

for (const [source, values] of Object.entries(launchCopy)) {
  ['es','de','fr','nl'].forEach((lang, i) => { translations[lang][source] = values[i]; });
}
translatedTitles['Gallery | Queenie’s'] = {es:'Galería | Queenie’s',de:'Galerie | Queenie’s',fr:'Galerie | Queenie’s',nl:'Galerij | Queenie’s'};
nordicLanguages.forEach((lang, i) => {
  translations[lang] = Object.fromEntries(nordicSite.map(([source,...values]) => [source,values[i].trim()]));
});
const weeklyHoursCopy = [
  ["Festive opening hours","Horario festivo","Öffnungszeiten an den Feiertagen","Horaires des fêtes","Feestdagenopeningstijden","Opnunartími yfir hátíðarnar","Åpningstider i julen","Öppettider under helgerna"],
  ["Christmas Eve, 24 December: 4pm to 11pm","Nochebuena, 24 de diciembre: de 16:00 a 23:00","Heiligabend, 24. Dezember: 16 bis 23 Uhr","Réveillon de Noël, 24 décembre : de 16 h à 23 h","Kerstavond, 24 december: van 16.00 tot 23.00 uur","Aðfangadagur, 24. desember: kl. 16–23","Julaften, 24. desember: kl. 16–23","Julafton, 24 december: kl. 16–23"],
  ["Christmas Day, 25 December: Closed","Navidad, 25 de diciembre: cerrado","1. Weihnachtstag, 25. Dezember: geschlossen","Jour de Noël, 25 décembre : fermé","Eerste kerstdag, 25 december: gesloten","Jóladagur, 25. desember: lokað","Første juledag, 25. desember: stengt","Juldagen, 25 december: stängt"],
  ["New Year’s Eve, 31 December: 7pm to 2am (1 January)","Nochevieja, 31 de diciembre: de 19:00 a 02:00 (1 de enero)","Silvester, 31. Dezember: 19 bis 2 Uhr (1. Januar)","Réveillon du Nouvel An, 31 décembre : de 19 h à 2 h (1er janvier)","Oudejaarsavond, 31 december: van 19.00 tot 02.00 uur (1 januari)","Gamlársdagur, 31. desember: kl. 19 til 02 (1. janúar)","Nyttårsaften, 31. desember: kl. 19 til 02 (1. januar)","Nyårsafton, 31 december: kl. 19 till 02 (1 januari)"],
  ["Queenie’s at the Movies","Queenie’s de cine","Kinoabend bei Queenie’s","Queenie’s fait son cinéma","Filmavond bij Queenie’s","Bíókvöld á Queenie’s","Filmkveld på Queenie’s","Filmkväll på Queenie’s"],
  ["Thursday 17 December 2026 · 6pm–midnight","Jueves 17 de diciembre de 2026 · 18:00–medianoche","Donnerstag, 17. Dezember 2026 · 18 Uhr bis Mitternacht","Jeudi 17 décembre 2026 · 18 h à minuit","Donderdag 17 december 2026 · 18.00 uur tot middernacht","Fimmtudagur 17. desember 2026 · kl. 18 til miðnættis","Torsdag 17. desember 2026 · kl. 18 til midnatt","Torsdag 17 december 2026 · kl. 18 till midnatt"],
  ["A night of iconic movie soundtracks.","Una noche de bandas sonoras de cine inolvidables.","Ein Abend mit legendären Filmsoundtracks.","Une soirée au son des bandes originales de films cultes.","Een avond met iconische filmsoundtracks.","Kvöld með ógleymanlegri kvikmyndatónlist.","En kveld med ikonisk filmmusikk.","En kväll med oförglömlig filmmusik."],
  ["Thursday to Tuesday, 6pm to midnight","De jueves a martes, de 18:00 a medianoche","Donnerstag bis Dienstag, 18 Uhr bis Mitternacht","Du jeudi au mardi, de 18 h à minuit","Donderdag t/m dinsdag, van 18.00 uur tot middernacht","Fimmtudaga til þriðjudaga, frá kl. 18 til miðnættis","Torsdag til tirsdag, fra kl. 18 til midnatt","Torsdag till tisdag, från kl. 18 till midnatt"],
  [
    "Opening hours",
    "Horario",
    "Öffnungszeiten",
    "Horaires",
    "Openingstijden",
    "Opnunartími",
    "Åpningstider",
    "Öppettider"
  ],
  [
    "Open every day, 6pm to midnight",
    "Abierto todos los días de 18:00 a medianoche",
    "Täglich von 18 Uhr bis Mitternacht geöffnet",
    "Ouvert tous les jours de 18 h à minuit",
    "Elke dag open van 18.00 uur tot middernacht",
    "Opið alla daga frá kl. 18 til miðnættis",
    "Åpent hver dag fra kl. 18 til midnatt",
    "Öppet varje dag från kl. 18 till midnatt"
  ],
  [
    "30 November–6 December 2026 only",
    "Solo del 30 de noviembre al 6 de diciembre de 2026",
    "Nur vom 30. November bis 6. Dezember 2026",
    "Du 30 novembre au 6 décembre 2026 uniquement",
    "Alleen van 30 november t/m 6 december 2026",
    "Aðeins 30. nóvember til 6. desember 2026",
    "Gjelder kun 30. november til 6. desember 2026",
    "Gäller endast 30 november till 6 december 2026"
  ],
  [
    "Find us in the corner of the Yumbo: take the slope down from the end of the mini-golf or up between Na Und and Wunderbar.",
    "Estamos en una esquina del Yumbo: baja por la rampa al final del minigolf o sube por la rampa entre Na Und y Wunderbar.",
    "Du findest uns in einer Ecke des Yumbo: Geh die Rampe am Ende der Minigolfanlage hinunter oder zwischen Na Und und Wunderbar hinauf.",
    "Retrouvez-nous dans un coin du Yumbo : descendez la rampe au bout du minigolf ou remontez celle entre Na Und et Wunderbar.",
    "Je vindt ons in de hoek van het Yumbo: neem de helling omlaag aan het einde van de minigolfbaan of omhoog tussen Na Und en Wunderbar.",
    "Við erum í horni Yumbo: farðu niður rampinn við enda minigolfvallarins eða upp rampinn milli Na Und og Wunderbar.",
    "Du finner oss i hjørnet av Yumbo: gå ned rampen ved enden av minigolfbanen eller opp rampen mellom Na Und og Wunderbar.",
    "Du hittar oss i hörnet av Yumbo: gå nerför rampen vid slutet av minigolfbanan eller uppför rampen mellan Na Und och Wunderbar."
  ],
  [
    "Queenie’s weekly opening hours poster",
    "Cartel del horario semanal de Queenie’s",
    "Plakat zu den Wochenöffnungszeiten von Queenie’s",
    "Affiche des horaires de la semaine de Queenie’s",
    "Poster met de openingstijden van Queenie’s voor deze week",
    "Veggspjald með opnunartíma Queenie’s þessa viku",
    "Plakat med ukens åpningstider på Queenie’s",
    "Affisch med veckans öppettider på Queenie’s"
  ]
];
for (const [source, ...values] of weeklyHoursCopy) {
  siteLanguages.slice(1).forEach((language, i) => { translations[language][source] = values[i]; });
}
document.querySelectorAll("[data-expires]").forEach(notice => {
  if (Date.now() >= Date.parse(notice.dataset.expires)) notice.hidden = true;
});
for (const [source, ...values] of [
  [
    "Upcoming events",
    "Próximos eventos",
    "Kommende Veranstaltungen",
    "Événements à venir",
    "Komende evenementen",
    "Viðburðir fram undan",
    "Kommende arrangementer",
    "Kommande evenemang"
  ],
  ["Steps & ABBA Theme Night", "Noche temática de Steps y ABBA", "Steps & ABBA Themenabend", "Soirée à thème Steps et ABBA", "Steps & ABBA-thema-avond", "Steps og ABBA þemakvöld", "Steps og ABBA-temakveld", "Steps och ABBA-temakväll"],
  ["Thursday 10 December 2026 · 6pm–midnight", "Jueves 10 de diciembre de 2026 · 18:00–medianoche", "Donnerstag, 10. Dezember 2026 · 18 Uhr bis Mitternacht", "Jeudi 10 décembre 2026 · 18 h à minuit", "Donderdag 10 december 2026 · 18.00 uur tot middernacht", "Fimmtudagur 10. desember 2026 · kl. 18 til miðnættis", "Torsdag 10. desember 2026 · kl. 18 til midnatt", "Torsdag 10 december 2026 · kl. 18 till midnatt"],
  ["A night of Steps and ABBA hits on the upper floor of the Yumbo Centre.", "Una noche de éxitos de Steps y ABBA en la planta alta del Centro Yumbo.", "Ein Abend mit Hits von Steps und ABBA im Obergeschoss des Yumbo Centre.", "Une soirée avec les tubes de Steps et d’ABBA à l’étage supérieur du centre Yumbo.", "Een avond met hits van Steps en ABBA op de bovenverdieping van het Yumbo Centre.", "Kvöld með smellum frá Steps og ABBA á efri hæð Yumbo Centre.", "En kveld med hits fra Steps og ABBA i øverste etasje på Yumbo Centre.", "En kväll med hits från Steps och ABBA på övre våningen i Yumbo Centre."],
  [
    "Ultimate Quiz Evening",
    "Gran noche de concurso",
    "Der große Quizabend",
    "Grande soirée quiz",
    "Grote quizavond",
    "Stóra spurningakvöldið",
    "Den store quizkvelden",
    "Stora quizkvällen"
  ],
  [
    "Monday 21 December 2026 · 8.30pm (seated by 8pm)",
    "Lunes 21 de diciembre de 2026 · 20:30 (toma asiento antes de las 20:00)",
    "Montag, 21. Dezember 2026 · 20:30 Uhr (bitte bis 20 Uhr Platz nehmen)",
    "Lundi 21 décembre 2026 · 20 h 30 (installez-vous avant 20 h)",
    "Maandag 21 december 2026 · 20.30 uur (neem vóór 20.00 uur plaats)",
    "Mánudagur 21. desember 2026 · kl. 20:30 (verið sest fyrir kl. 20)",
    "Mandag 21. desember 2026 · kl. 20.30 (vær på plass innen kl. 20)",
    "Måndag 21 december 2026 · kl. 20.30 (sitt ner senast kl. 20)"
  ],
  [
    "Hosted by Phil: team quiz (1–4 players), individual music bingo and Open the Box. Free entry with a minimum purchase of one drink per person. Win shots, cocktails and bottles of cava.",
    "Con Phil: concurso por equipos (1–4 personas), bingo musical individual y Open the Box. Entrada gratuita con una consumición mínima por persona. Premios: chupitos, cócteles y botellas de cava.",
    "Mit Phil: Teamquiz (1–4 Personen), Musikbingo für Einzelspieler und Open the Box. Eintritt frei bei mindestens einem Getränk pro Person. Zu gewinnen: Shots, Cocktails und Flaschen Cava.",
    "Avec Phil : quiz par équipes (1 à 4 personnes), bingo musical individuel et Open the Box. Entrée gratuite avec une consommation minimum par personne. À gagner : shots, cocktails et bouteilles de cava.",
    "Met Phil: teamquiz (1–4 spelers), individuele muziekbingo en Open the Box. Gratis toegang bij aankoop van minimaal één drankje per persoon. Win shots, cocktails en flessen cava.",
    "Phil stýrir liðakeppni (1–4 í liði), einstaklingsbingói með tónlist og Open the Box. Ókeypis aðgangur gegn kaupum á minnst einum drykk á mann. Verðlaun: skot, kokteilar og cavaflöskur.",
    "Med Phil: lagquiz (1–4 spillere), individuell musikkbingo og Open the Box. Gratis inngang ved kjøp av minst én drikke per person. Vinn shots, cocktailer og flasker med cava.",
    "Med Phil: lagquiz (1–4 spelare), individuell musikbingo och Open the Box. Fri entré vid köp av minst en dryck per person. Vinn shots, cocktails och flaskor med cava."
  ],
  [
    "New Year’s Eve",
    "Nochevieja",
    "Silvester",
    "Réveillon du Nouvel An",
    "Oudjaarsavond",
    "Gamlárskvöld",
    "Nyttårsaften",
    "Nyårsafton"
  ],
  [
    "Thursday 31 December 2026 · 7pm–2am",
    "Jueves 31 de diciembre de 2026 · 19:00–02:00",
    "Donnerstag, 31. Dezember 2026 · 19–2 Uhr",
    "Jeudi 31 décembre 2026 · 19 h–2 h",
    "Donderdag 31 december 2026 · 19.00–02.00 uur",
    "Fimmtudagur 31. desember 2026 · kl. 19–02",
    "Torsdag 31. desember 2026 · kl. 19–02",
    "Torsdag 31 december 2026 · kl. 19–02"
  ],
  [
    "See in 2027 with a midnight countdown and views over Yumbo Square. Free entry, no reservation needed. Collect a wristband with your first drink before 10pm to claim a complimentary glass of cava.",
    "Da la bienvenida a 2027 con la cuenta atrás de medianoche y vistas a la plaza del Yumbo. Entrada gratuita, sin reserva. Recoge tu pulsera con tu primera consumición antes de las 22:00 para recibir una copa de cava de cortesía.",
    "Begrüße 2027 mit dem Countdown um Mitternacht und Blick auf den Yumbo-Platz. Eintritt frei, keine Reservierung nötig. Hol dir bis 22 Uhr mit deinem ersten Getränk ein Armband für ein kostenloses Glas Cava.",
    "Accueillez 2027 avec le compte à rebours de minuit et une vue sur la place du Yumbo. Entrée gratuite, sans réservation. Prenez votre bracelet avec votre première consommation avant 22 h pour recevoir une coupe de cava offerte.",
    "Verwelkom 2027 met de aftelling om middernacht en uitzicht op het Yumboplein. Gratis toegang, reserveren is niet nodig. Haal vóór 22.00 uur bij je eerste drankje een polsbandje voor een gratis glas cava.",
    "Fagnaðu 2027 með niðurtalningu á miðnætti og útsýni yfir Yumbo-torgið. Ókeypis aðgangur, engin bókun nauðsynleg. Fáðu armband með fyrsta drykknum fyrir kl. 22 til að fá ókeypis cava-glas.",
    "Ønsk 2027 velkommen med nedtelling ved midnatt og utsikt over Yumbo-torget. Gratis inngang, ingen reservasjon nødvendig. Hent armbånd med din første drikke før kl. 22 for å få et gratis glass cava.",
    "Välkomna 2027 med nedräkning vid midnatt och utsikt över Yumbotorget. Fri entré, ingen bokning behövs. Hämta ett armband med din första dryck före kl. 22 för att få ett glas cava utan kostnad."
  ]
]) {
  siteLanguages.slice(1).forEach((language, i) => { translations[language][source] = values[i]; });
}
for (const [language, copy] of Object.entries({
  es: ['Cócteles preparados con esmero, servicio relajado y entretenimiento que une a la gente.'],
  de: ['Sorgfältig gemixte Cocktails, entspannter Service und Unterhaltung, die Menschen zusammenbringt.'],
  fr: ['Des cocktails soignés, un service détendu et des animations qui rassemblent.'],
  nl: ['Zorgvuldig gemaakte cocktails, ontspannen service en entertainment dat mensen samenbrengt.'],
  is: ['Vandaðir kokteilar, afslöppuð þjónusta og skemmtun sem sameinar fólk.', 'Á döfinni'],
  nb: ['Gjennomtenkte cocktailer, avslappet service og underholdning som samler folk.', 'Hva skjer'],
  sv: ['Välgjorda cocktails, avslappnad service och underhållning som för människor samman.', 'Det händer']
})) {
  translations[language]['Thoughtful cocktails, relaxed service and entertainment that brings people together.'] = copy[0];
  if (copy[1]) translations[language]['What’s on'] = copy[1];
}
{
  const [source, ...values] = ["Closed on Wednesdays from 9 December 2026", "Cerrado los miércoles a partir del 9 de diciembre de 2026", "Ab Mittwoch, 9. Dezember 2026, mittwochs geschlossen", "Fermé le mercredi à partir du 9 décembre 2026", "Vanaf 9 december 2026 op woensdag gesloten", "Lokað á miðvikudögum frá 9. desember 2026", "Stengt på onsdager fra 9. desember 2026", "Stängt på onsdagar från 9 december 2026"];
  siteLanguages.slice(1).forEach((language, i) => { translations[language][source] = values[i]; });
}
for (const [source, ...values] of [
  [
    "Solo & Social Sundays",
    "Domingos Solo & Social",
    "Solo & Social am Sonntag",
    "Dimanches Solo & Social",
    "Solo & Social op zondag",
    "Solo & Social á sunnudögum",
    "Solo & Social på søndager",
    "Solo & Social på söndagar"
  ],
  [
    "Every Sunday · 7pm–11pm",
    "Todos los domingos · 19:00–23:00",
    "Jeden Sonntag · 19–23 Uhr",
    "Tous les dimanches · 19 h–23 h",
    "Elke zondag · 19.00–23.00 uur",
    "Alla sunnudaga · kl. 19–23",
    "Hver søndag · kl. 19–23",
    "Varje söndag · kl. 19–23"
  ],
  [
    "The bar opens at 6pm and stays open until midnight.",
    "El bar abre a las 18:00 y cierra a medianoche.",
    "Die Bar öffnet um 18 Uhr und bleibt bis Mitternacht geöffnet.",
    "Le bar ouvre à 18 h et reste ouvert jusqu’à minuit.",
    "De bar opent om 18.00 uur en blijft open tot middernacht.",
    "Barinn opnar kl. 18 og er opinn til miðnættis.",
    "Baren åpner kl. 18 og holder åpent til midnatt.",
    "Baren öppnar kl. 18 och håller öppet till midnatt."
  ],
  [
    "Come alone or with company, meet new people, and stay as long as you like. Enjoy nibbles, games and conversation. Everyone is welcome, regardless of relationship status, age, gender or sexuality.",
    "Ven por tu cuenta o en compañía, conoce gente nueva y quédate el tiempo que quieras. Habrá picoteo, juegos y conversación. Todo el mundo es bienvenido, sea cual sea su situación sentimental, edad, género u orientación sexual.",
    "Komm allein oder in Begleitung, lerne neue Leute kennen und bleib, solange du möchtest. Freu dich auf Snacks, Spiele und Gespräche. Alle sind willkommen, unabhängig von Beziehungsstatus, Alter, Geschlecht oder sexueller Orientierung.",
    "Venez en solo ou en compagnie, rencontrez de nouvelles personnes et restez aussi longtemps que vous le souhaitez. Au programme : grignotages, jeux et discussions. Tout le monde est bienvenu, quels que soient votre situation amoureuse, votre âge, votre genre ou votre orientation sexuelle.",
    "Kom alleen of samen, ontmoet nieuwe mensen en blijf zo lang als je wilt. Geniet van hapjes, spelletjes en gesprekken. Iedereen is welkom, ongeacht relatiestatus, leeftijd, gender of seksuele geaardheid.",
    "Komdu á eigin vegum eða með öðrum, kynnstu nýju fólki og vertu eins lengi og þú vilt. Léttar veitingar, leikir og spjall. Öll eru velkomin, óháð sambandsstöðu, aldri, kyni eða kynhneigð.",
    "Kom alene eller sammen med andre, møt nye mennesker og bli så lenge du vil. Nyt snacks, spill og hyggelige samtaler. Alle er velkomne, uansett sivilstatus, alder, kjønn eller seksuell orientering.",
    "Kom själv eller tillsammans med andra, träffa nya människor och stanna så länge du vill. Njut av tilltugg, spel och samtal. Alla är välkomna, oavsett relationsstatus, ålder, kön eller sexuell läggning."
  ]
]) {
  siteLanguages.slice(1).forEach((language, i) => { translations[language][source] = values[i]; });
}
for (const [source, ...values] of [["80s Theme Night & Quiz","Fiesta y concurso de los 80","80er-Mottoparty & Quiz","Soirée années 80 et quiz","Jaren 80-feest en quiz","80s þemakvöld og spurningakeppni","80-tallskveld og quiz","80-talskväll och quiz"],["Hosted by Sylvester (@sylonstage). Please be seated by 8.30pm. The quiz starts at 9pm.","Con Sylvester (@sylonstage). Toma asiento antes de las 20:30. El concurso empieza a las 21:00.","Mit Sylvester (@sylonstage). Bitte bis 20:30 Uhr Platz nehmen. Das Quiz beginnt um 21 Uhr.","Avec Sylvester (@sylonstage). Merci de vous installer avant 20 h 30. Le quiz commence à 21 h.","Met Sylvester (@sylonstage). Neem uiterlijk om 20.30 uur plaats. De quiz begint om 21.00 uur.","Sylvester (@sylonstage) stýrir kvöldinu. Takið sæti fyrir kl. 20:30. Keppnin hefst kl. 21:00.","Med Sylvester (@sylonstage). Ta plass senest kl. 20.30. Quizen starter kl. 21.00.","Med Sylvester (@sylonstage). Ta plats senast kl. 20.30. Quizet börjar kl. 21.00."],["Closed","Cerrado","Geschlossen","Fermé","Gesloten","Lokað","Stengt","Stängt"],["Christmas at Queenie’s","Navidad en Queenie’s","Weihnachten bei Queenie’s","Noël chez Queenie’s","Kerst bij Queenie’s","Jól á Queenie’s","Jul på Queenie’s","Jul på Queenie’s"],["Christmas Day","Día de Navidad","1. Weihnachtstag","Jour de Noël","Eerste kerstdag","Jóladagur","Første juledag","Juldagen"],["Boxing Day","Segundo día de Navidad","2. Weihnachtstag","Lendemain de Noël","Tweede kerstdag","Annar í jólum","Andre juledag","Annandag jul"],["New Year’s Day","Año Nuevo","Neujahr","Jour de l’an","Nieuwjaarsdag","Nýársdagur","Første nyttårsdag","Nyårsdagen"],["New Year’s Eve Party","Fiesta de Nochevieja","Silvesterparty","Réveillon du Nouvel An","Oudejaarsfeest","Áramótapartí","Nyttårsfest","Nyårsfest"],["Ultimate Quiz Night with Phil","Noche de preguntas con Phil","Quizabend mit Phil","Soirée quiz avec Phil","Quizavond met Phil","Spurningakeppni með Phil","Quizkveld med Phil","Quizkväll med Phil"],["Sunday, 20 December 2026","domingo, 20 de diciembre de 2026","Sonntag, 20. Dezember 2026","dimanche 20 décembre 2026","zondag 20 december 2026","sunnudagur 20. desember 2026","søndag 20. desember 2026","söndag 20 december 2026"],["Monday, 21 December 2026","lunes, 21 de diciembre de 2026","Montag, 21. Dezember 2026","lundi 21 décembre 2026","maandag 21 december 2026","mánudagur 21. desember 2026","mandag 21. desember 2026","måndag 21 december 2026"],["Tuesday, 22 December 2026","martes, 22 de diciembre de 2026","Dienstag, 22. Dezember 2026","mardi 22 décembre 2026","dinsdag 22 december 2026","þriðjudagur 22. desember 2026","tirsdag 22. desember 2026","tisdag 22 december 2026"],["Wednesday, 23 December 2026","miércoles, 23 de diciembre de 2026","Mittwoch, 23. Dezember 2026","mercredi 23 décembre 2026","woensdag 23 december 2026","miðvikudagur 23. desember 2026","onsdag 23. desember 2026","onsdag 23 december 2026"],["Thursday, 24 December 2026","jueves, 24 de diciembre de 2026","Donnerstag, 24. Dezember 2026","jeudi 24 décembre 2026","donderdag 24 december 2026","fimmtudagur 24. desember 2026","torsdag 24. desember 2026","torsdag 24 december 2026"],["Friday, 25 December 2026","viernes, 25 de diciembre de 2026","Freitag, 25. Dezember 2026","vendredi 25 décembre 2026","vrijdag 25 december 2026","föstudagur 25. desember 2026","fredag 25. desember 2026","fredag 25 december 2026"],["Saturday, 26 December 2026","sábado, 26 de diciembre de 2026","Samstag, 26. Dezember 2026","samedi 26 décembre 2026","zaterdag 26 december 2026","laugardagur 26. desember 2026","lørdag 26. desember 2026","lördag 26 december 2026"],["Sunday, 27 December 2026","domingo, 27 de diciembre de 2026","Sonntag, 27. Dezember 2026","dimanche 27 décembre 2026","zondag 27 december 2026","sunnudagur 27. desember 2026","søndag 27. desember 2026","söndag 27 december 2026"],["Monday, 28 December 2026","lunes, 28 de diciembre de 2026","Montag, 28. Dezember 2026","lundi 28 décembre 2026","maandag 28 december 2026","mánudagur 28. desember 2026","mandag 28. desember 2026","måndag 28 december 2026"],["Tuesday, 29 December 2026","martes, 29 de diciembre de 2026","Dienstag, 29. Dezember 2026","mardi 29 décembre 2026","dinsdag 29 december 2026","þriðjudagur 29. desember 2026","tirsdag 29. desember 2026","tisdag 29 december 2026"],["Wednesday, 30 December 2026","miércoles, 30 de diciembre de 2026","Mittwoch, 30. Dezember 2026","mercredi 30 décembre 2026","woensdag 30 december 2026","miðvikudagur 30. desember 2026","onsdag 30. desember 2026","onsdag 30 december 2026"],["Thursday, 31 December 2026","jueves, 31 de diciembre de 2026","Donnerstag, 31. Dezember 2026","jeudi 31 décembre 2026","donderdag 31 december 2026","fimmtudagur 31. desember 2026","torsdag 31. desember 2026","torsdag 31 december 2026"],["Friday, 1 January 2027","viernes, 1 de enero de 2027","Freitag, 1. Januar 2027","vendredi 1 janvier 2027","vrijdag 1 januari 2027","föstudagur 1. janúar 2027","fredag 1. januar 2027","fredag 1 januari 2027"],["Saturday, 2 January 2027","sábado, 2 de enero de 2027","Samstag, 2. Januar 2027","samedi 2 janvier 2027","zaterdag 2 januari 2027","laugardagur 2. janúar 2027","lørdag 2. januar 2027","lördag 2 januari 2027"],["Thursday, 7 January 2027","jueves, 7 de enero de 2027","Donnerstag, 7. Januar 2027","jeudi 7 janvier 2027","donderdag 7 januari 2027","fimmtudagur 7. janúar 2027","torsdag 7. januar 2027","torsdag 7 januari 2027"]]) {
  siteLanguages.slice(1).forEach((language, i) => { translations[language][source] = values[i]; });
}
const originalTitle = document.title;
const descriptionMeta = document.querySelector('meta[name="description"]');
const originalDescription = descriptionMeta?.getAttribute('content') || '';
const originalText = new WeakMap();
const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
const textNodes = [];
let currentNode;

while ((currentNode = walker.nextNode())) {
  if (currentNode.parentElement?.closest('script, style, select, [data-localized]')) continue;
  if (!currentNode.nodeValue.trim()) continue;
  originalText.set(currentNode, currentNode.nodeValue);
  textNodes.push(currentNode);
}

const translatableAttributes = ['aria-label', 'title', 'alt'];
const attributeElements = [...document.querySelectorAll('[aria-label], [title], [alt]')];
attributeElements.forEach((element) => {
  translatableAttributes.forEach((attribute) => {
    const value = element.getAttribute(attribute);
    if (value) element.dataset[`original${attribute === 'aria-label' ? 'AriaLabel' : attribute === 'alt' ? 'Alt' : 'Title'}`] = value;
  });
});

function translateValue(value, language) {
  return language === 'en' ? value : (translations[language]?.[value] || value);
}

function applyLanguage(language) {
  const selectedLanguage = siteLanguages.includes(language) ? language : 'en';
  document.documentElement.lang = selectedLanguage;
  updateLaunch(selectedLanguage);

  textNodes.forEach((node) => {
    const source = originalText.get(node);
    const trimmed = source.trim();
    const translated = translateValue(trimmed, selectedLanguage);
    node.nodeValue = source.replace(trimmed, translated);
  });

  attributeElements.forEach((element) => {
    const ariaSource = element.dataset.originalAriaLabel;
    const titleSource = element.dataset.originalTitle;
    const altSource = element.dataset.originalAlt;
    if (ariaSource) element.setAttribute('aria-label', translateValue(ariaSource, selectedLanguage));
    if (titleSource) element.setAttribute('title', translateValue(titleSource, selectedLanguage));
    if (altSource) element.setAttribute('alt', translateValue(altSource, selectedLanguage));
  });

  document.title = selectedLanguage === 'en' ? originalTitle : (translatedTitles[originalTitle]?.[selectedLanguage] || originalTitle);
  if (descriptionMeta) descriptionMeta.setAttribute('content', selectedLanguage === 'en' ? originalDescription : (translatedDescriptions[originalDescription]?.[selectedLanguage] || originalDescription));
  document.querySelectorAll('[data-language]').forEach((select) => { select.value = selectedLanguage; });

  try { localStorage.setItem('queenies-language', selectedLanguage); } catch (error) { /* Preference storage is optional. */ }
}

let preferredLanguage = 'en';
try { preferredLanguage = localStorage.getItem('queenies-language') || 'en'; } catch (error) { /* Use English. */ }

document.querySelectorAll('[data-language]').forEach((select) => {
  select.addEventListener('change', (event) => applyLanguage(event.target.value));
});

applyLanguage(preferredLanguage);
