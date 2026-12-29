import { asset } from "@/lib/asset";

export { asset };

const shots = (slug, alts, size = [1440, 900]) =>
  alts.map((alt, i) => ({ src: asset(`/projects/shots/${slug}-${i + 1}.webp`), alt, w: size[0], h: size[1] }));

const PHONE = [600, 1299];

const tall = (slug, items) =>
  items.map(([alt, h], i) => ({ src: asset(`/projects/shots/${slug}-${i + 1}.webp`), alt, w: 780, h }));

export const PROJECTS = [
  {
    slug: "quickshop",
    name: "quickshop",
    kind: "product",
    domain: "quickshop.kotelek.dev",
    url: "https://quickshop.kotelek.dev",
    links: [
      { label: "Live demo store", href: "https://quickshop.kotelek.dev/shop/theme-preview/showcase/en/aurora" },
      { label: "Documentation", href: "https://quickshop.kotelek.dev/docs" },
    ],
    accent: "#8b5cf6",
    icon: asset("/projects/quickshop.png"),
    tagline: "Minecraft server stores that pay you directly.",
    highlights: ["23 live store themes", "Direct Stripe payouts", "Stores in 19 languages"],
    summary:
      "A free item-shop maker for Minecraft servers. Players buy ranks, keys and items, and the money goes straight to the owner's Stripe account.",
    overview:
      "quickshop lets Minecraft server owners open a complete web store for their community. Owners pick one of 23 themes, add products and connect their own Stripe account, so every payment lands directly with them. A single plugin delivers purchases in game across Spigot, Paper, Folia and Velocity networks.",
    features: [
      "23 store themes, each with a live demo store",
      "Payments go straight to the owner's Stripe account",
      "BLIK, iDEAL, Apple Pay and other payment methods",
      "Stores in 19 languages and 13 currencies",
      "One plugin for Spigot, Paper, Folia and Velocity",
      "Free, Pro and Network plans",
    ],
    stack: ["nextjs", "tailwind", "prisma", "postgresql", "stripe"],
    shots: shots("quickshop", [
      "quickshop homepage with a live store demo",
      "Demo store built with quickshop using the Aurora theme",
      "Demo store product grid with prices and cart",
      "quickshop gallery of 23 live store themes",
      "Demo store with the Neon Arcade theme",
      "Demo store with the Kingdom theme",
      "Demo store with the Sakura theme",
      "Demo store with the Nebula theme",
    ]),
    pl: {
      tagline: "Sklepy dla serwerów Minecraft z płatnościami prosto do właściciela.",
      highlights: ["23 motywy sklepów", "Wypłaty prosto przez Stripe", "Sklepy w 19 językach"],
      summary:
        "Darmowy kreator sklepów dla serwerów Minecraft. Gracze kupują rangi, klucze i przedmioty, a pieniądze trafiają prosto na konto Stripe właściciela.",
      overview:
        "quickshop pozwala właścicielom serwerów Minecraft otworzyć kompletny sklep internetowy dla swojej społeczności. Właściciel wybiera jeden z 23 motywów, dodaje produkty i podłącza własne konto Stripe, więc każda płatność trafia bezpośrednio do niego. Jeden plugin dostarcza zakupy w grze na serwerach Spigot, Paper i Folia oraz w sieciach Velocity.",
      features: [
        "23 motywy sklepów, każdy z działającym sklepem demo",
        "Płatności trafiają prosto na konto Stripe właściciela",
        "BLIK, iDEAL, Apple Pay i inne metody płatności",
        "Sklepy w 19 językach i 13 walutach",
        "Jeden plugin dla Spigot, Paper, Folia i Velocity",
        "Plany Free, Pro i Network",
      ],
      links: ["Sklep demo na żywo", "Dokumentacja"],
      alts: [
        "Strona główna quickshop z działającym sklepem demo",
        "Sklep demo zbudowany w quickshop z motywem Aurora",
        "Siatka produktów w sklepie demo z cenami i koszykiem",
        "Galeria 23 motywów sklepów quickshop",
        "Sklep demo z motywem Neon Arcade",
        "Sklep demo z motywem Kingdom",
        "Sklep demo z motywem Sakura",
        "Sklep demo z motywem Nebula",
      ],
    },
  },
  {
    slug: "quickpay",
    name: "quickpay",
    kind: "product",
    domain: "quickpay.kotelek.dev",
    url: "https://quickpay.kotelek.dev",
    links: [{ label: "Documentation", href: "https://quickpay.kotelek.dev/docs?lang=en" }],
    accent: "#a855f7",
    icon: asset("/projects/quickpay.png"),
    tagline: "Payments for Discord servers and websites.",
    highlights: ["Discord bot checkout", "Website button & product pages", "Automatic delivery"],
    summary:
      "A server-shop maker and payment gateway. Sellers connect their own Stripe account and get paid through Discord or their website.",
    overview:
      "quickpay handles payments on Discord servers and websites. Sellers sign in with Discord, connect their own Stripe account and add products. Buyers pay through a Discord bot, a button on any website or a hosted product page, and every confirmed sale is recorded and delivered automatically.",
    features: [
      "Checkout through a Discord bot, a website button or a product page",
      "Money goes straight to the seller's Stripe account",
      "Sign in with Discord",
      "Automatic delivery once Stripe confirms the payment",
      "Website integration with one tag and one webhook",
      "Free to start, with a small commission per sale",
    ],
    stack: ["nextjs", "tailwind", "prisma", "postgresql", "stripe"],
    shots: shots("quickpay", [
      "quickpay homepage with a Discord shop and checkout preview",
      "Discord shop where buyers pick a product and pay in the server",
      "quickpay checkout button embedded on a website",
      "Hosted product page with a payment link and QR code",
      "quickpay section explaining that sellers are paid directly",
      "quickpay walkthrough of a single sale",
    ]),
    pl: {
      tagline: "Płatności na serwerach Discord i stronach internetowych.",
      highlights: ["Zakupy przez bota Discord", "Przycisk na stronie i strony produktów", "Automatyczna dostawa"],
      summary:
        "Kreator sklepów dla serwerów i bramka płatności. Sprzedawca podłącza własne konto Stripe i dostaje pieniądze przez Discorda albo swoją stronę.",
      overview:
        "quickpay obsługuje płatności na serwerach Discord i stronach internetowych. Sprzedawca loguje się przez Discorda, podłącza własne konto Stripe i dodaje produkty. Kupujący płacą przez bota na Discordzie, przycisk na dowolnej stronie albo hostowaną stronę produktu, a każda potwierdzona sprzedaż jest zapisywana i dostarczana automatycznie.",
      features: [
        "Płatność przez bota Discord, przycisk na stronie albo stronę produktu",
        "Pieniądze trafiają prosto na konto Stripe sprzedawcy",
        "Logowanie przez Discorda",
        "Automatyczna dostawa, gdy Stripe potwierdzi płatność",
        "Integracja ze stroną przez jeden znacznik i jeden webhook",
        "Start za darmo, z niewielką prowizją od sprzedaży",
      ],
      links: ["Dokumentacja"],
      alts: [
        "Strona główna quickpay z podglądem sklepu na Discordzie i płatności",
        "Sklep na Discordzie, w którym kupujący wybiera produkt i płaci na serwerze",
        "Przycisk płatności quickpay osadzony na stronie",
        "Hostowana strona produktu z linkiem do płatności i kodem QR",
        "Sekcja quickpay o tym, że sprzedawca dostaje pieniądze bezpośrednio",
        "Omówienie pojedynczej sprzedaży w quickpay",
      ],
    },
  },
  {
    slug: "mbio",
    name: "mbio",
    kind: "product",
    domain: "mbio.kotelek.dev",
    url: "https://mbio.kotelek.dev",
    links: [{ label: "@xKotelek profile", href: "https://mbio.kotelek.dev/@xKotelek" }],
    accent: "#9333ea",
    icon: asset("/projects/mbio.png"),
    tagline: "A free bio page maker.",
    highlights: ["@username profiles", "18 kinds of links", "Completely free"],
    summary:
      "One page for all your links, with a song, badges, a banner and your own colour.",
    overview:
      "mbio is a free bio page maker. Whether it's a personal profile or something a bit more elaborate, people claim a username with a live availability check and build a page with up to 18 kinds of links, a banner, music from Spotify or Apple Music, badges, their own colour and a view counter. The editor shows every change in a live preview, and links can be a two-column list or a row of icons. My own profile, @xKotelek, is a live example.",
    features: [
      "Profiles at mbio.kotelek.dev/@username",
      "Username claim with a live availability check",
      "18 kinds of links, shown as a two-column list or as icons, in any order",
      "A banner on the card or behind the whole page, and a colour from the palette or a hex code",
      "Music from Spotify or Apple Music, badges and a view counter you can hide",
      "Editor with a live preview and drag and drop for links",
      "Responsive on every screen",
      "Accounts with sign-up, log-in and password reset",
      "Completely free",
    ],
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    phones: tall("mbio-phone", [
      ["mbio homepage on a phone", 1688],
      ["mbio profile of @xKotelek on a phone, with links in two columns", 1688],
      ["mbio profile editor on a phone", 1688],
    ]),
    shots: shots("mbio", [
      "mbio profile of @xKotelek with music, links and a view counter",
      "mbio homepage with a pixel art city and an example page",
      "mbio profile editor with a live preview",
      "mbio homepage scene that builds a page step by step while you scroll",
      "mbio features page showing a banner behind the whole profile",
    ]),
    pl: {
      tagline: "Darmowy kreator stron bio.",
      highlights: ["Profile pod @nazwą", "18 rodzajów linków", "Całkowicie za darmo"],
      summary: "Jedna strona na wszystkie linki, z piosenką, odznakami, banerem i własnym kolorem.",
      overview:
        "mbio to darmowy kreator stron bio. Niezależnie od tego, czy to prosty profil, czy coś bardziej rozbudowanego, użytkownik rezerwuje nazwę ze sprawdzaniem dostępności na żywo i buduje stronę, na której może mieć do 18 rodzajów linków, baner, muzykę ze Spotify albo Apple Music, odznaki, własny kolor i licznik wyświetleń. Edytor pokazuje każdą zmianę w podglądzie na żywo, a linki mogą być listą w dwóch kolumnach albo rzędem ikon. Mój własny profil, @xKotelek, to działający przykład.",
      features: [
        "Profile pod adresem mbio.kotelek.dev/@nazwa",
        "Rezerwacja nazwy ze sprawdzaniem dostępności na żywo",
        "18 rodzajów linków jako lista w dwóch kolumnach albo ikony, w dowolnej kolejności",
        "Baner na karcie albo za całą stroną oraz kolor z palety lub kod hex",
        "Muzyka ze Spotify albo Apple Music, odznaki i licznik wyświetleń, który można ukryć",
        "Edytor z podglądem na żywo i przeciąganiem linków",
        "Działa na każdym ekranie",
        "Konta z rejestracją, logowaniem i resetem hasła",
        "Całkowicie za darmo",
      ],
      links: ["Profil @xKotelek"],
      alts: [
        "Profil @xKotelek w mbio z muzyką, linkami i licznikiem wyświetleń",
        "Strona główna mbio z pikselowym miastem i przykładową stroną",
        "Edytor profilu mbio z podglądem na żywo",
        "Scena na stronie głównej mbio, która podczas przewijania buduje profil krok po kroku",
        "Strona z funkcjami mbio, z banerem za całym profilem",
      ],
      phoneAlts: [
        "Strona główna mbio na telefonie",
        "Profil @xKotelek w mbio na telefonie, z linkami w dwóch kolumnach",
        "Edytor profilu mbio na telefonie",
      ],
    },
  },
  {
    slug: "solidlayer",
    name: "SolidLayer",
    kind: "client",
    client: "SolidLayer",
    domain: "solidlayer.pl",
    url: "https://www.solidlayer.pl",
    accent: "#ff6b1a",
    icon: asset("/projects/solidlayer.png"),
    tagline: "CAD design and 3D printing on demand.",
    highlights: ["Interactive 3D hero", "STL, STEP, 3MF & OBJ uploads", "Design catalog"],
    summary:
      "Website for a studio that designs models in Autodesk Fusion and prints them on FDM printers, shipping across Poland.",
    overview:
      "SolidLayer designs functional 3D models in Autodesk Fusion and prints them to order. The site takes customers from an uploaded file or a rough idea to a finished part: how the process works, which materials suit the job, ready-made designs with prices and answers to common questions. Customers can upload model files of up to 50 MB with their request and send an inquiry for any design in the material, colour and size they need.",
    features: [
      "Interactive 3D model preview in the hero",
      "Direct uploads of STL, STEP, 3MF, OBJ, F3D, G-code and ZIP files up to 50 MB",
      "Material guide for choosing the right filament",
      "Interactive comparison of standard and fuzzy skin surfaces",
      "Catalog of ready-made designs with prices and material, colour and size options",
      "Step-by-step overview of the process",
      "FAQ section",
    ],
    stack: ["nextjs", "tailwind", "threejs", "prisma", "postgresql"],
    shots: shots("solidlayer", [
      "SolidLayer homepage with an interactive 3D boat model",
      "Step-by-step process with an animated 3D model",
      "Interactive comparison of standard and fuzzy skin surfaces",
      "Material guide with the TPU tab selected",
      "SolidLayer overview of what the studio makes",
      "SolidLayer catalog of ready-made designs",
      "Project submission form for 3D model files",
      "FAQ with an expanded answer",
    ]),
    pl: {
      tagline: "Projektowanie CAD i druk 3D na zamówienie.",
      highlights: ["Interaktywny model 3D", "Pliki STL, STEP, 3MF i OBJ", "Katalog projektów"],
      summary:
        "Strona pracowni, która projektuje modele w Autodesk Fusion i drukuje je na drukarkach FDM, z wysyłką w całej Polsce.",
      overview:
        "SolidLayer projektuje funkcjonalne modele 3D w Autodesk Fusion i drukuje je na zamówienie. Strona prowadzi klienta od przesłanego pliku albo luźnego pomysłu do gotowej części: pokazuje, jak wygląda proces, które materiały pasują do zadania, gotowe projekty z cenami i odpowiedzi na częste pytania. Do zapytania można dołączyć pliki z modelami do 50 MB i zapytać o dowolny projekt w wybranym materiale, kolorze i rozmiarze.",
      features: [
        "Interaktywny podgląd modelu 3D na górze strony",
        "Przesyłanie plików STL, STEP, 3MF, OBJ, F3D, G-code i ZIP do 50 MB",
        "Poradnik doboru filamentu",
        "Interaktywne porównanie zwykłej powierzchni i faktury fuzzy skin",
        "Katalog gotowych projektów z cenami oraz wyborem materiału, koloru i rozmiaru",
        "Opis procesu krok po kroku",
        "Sekcja FAQ",
      ],
      alts: [
        "Strona główna SolidLayer z interaktywnym modelem łódki 3D",
        "Proces krok po kroku z animowanym modelem 3D",
        "Interaktywne porównanie zwykłej powierzchni i faktury fuzzy skin",
        "Poradnik materiałów z wybraną zakładką TPU",
        "Przegląd tego, co tworzy pracownia SolidLayer",
        "Katalog gotowych projektów SolidLayer",
        "Formularz przesyłania plików z modelami 3D",
        "FAQ z rozwiniętą odpowiedzią",
      ],
    },
  },
  {
    slug: "kampery",
    name: "Kampery J&J",
    kind: "client",
    client: "Wynajem Kamperów Dmosin",
    domain: "kampery.j-and-j.pl",
    url: "https://kampery.j-and-j.pl",
    accent: "#3b82f6",
    icon: asset("/projects/kampery.png"),
    tagline: "Camper rental in Dmosin, Poland.",
    highlights: ["Three campers", "Seasonal pricing", "One-tap contact"],
    summary:
      "Website for a camper rental company, presenting the fleet, seasonal prices and quick ways to book.",
    overview:
      "A website for a camper rental business in Dmosin, in the Łódź region of Poland. It presents three fully equipped campers with their capacity and seasonal daily rates, explains what sets the fleet apart, shows customer reviews and makes it easy to call or email to book. Each camper opens a details view with a description, an equipment list and a virtual tour video.",
    features: [
      "Fleet: Benimar Tessoro 463, GiottiLine Siena 386 and Roller Team Zefiro 287 TL",
      "Low and high season daily prices",
      "Camper details with a description, equipment list and virtual tour video",
      "Photo gallery with thumbnails",
      "Customer reviews",
      "One-tap phone and email contact",
    ],
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    shots: shots("kampery", [
      "Kampery J&J homepage hero with a camper",
      "Kampery J&J fleet with seasonal prices",
      "Camper details with description, equipment and a virtual tour video",
      "Rental page with the three campers",
      "Photo gallery with thumbnails",
      "Customer reviews carousel with rating summary",
      "Contact section with phone, email and directions",
    ]),
    pl: {
      tagline: "Wypożyczalnia kamperów w Dmosinie.",
      highlights: ["Trzy kampery", "Ceny sezonowe", "Kontakt jednym dotknięciem"],
      summary: "Strona wypożyczalni kamperów, która pokazuje flotę, ceny sezonowe i szybkie sposoby na rezerwację.",
      overview:
        "Strona wypożyczalni kamperów z Dmosina w województwie łódzkim. Prezentuje trzy w pełni wyposażone kampery z liczbą miejsc i cenami za dobę w zależności od sezonu, wyjaśnia, czym wyróżnia się flota, pokazuje opinie klientów i ułatwia rezerwację telefonem albo e-mailem. Każdy kamper ma widok szczegółów z opisem, listą wyposażenia i wirtualnym spacerem wideo.",
      features: [
        "Flota: Benimar Tessoro 463, GiottiLine Siena 386 i Roller Team Zefiro 287 TL",
        "Ceny za dobę w niskim i wysokim sezonie",
        "Szczegóły kampera z opisem, listą wyposażenia i wirtualnym spacerem wideo",
        "Galeria zdjęć z miniaturami",
        "Opinie klientów",
        "Kontakt telefoniczny i e-mailowy jednym dotknięciem",
      ],
      alts: [
        "Strona główna Kampery J&J z kamperem",
        "Flota Kampery J&J z cenami sezonowymi",
        "Szczegóły kampera z opisem, wyposażeniem i wirtualnym spacerem wideo",
        "Strona wynajmu z trzema kamperami",
        "Galeria zdjęć z miniaturami",
        "Karuzela opinii klientów z podsumowaniem ocen",
        "Sekcja kontaktowa z telefonem, e-mailem i dojazdem",
      ],
    },
  },
  {
    slug: "kakobuy",
    name: "Kakobuy Spreadsheet",
    shortName: "Kakobuy",
    kind: "client",
    network: true,
    domain: "kakobuy.company",
    url: "https://www.kakobuy.company",
    accent: "#ff3b3b",
    icon: asset("/projects/kakobuy.png"),
    tagline: "The main hub of the spreadsheet network.",
    highlights: ["10,000+ listings", "Instant search", "Guides blog"],
    summary:
      "Finds catalog for the Kakobuy shopping agent, with over 10,000 listings, instant search and a blog with buying guides.",
    overview:
      "An independent affiliate site that gathers publicly available product listings from Taobao, Weidian and 1688 into one organized reference for Kakobuy users. It is the main hub of a network of three spreadsheet sites that share the same platform, with a blog of buying guides and links to the companion apps.",
    features: [
      "Over 10,000 product listings with QC photos",
      "Instant search with live results and prices",
      "Blog with tutorials and buying guides",
      "Hub linking the Oopbuy and ACBuy spreadsheets",
      "Links to companion apps on Google Play and the App Store",
      "Link converter and parcel tracking",
    ],
    stack: ["nextjs", "tailwind"],
    shots: shots("kakobuy", [
      "Kakobuy Spreadsheet homepage",
      "Instant search with live results and prices",
      "Blog with buying guides",
      "Spreadsheet hub with app links and sister sites",
      "Kakobuy tutorial article",
    ]),
    pl: {
      tagline: "Główna strona sieci spreadsheetów.",
      highlights: ["Ponad 10 000 ofert", "Wyszukiwanie na żywo", "Blog z poradnikami"],
      summary:
        "Katalog znalezisk dla agenta zakupowego Kakobuy: ponad 10 000 ofert, wyszukiwanie na żywo i blog z poradnikami zakupowymi.",
      overview:
        "Niezależny serwis afiliacyjny, który zbiera publicznie dostępne oferty z Taobao, Weidian i 1688 w jeden uporządkowany katalog dla użytkowników Kakobuy. To główna strona sieci trzech spreadsheetów działających na tej samej platformie, z blogiem z poradnikami zakupowymi i linkami do aplikacji mobilnych.",
      features: [
        "Ponad 10 000 ofert ze zdjęciami QC",
        "Wyszukiwanie na żywo z wynikami i cenami",
        "Blog z tutorialami i poradnikami zakupowymi",
        "Linki do spreadsheetów Oopbuy i ACBuy",
        "Linki do aplikacji w Google Play i App Store",
        "Konwerter linków i śledzenie paczek",
      ],
      alts: [
        "Strona główna Kakobuy Spreadsheet",
        "Wyszukiwanie na żywo z wynikami i cenami",
        "Blog z poradnikami zakupowymi",
        "Strona sieci spreadsheetów z linkami do aplikacji i siostrzanych stron",
        "Artykuł z poradnikiem Kakobuy",
      ],
    },
  },
  {
    slug: "oopbuy",
    name: "Oopbuy Spreadsheet",
    shortName: "Oopbuy",
    kind: "client",
    network: true,
    domain: "oopbuysheets.fit",
    url: "https://www.oopbuysheets.fit",
    accent: "#ff2d55",
    icon: asset("/projects/oopbuy.png"),
    tagline: "Product pages with QC photo galleries.",
    highlights: ["Product pages", "QC photo viewer", "Category filters"],
    summary:
      "The Oopbuy edition of the spreadsheet platform, built around product pages with QC photo galleries and similar finds.",
    overview:
      "An independent affiliate site for Oopbuy users, running on the same platform as the rest of the spreadsheet network. Shoppers browse curated Taobao, Weidian and 1688 products by category, and every product has its own page with price, views, buys, an agent picker and a full QC photo gallery.",
    features: [
      "Product pages with price, views and buys",
      "QC photo gallery with a full-screen viewer",
      "Agent picker with direct buy links",
      "Similar products on every product page",
      "Categories with price filters",
      "Favourites, cart and quick search",
    ],
    stack: ["nextjs", "tailwind"],
    shots: shots("oopbuy", [
      "Shoes category in the Oopbuy catalog",
      "Product page with price, stats and QC photos",
      "Full-screen QC photo viewer",
      "Oopbuy Spreadsheet homepage",
    ]),
    pl: {
      tagline: "Strony produktów z galeriami zdjęć QC.",
      highlights: ["Strony produktów", "Przeglądarka zdjęć QC", "Filtry kategorii"],
      summary:
        "Wersja platformy spreadsheet dla Oopbuy, zbudowana wokół stron produktów z galeriami zdjęć QC i podobnymi znaleziskami.",
      overview:
        "Niezależny serwis afiliacyjny dla użytkowników Oopbuy, działający na tej samej platformie co reszta sieci spreadsheetów. Kupujący przeglądają wybrane produkty z Taobao, Weidian i 1688 według kategorii, a każdy produkt ma własną stronę z ceną, liczbą wyświetleń i zakupów, wyborem agenta i pełną galerią zdjęć QC.",
      features: [
        "Strony produktów z ceną, wyświetleniami i zakupami",
        "Galeria zdjęć QC z przeglądarką pełnoekranową",
        "Wybór agenta z bezpośrednimi linkami do zakupu",
        "Podobne produkty na każdej stronie produktu",
        "Kategorie z filtrami cen",
        "Ulubione, koszyk i szybkie wyszukiwanie",
      ],
      alts: [
        "Kategoria butów w katalogu Oopbuy",
        "Strona produktu z ceną, statystykami i zdjęciami QC",
        "Pełnoekranowa przeglądarka zdjęć QC",
        "Strona główna Oopbuy Spreadsheet",
      ],
    },
  },
  {
    slug: "acbuy",
    name: "ACBuy Spreadsheet",
    shortName: "ACBuy",
    kind: "client",
    network: true,
    domain: "acbuyspreadsheets.live",
    url: "https://www.acbuyspreadsheets.live",
    accent: "#22c55e",
    icon: asset("/projects/acbuy.png"),
    tagline: "Shopping tools for ACBuy users.",
    highlights: ["Multi-agent converter", "Cart & favourites", "Parcel tracking"],
    summary:
      "The ACBuy edition of the spreadsheet platform, focused on shopping tools: a link converter, favourites and a cart.",
    overview:
      "An independent affiliate site for ACBuy users, running on the same platform as the rest of the spreadsheet network. Next to the catalog it focuses on shopping tools: a converter that turns one product link into links for several agents, favourites, a cart with an estimated subtotal and parcel tracking.",
    features: [
      "Link converter for several shopping agents",
      "Cart with quantities and an estimated subtotal",
      "Favourites list",
      "Parcel tracking",
      "Categories with price filters",
      "Quick search",
    ],
    stack: ["nextjs", "tailwind"],
    shots: shots("acbuy", [
      "Jackets category with favourites and cart",
      "Link converter with links for several agents",
      "Cart with an estimated subtotal",
      "Favourites list",
      "ACBuy Spreadsheet homepage",
    ]),
    pl: {
      tagline: "Narzędzia zakupowe dla użytkowników ACBuy.",
      highlights: ["Konwerter dla wielu agentów", "Koszyk i ulubione", "Śledzenie paczek"],
      summary:
        "Wersja platformy spreadsheet dla ACBuy, skupiona na narzędziach zakupowych: konwerterze linków, ulubionych i koszyku.",
      overview:
        "Niezależny serwis afiliacyjny dla użytkowników ACBuy, działający na tej samej platformie co reszta sieci spreadsheetów. Obok katalogu stawia na narzędzia zakupowe: konwerter, który zamienia jeden link do produktu na linki dla kilku agentów, ulubione, koszyk z szacowaną sumą i śledzenie paczek.",
      features: [
        "Konwerter linków dla kilku agentów zakupowych",
        "Koszyk z ilościami i szacowaną sumą",
        "Lista ulubionych",
        "Śledzenie paczek",
        "Kategorie z filtrami cen",
        "Szybkie wyszukiwanie",
      ],
      alts: [
        "Kategoria kurtek z ulubionymi i koszykiem",
        "Konwerter z linkami dla kilku agentów",
        "Koszyk z szacowaną sumą",
        "Lista ulubionych",
        "Strona główna ACBuy Spreadsheet",
      ],
    },
  },
  {
    slug: "kakobuy-app",
    name: "Kakobuy App",
    kind: "client",
    platform: "mobile",
    client: "Mediakron SRL",
    domain: "iOS · Android",
    url: "https://apps.apple.com/app/id6768422632",
    stores: {
      appStore: "https://apps.apple.com/app/id6768422632",
      googlePlay: "https://play.google.com/store/apps/details?id=dev.xkotelek.kakobuyapp",
    },
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6768422632" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=dev.xkotelek.kakobuyapp" },
    ],
    downloads: "100K+ downloads on Google Play",
    accent: "#ff3b3b",
    icon: asset("/projects/kakobuy-app.png"),
    tagline: "The Kakobuy spreadsheet as a native app for iPhone and Android.",
    highlights: ["iPhone & Android", "100K+ downloads on Google Play", "Account-synced collections"],
    summary:
      "Native iPhone and Android companion to the spreadsheet network: browse thousands of finds, save collections, convert links and track parcels.",
    overview:
      "Kakobuy Spreadsheet brings the finds catalog to phones as two native apps: Swift and SwiftUI on iPhone, Kotlin on Android. On iPhone it has a hand-picked catalog, search and filters, collections synced to the user's account through the server, parcel tracking with translated carrier updates and a currency converter with live rates. The Android app, Kakobuy Sheets on Google Play, covers the same core: the catalog, search with filters, the link converter, parcel tracking and saved favourites.",
    features: [
      "Native apps: Swift and SwiftUI on iPhone, Kotlin on Android",
      "Hand-picked catalog organized into clear categories",
      "Search with category, price and sort filters",
      "Favourites and collections synced to the user's account through the server",
      "Parcel tracking with carrier updates translated into English",
      "Currency converter with live rates and a built-in link converter",
      "Spotlight search and home screen shortcuts on iPhone",
    ],
    stack: ["ios", "swiftui", "android", "kotlin"],
    shots: shots(
      "kakobuy-app",
      [
        "Kakobuy App home screen with search, categories and new items",
        "Kakobuy App product page with a hoodie and an Add to Cart button",
        "Kakobuy App search results for Jordan with sort and price filters",
        "Kakobuy App link converter that turns a Taobao, Weidian or 1688 link into links for each agent",
        "Kakobuy App parcel tracking with the delivery history",
        "Saved favourites in Kakobuy App",
      ],
      PHONE
    ),
    pl: {
      tagline: "Spreadsheet Kakobuy jako natywna aplikacja na iPhone'a i Androida.",
      highlights: ["iPhone i Android", "Ponad 100 tys. pobrań w Google Play", "Kolekcje zsynchronizowane z kontem"],
      summary:
        "Natywna aplikacja na iPhone'a i Androida dla sieci spreadsheetów: tysiące znalezisk, zapisane kolekcje, konwerter linków i śledzenie paczek.",
      overview:
        "Kakobuy Spreadsheet przenosi katalog znalezisk na telefony jako dwie natywne aplikacje: w Swift i SwiftUI na iPhone'a oraz w Kotlinie na Androida. Na iPhonie ma ręcznie wybrany katalog, wyszukiwarkę z filtrami, kolekcje synchronizowane z kontem użytkownika przez serwer, śledzenie paczek z przetłumaczonymi komunikatami przewoźników i przelicznik walut z aktualnymi kursami. Aplikacja na Androida, w Google Play jako Kakobuy Sheets, ma ten sam rdzeń: katalog, wyszukiwarkę z filtrami, konwerter linków, śledzenie paczek i zapisane ulubione.",
      features: [
        "Natywne aplikacje: Swift i SwiftUI na iPhone'a, Kotlin na Androida",
        "Ręcznie wybrany katalog podzielony na czytelne kategorie",
        "Wyszukiwarka z filtrami kategorii, ceny i sortowania",
        "Ulubione i kolekcje synchronizowane z kontem użytkownika przez serwer",
        "Śledzenie paczek z komunikatami przewoźników przetłumaczonymi na angielski",
        "Przelicznik walut z aktualnymi kursami i wbudowany konwerter linków",
        "Wyszukiwanie Spotlight i skróty na ekranie głównym iPhone'a",
      ],
      downloads: "Ponad 100 tys. pobrań w Google Play",
      alts: [
        "Ekran główny Kakobuy App z wyszukiwarką, kategoriami i nowościami",
        "Strona produktu w Kakobuy App z bluzą i przyciskiem Add to Cart",
        "Wyniki wyszukiwania dla Jordan w Kakobuy App z sortowaniem i filtrem ceny",
        "Konwerter linków w Kakobuy App, który zamienia link z Taobao, Weidian lub 1688 na linki dla każdego agenta",
        "Śledzenie paczki w Kakobuy App z historią doręczenia",
        "Zapisane ulubione w Kakobuy App",
      ],
    },
  },
  {
    slug: "oopbuy-app",
    name: "Oopbuy App",
    kind: "client",
    platform: "mobile",
    client: "Mediakron SRL",
    domain: "iOS · Android",
    url: "https://apps.apple.com/app/id6775175228",
    stores: {
      appStore: "https://apps.apple.com/app/id6775175228",
      googlePlay: "https://play.google.com/store/apps/details?id=dev.xkotelek.oopbuyapp",
    },
    links: [
      { label: "App Store", href: "https://apps.apple.com/app/id6775175228" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=dev.xkotelek.oopbuyapp" },
    ],
    downloads: "1K+ downloads on Google Play",
    accent: "#ff2d55",
    icon: asset("/projects/oopbuy-app.png"),
    tagline: "The Oopbuy spreadsheet as a native app for iPhone and Android.",
    highlights: ["iPhone & Android", "1K+ downloads on Google Play", "One-tap open in Oopbuy"],
    summary:
      "Browse trending finds, open any item in Oopbuy with one tap, convert links and follow parcels to the door, on iPhone and Android.",
    overview:
      "Oopbuy Spreadsheet is a quick way to find products on Oopbuy from a phone, as native apps for iPhone in Swift and SwiftUI and for Android in Kotlin. On iPhone, shoppers browse a hand-picked catalog, search and filter by category, price and sort order, group finds into collections synced to their account through the server and open any item in Oopbuy with one tap. On Android, Oopbuy Sheets on Google Play brings the catalog with category, sort and price filters and product pages with similar products.",
    features: [
      "Native apps: Swift and SwiftUI on iPhone, Kotlin on Android",
      "Hand-picked catalog of trending finds",
      "Search by name or filter by category, price and sort order",
      "Watchlist and collections synced to the user's account through the server",
      "Parcel tracking with carrier updates translated into English",
      "Link converter for Taobao, Weidian and 1688 links",
      "Open any item in Oopbuy with one tap",
    ],
    stack: ["ios", "swiftui", "android", "kotlin"],
    shots: shots(
      "oopbuy-app",
      [
        "Oopbuy App discover screen with trending drops and categories",
        "Oopbuy App product page with a Buy on Oopbuy button",
        "Oopbuy App link converter that turns one link into links for each agent",
        "Oopbuy App parcel tracking with the delivery history",
        "Oopbuy App watchlist with saved items",
        "Oopbuy App search results for Jordan with sort and price filters",
      ],
      PHONE
    ),
    androidShots: shots(
      "oopbuy-android",
      [
        "Oopbuy Sheets home screen on Android with search, categories and popular items",
        "Android catalog filtered to shoes with sort and price filters",
        "Android product page for a crewneck with Buy Now and similar products",
      ],
      PHONE
    ),
    pl: {
      tagline: "Spreadsheet Oopbuy jako natywna aplikacja na iPhone'a i Androida.",
      highlights: ["iPhone i Android", "Ponad 1 tys. pobrań w Google Play", "Otwieranie w Oopbuy jednym dotknięciem"],
      summary:
        "Przeglądaj popularne znaleziska, otwieraj produkty w Oopbuy jednym dotknięciem, konwertuj linki i śledź paczki aż pod drzwi, na iPhonie i Androidzie.",
      overview:
        "Oopbuy Spreadsheet to szybki sposób na szukanie produktów w Oopbuy z telefonu, w postaci natywnych aplikacji: na iPhone'a w Swift i SwiftUI oraz na Androida w Kotlinie. Na iPhonie kupujący przeglądają ręcznie wybrany katalog, szukają i filtrują po kategorii, cenie i kolejności, grupują znaleziska w kolekcje zsynchronizowane z kontem przez serwer i otwierają dowolny produkt w Oopbuy jednym dotknięciem. Na Androidzie Oopbuy Sheets z Google Play daje katalog z filtrami kategorii, sortowania i ceny oraz strony produktów z podobnymi propozycjami.",
      features: [
        "Natywne aplikacje: Swift i SwiftUI na iPhone'a, Kotlin na Androida",
        "Ręcznie wybrany katalog popularnych znalezisk",
        "Wyszukiwanie po nazwie i filtry kategorii, ceny i kolejności",
        "Lista obserwowanych i kolekcje zsynchronizowane z kontem przez serwer",
        "Śledzenie paczek z komunikatami przewoźników przetłumaczonymi na angielski",
        "Konwerter linków z Taobao, Weidian i 1688",
        "Otwieranie dowolnego produktu w Oopbuy jednym dotknięciem",
      ],
      downloads: "Ponad 1 tys. pobrań w Google Play",
      alts: [
        "Ekran odkrywania w Oopbuy App z popularnymi produktami i kategoriami",
        "Strona produktu w Oopbuy App z przyciskiem Buy on Oopbuy",
        "Konwerter linków w Oopbuy App, który zamienia jeden link na linki dla każdego agenta",
        "Śledzenie paczki w Oopbuy App z historią doręczenia",
        "Lista obserwowanych w Oopbuy App z zapisanymi produktami",
        "Wyniki wyszukiwania dla Jordan w Oopbuy App z sortowaniem i filtrem ceny",
      ],
      androidAlts: [
        "Ekran główny Oopbuy Sheets na Androidzie z wyszukiwarką, kategoriami i popularnymi produktami",
        "Katalog na Androidzie zawężony do butów, z sortowaniem i filtrem ceny",
        "Strona produktu na Androidzie z bluzą, przyciskiem Buy Now i podobnymi produktami",
      ],
    },
  },
];

export const PROJECTS_BY_SLUG = Object.fromEntries(PROJECTS.map((p) => [p.slug, p]));

export const PRODUCT_COUNT = PROJECTS.filter((p) => p.kind === "product").length;
export const CLIENT_COUNT = PROJECTS.filter((p) => p.kind === "client").length;
export const APP_COUNT = PROJECTS.filter((p) => p.platform === "mobile").length;

const withAlts = (list, alts) => list?.map((shot, i) => (alts?.[i] ? { ...shot, alt: alts[i] } : shot));

const LOCALIZED = new Map();

export function localizeProject(project, lang = "en") {
  if (!project || lang !== "pl" || !project.pl) return project;
  if (LOCALIZED.has(project.slug)) return LOCALIZED.get(project.slug);
  const { pl } = project;
  const value = {
    ...project,
    tagline: pl.tagline ?? project.tagline,
    highlights: pl.highlights ?? project.highlights,
    summary: pl.summary ?? project.summary,
    overview: pl.overview ?? project.overview,
    features: pl.features ?? project.features,
    downloads: pl.downloads ?? project.downloads,
    links: project.links?.map((link, i) => (pl.links?.[i] ? { ...link, label: pl.links[i] } : link)),
    shots: withAlts(project.shots, pl.alts),
    phones: withAlts(project.phones, pl.phoneAlts),
    androidShots: withAlts(project.androidShots, pl.androidAlts),
  };
  LOCALIZED.set(project.slug, value);
  return value;
}

export function projectFor(slug, lang = "en") {
  return localizeProject(PROJECTS_BY_SLUG[slug], lang);
}
