export const CASE_STUDIES = {
  quickshop: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql", "stripe", "java"],
    services: ["stripe-payments", "ecommerce", "web-applications"],
    schema: { type: "WebApplication", category: "BusinessApplication" },
    en: {
      title: "quickshop: Minecraft store platform with Stripe",
      description:
        "How I built quickshop, a Minecraft server store platform: direct Stripe payouts to owners, 23 store themes, 19 languages and an in-game delivery plugin.",
      heading: "Minecraft server stores with direct Stripe payouts",
      roleShort: "Design and development: web app, payments, plugin",
      summary:
        "quickshop is my own product: a store builder for Minecraft servers. Owners open a themed web store, connect their own Stripe account and sell ranks, keys and items, and a plugin delivers every purchase in game.",
      audience:
        "It is built for Minecraft server owners who want their own item shop without a middleman holding the money. Players get a store in their language and currency, and owners are paid straight into their own Stripe account.",
      role:
        "My own product. I built all of it: the Next.js web app, the Stripe integration, the theme system and the Java plugin that runs on game servers.",
      built: [
        "Store builder with 23 themes, each with a live demo store, a theme editor and custom CSS",
        "Stripe Connect onboarding, so every seller is paid into their own Stripe account",
        "Checkout with the payment methods enabled on the seller's Stripe account, such as BLIK, iDEAL and Apple Pay",
        "Storefronts in 19 languages and 13 currencies, one currency per store",
        "One plugin for Spigot, Paper, Folia and Velocity that delivers purchases in game",
        "Promo codes with usage limits, gift vouchers, refunds and dispute handling",
        "Free, Pro and Network plans, with paid plans billed as Stripe subscriptions and custom domains on paid plans",
        "Product import from Tebex and CraftingStore, plus team members and invites",
      ],
      challenges: [
        {
          title: "Payments that go straight to the seller",
          problem:
            "Store platforms often collect the money and pay sellers out later. I wanted every payment to land in the server owner's own Stripe account from the start, while the platform still collects its plan fee.",
          solution:
            "Each seller gets a Stripe connected account with full access to the Stripe Dashboard, set up through Stripe's hosted onboarding. Every checkout is a direct charge on that account with an application fee based on the seller's plan. One webhook endpoint handles connected account events (orders, refunds, disputes) and platform events (subscriptions). Checkout data is signed, and an order is recorded only when the signature and the collected fee match.",
        },
        {
          title: "Delivering every purchase exactly once",
          problem:
            "Game servers restart, crash and lose connection. A paid rank has to arrive once, not zero times and not twice, even when several servers in one network ask for the same store's orders.",
          solution:
            "The plugin asks the API for undelivered orders every few seconds and claims each one with a single atomic database update, so only one server can take an order. Before it sends a claim, the plugin writes it to a journal on disk, so after a crash it retries with the same token instead of running the commands again. Orders can wait until the player is online, and refunded or disputed orders are never delivered.",
        },
        {
          title: "One plugin for four server platforms",
          problem:
            "Spigot and Paper, Folia with its region threads and the Velocity proxy all schedule work in different ways, and owners should not have to pick the right build.",
          solution:
            "A small scheduler abstraction has one implementation per platform, and a Maven multi-module project packs everything into one jar. The same delivery engine runs on all of them.",
        },
        {
          title: "Custom CSS that cannot break a store",
          problem:
            "Theme authors and sellers can add their own CSS to stores where real buyers pay.",
          solution:
            "A purpose-built CSS checker enforces size and rule limits, blocks imports, external URLs and script-like values, and accepts only selectors from a documented storefront structure. Themes live in a GitHub repository, are validated before publishing and get preview screenshots from an automated Playwright workflow.",
        },
      ],
      tools: ["Stripe Connect", "Stripe Billing", "NextAuth with Discord", "Cloudflare R2", "Maven", "Playwright"],
    },
  },
  quickpay: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql", "stripe"],
    services: ["stripe-payments", "web-applications", "frontend-backend"],
    schema: { type: "WebApplication", category: "BusinessApplication" },
    en: {
      title: "quickpay: Discord payments platform with Stripe",
      description:
        "How I built quickpay: sellers take payments through a Discord bot, a website button or a product page, and the money goes to their own Stripe account.",
      heading: "Discord and website payments with your own Stripe account",
      roleShort: "Design and development: web app, payments, bot",
      summary:
        "quickpay is my own payment product for Discord communities and websites. Sellers sign in with Discord, connect their own Stripe account and sell through a Discord bot, a checkout button on any website or a hosted product page.",
      audience:
        "It is for Discord server owners and creators who sell roles, access, codes or subscriptions, and for site owners who want a pay button without building a checkout. Buyers pay through Stripe Checkout and get their purchase automatically.",
      role:
        "My own product. I built the web app, the payment and webhook backend, the embeddable checkout button and the Discord bot.",
      built: [
        "Discord bot shop with /buy, /purchases and /subscriptions commands",
        "Products that grant a role for good or for a set number of days, send a message or hand out a unique code",
        "Monthly and yearly role subscriptions, managed in the Stripe customer portal",
        "Website checkout button: one custom element and one script tag with embedded Stripe Checkout",
        "Hosted product pages with their own social preview image and a QR code",
        "Signed webhooks to the seller's server for payments, refunds and disputes, with retries and a delivery log",
        "Discount codes, affiliates, tips and fundraising goals with OBS overlays",
        "Public pages, checkout and bot in 19 languages",
      ],
      challenges: [
        {
          title: "Taking payments without holding sellers' money",
          problem:
            "Every seller needs to be paid directly, with their own Stripe account and Dashboard, while quickpay still takes a small commission per sale.",
          solution:
            "Each seller gets a Stripe connected account set up through Stripe's hosted onboarding. Every checkout, from Discord or from a website, is a direct charge on the seller's account with an application fee calculated in the currency's smallest unit, and role subscriptions use a fee percentage. If two requests try to connect the same seller at once, only one account is kept.",
        },
        {
          title: "Recording every sale exactly once",
          problem:
            "Stripe delivers webhooks at least once and not always in order, and a buyer can close the tab before reaching the success page.",
          solution:
            "A sale is recorded only from the webhook, never from the success page, and only for payments created by quickpay itself. A unique payment ID and Postgres advisory locks make repeated deliveries harmless. Refunds and disputes read the latest totals from Stripe under the same lock, so a late event cannot write old amounts.",
        },
        {
          title: "Reliable delivery to Discord and to sellers' servers",
          problem:
            "After a payment the buyer expects the role or message right away, and a seller's server can be offline when an event is sent.",
          solution:
            "The bot checks for paid orders every 15 seconds, makes sure the role is safe to grant, grants it, confirms with the backend and only then messages the buyer, so an outage never sends a receipt twice. It remembers which roles it granted, so a refund removes only those. For websites, every event is signed with HMAC-SHA256 and a timestamp and retried on a schedule from one minute up to 24 hours.",
        },
        {
          title: "Discount codes that cannot be overused",
          problem:
            "A code limited to a few uses can be redeemed by several buyers in the same second.",
          solution:
            "Each use is held inside a database transaction with a lock, so the last use cannot be spent twice, and the hold is released when a checkout expires or fails. Rate limits are stored in Postgres and applied per client, per network, per website and per seller.",
        },
      ],
      tools: ["Stripe Connect", "Stripe Checkout", "discord.js", "NextAuth with Discord", "Vercel Cron"],
    },
  },
  mbio: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    services: ["web-applications", "frontend-backend"],
    schema: { type: "WebApplication", category: "SocialNetworkingApplication", free: true },
    en: {
      title: "mbio: link-in-bio page maker built with Next.js",
      description:
        "Case study of mbio, my free bio page maker: @username profiles with music, badges and social links, social previews for every profile and safe account flows.",
      heading: "A free link-in-bio page maker",
      roleShort: "Design and development: profiles, dashboard, API",
      summary:
        "mbio is my own free bio page maker. People claim a username and get a page at mbio.kotelek.dev/@username with profile music, an accent colour, badges, social links and a view counter.",
      audience:
        "It is for anyone who wants one link to put in a profile, from a personal page to something a bit more elaborate. There is no paid plan.",
      role:
        "My own product. I built the profile pages, the dashboard, accounts and the API behind them.",
      built: [
        "Profile pages at /@username with their own title, description and preview image",
        "Profile music from a Spotify track",
        "Accent colour with an optional gradient, display name, bio and avatar upload",
        "18 types of social links, badges and a view counter",
        "Sign-up protected by hCaptcha, log-in and password reset by email",
        "Dashboard for the profile, social links, music and appearance",
      ],
      challenges: [
        {
          title: "Social previews for every profile",
          problem:
            "Bio links are shared in chats and on social networks, where a generic preview looks the same for every user.",
          solution:
            "Each @username page builds its own title, description and Open Graph and Twitter image from the user's avatar, and sets the browser theme colour to the user's accent colour.",
        },
        {
          title: "Password reset that does not reveal accounts",
          problem:
            "A reset form should not tell anyone whether an email address has an account, and reset links should not stay usable forever.",
          solution:
            "Reset tokens are random, expire after 24 hours and are stored only as a hash. The form answers the same way whether or not the address exists and is rate limited per IP and per address. Log-in takes the same time for unknown accounts, and sign-up requires a server-side hCaptcha check.",
        },
        {
          title: "Untrusted profile content",
          problem:
            "Every profile shows links, colours and embeds chosen by its owner, on a page anyone can open.",
          solution:
            "Social links are limited to known types and script-like URLs are rejected, colours must be hex values, Spotify track IDs are validated and usernames follow a strict pattern. Avatars accept PNG, JPEG, GIF and WebP up to 5 MB, and a Content Security Policy limits what a profile page can load.",
        },
      ],
      tools: ["NextAuth", "Cloudinary", "hCaptcha", "Nodemailer"],
    },
  },
  solidlayer: {
    stack: ["nextjs", "tailwind", "threejs", "prisma", "postgresql"],
    services: ["websites", "frontend-backend"],
    schema: { type: "CreativeWork" },
    en: {
      title: "SolidLayer: 3D printing website with STL upload",
      description:
        "A website I built for SolidLayer, a 3D printing studio: an interactive three.js model, uploads of CAD files up to 50 MB, a design catalog and an admin panel.",
      heading: "A 3D printing studio website with CAD file uploads",
      roleShort: "Full build: interface, 3D, uploads, admin panel",
      summary:
        "SolidLayer designs functional parts in Autodesk Fusion and prints them to order on FDM printers. I built their website, which takes a customer from an uploaded file or a rough idea to an inquiry for a finished part.",
      audience:
        "The site is for people and businesses in Poland who need a part designed or printed, with or without their own model file. The owner manages designs, categories, uploaded files and messages in an admin panel.",
      role:
        "Client work for SolidLayer. I built the whole site: the interface, the 3D scenes, file uploads, the database and the admin panel.",
      built: [
        "Interactive 3D model in the hero, built with three.js and React Three Fiber",
        "3D before and after comparison of standard and fuzzy skin surfaces",
        "Uploads of STL, STEP, 3MF, OBJ, F3D, G-code and ZIP files up to 50 MB",
        "Catalog of ready-made designs with categories, prices and material, colour and size options",
        "Inquiries for any design in the chosen variant, with a confirmation email",
        "Material guide, step-by-step process overview and FAQ",
        "Admin panel for designs, categories, uploaded files and an email inbox",
        "Sitemap, structured data and metadata for every design",
      ],
      challenges: [
        {
          title: "50 MB CAD files on a serverless host",
          problem:
            "Serverless functions on Vercel accept request bodies of up to 4.5 MB, and model files can be ten times larger.",
          solution:
            "The browser uploads the file straight to private Cloudflare R2 storage through a short-lived signed URL. Before that, the server issues a signed upload ticket with the file's key and size, and after the upload it checks the stored file against the ticket before saving the inquiry. Completing the same upload twice does no harm.",
        },
        {
          title: "Keeping customer files private",
          problem:
            "Customers send their own designs, often unreleased ones, so the files must never be reachable at a public address.",
          solution:
            "Customer models go only to a private bucket and are never given a public URL. The owner downloads them through short-lived signed links. If private storage is not configured, uploads stop instead of falling back to public storage.",
        },
        {
          title: "3D that stays light",
          problem:
            "Interactive 3D scenes can keep the processor and battery busy, especially on phones.",
          solution:
            "The scenes share one cached model geometry, stop rendering when they are off screen, cap pixel density at 2x and respect the reduced motion setting. The boat model was simplified once with a script before it shipped.",
        },
        {
          title: "Limits that work across serverless instances",
          problem:
            "On a serverless host every request can land on a different instance, so limits kept only in memory are not enough.",
          solution:
            "Limits are stored in PostgreSQL with one atomic query per time window, with an in-memory layer in front and a memory-only fallback when the database is unreachable. Uploads have a limit per IP address and a global hourly ceiling.",
        },
      ],
      tools: ["React Three Fiber", "Cloudflare R2", "Nodemailer", "IMAP inbox"],
    },
    pl: {
      title: "SolidLayer: strona internetowa dla drukarni 3D",
      description:
        "Strona dla pracowni druku 3D SolidLayer: interaktywny model 3D, przesyłanie plików STL, STEP i 3MF do 50 MB, katalog projektów i panel administracyjny.",
      heading: "Strona internetowa dla drukarni 3D",
      roleShort: "Całość: interfejs, 3D, przesyłanie plików, panel",
      summary:
        "SolidLayer projektuje funkcjonalne części w Autodesk Fusion i drukuje je na zamówienie na drukarkach FDM. Zbudowałem dla nich stronę, która prowadzi klienta od pliku z modelem albo luźnego pomysłu do zapytania o gotową część.",
      audience:
        "Strona jest dla osób i firm w Polsce, które potrzebują zaprojektować albo wydrukować część, z własnym plikiem lub bez niego. Właściciel zarządza projektami, kategoriami, przesłanymi plikami i wiadomościami w panelu administracyjnym.",
      role:
        "Projekt dla klienta, firmy SolidLayer. Zbudowałem całą stronę: interfejs, sceny 3D, przesyłanie plików, bazę danych i panel administracyjny.",
      built: [
        "Interaktywny model 3D na górze strony, zbudowany w three.js i React Three Fiber",
        "Porównanie 3D zwykłej powierzchni i faktury fuzzy skin z suwakiem",
        "Przesyłanie plików STL, STEP, 3MF, OBJ, F3D, G-code i ZIP do 50 MB",
        "Katalog gotowych projektów z kategoriami, cenami oraz wyborem materiału, koloru i rozmiaru",
        "Zapytania o wybrany wariant projektu z potwierdzeniem wysyłanym e-mailem",
        "Poradnik doboru materiału, opis procesu krok po kroku i FAQ",
        "Panel administracyjny: projekty, kategorie, przesłane pliki i skrzynka e-mail",
        "Mapa witryny, dane strukturalne i osobne metadane dla każdego projektu",
      ],
      challenges: [
        {
          title: "Pliki CAD do 50 MB na hostingu serverless",
          problem:
            "Funkcje serverless na Vercelu przyjmują żądania do 4,5 MB, a pliki z modelami bywają nawet dziesięć razy większe.",
          solution:
            "Przeglądarka wysyła plik prosto do prywatnego magazynu Cloudflare R2 przez krótko ważny, podpisany adres. Wcześniej serwer wydaje podpisany bilet z kluczem i rozmiarem pliku, a po przesłaniu porównuje zapisany plik z biletem i dopiero wtedy zapisuje zapytanie. Dwukrotne zakończenie tego samego przesyłania niczego nie psuje.",
        },
        {
          title: "Prywatne pliki klientów",
          problem:
            "Klienci przesyłają własne projekty, często jeszcze nigdzie niepublikowane, więc pliki nie mogą być dostępne pod publicznym adresem.",
          solution:
            "Modele klientów trafiają wyłącznie do prywatnego zasobnika i nigdy nie dostają publicznego adresu. Właściciel pobiera je przez krótko ważne, podpisane linki. Jeśli prywatny magazyn nie jest skonfigurowany, przesyłanie zostaje wstrzymane, zamiast trafić do publicznego miejsca.",
        },
        {
          title: "Grafika 3D, która nie obciąża urządzenia",
          problem:
            "Interaktywne sceny 3D potrafią mocno zająć procesor i baterię, zwłaszcza na telefonach.",
          solution:
            "Sceny korzystają z jednej, zapamiętanej geometrii modelu, przestają się renderować poza ekranem, mają gęstość pikseli ograniczoną do 2x i respektują ustawienie ograniczonego ruchu. Model łódki został wcześniej jednorazowo uproszczony skryptem.",
        },
        {
          title: "Limity działające na wielu instancjach",
          problem:
            "Na hostingu serverless każde żądanie może trafić do innej instancji, więc limity trzymane tylko w pamięci nie wystarczają.",
          solution:
            "Limity są zapisywane w PostgreSQL jednym atomowym zapytaniem na okno czasowe, z dodatkową warstwą w pamięci i trybem awaryjnym na wypadek niedostępnej bazy. Przesyłanie plików ma limit na adres IP i globalny limit godzinowy.",
        },
      ],
      tools: ["React Three Fiber", "Cloudflare R2", "Nodemailer", "skrzynka IMAP"],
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
  kampery: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    services: ["websites"],
    schema: { type: "CreativeWork" },
    en: {
      title: "Kampery J&J: camper rental website",
      description:
        "A website I built for a camper rental company in Dmosin, Poland: the fleet with seasonal prices, a photo gallery, one-tap contact and local SEO data.",
      heading: "A website for a camper rental company",
      roleShort: "Website and availability calendar",
      summary:
        "A website for a camper rental business in Dmosin, in the Łódź region of Poland. It presents three fully equipped campers with their capacity and daily rates for the low and high season, and booking is a phone call or an email away.",
      audience:
        "It is for people planning a camper trip who want to compare vehicles and prices before they call. The owner also got a simple calendar that shows which camper is booked and when.",
      role:
        "Client work for Wynajem Kamperów Dmosin. I built the website and the owner's availability calendar.",
      built: [
        "Fleet: Benimar Tessoro 463, GiottiLine Siena 386 and Roller Team Zefiro 287 TL",
        "Daily prices for the low and high season",
        "Camper details with a description, equipment list and virtual tour video",
        "Photo gallery with thumbnails",
        "Customer reviews",
        "One-tap phone and email contact",
        "Availability calendar for the owner with a 12-month view",
        "Cookie consent, terms and privacy policy",
      ],
      challenges: [
        {
          title: "No double bookings",
          problem:
            "The owner enters bookings by hand, and with three campers and a full season, overlapping dates are easy to miss.",
          solution:
            "Before a booking is saved or changed, the server checks whether the dates overlap another booking of the same camper and rejects the conflict. A database index on the camper and the dates keeps that check fast.",
        },
        {
          title: "Clear signals for local search",
          problem:
            "A small rental business needs search engines to understand what it offers, where and at what price.",
          solution:
            "The site carries structured data for a local business with its location and price range, one product per camper with its seasonal prices, and an FAQ. A sitemap, robots rules, a generated social image and separate metadata for each section complete it.",
        },
        {
          title: "A gallery without a CMS",
          problem:
            "The photo gallery had to grow without adding a content management system to a small site.",
          solution:
            "The gallery reads the list of photos from each camper's folder when it is requested, so a new photo appears once its file is added. Images are served through next/image.",
        },
      ],
      tools: ["Font Awesome", "Vercel Analytics"],
    },
    pl: {
      title: "Kampery J&J: strona dla wypożyczalni kamperów",
      description:
        "Strona dla wypożyczalni kamperów z Dmosina: trzy kampery z cenami sezonowymi, galeria zdjęć, kontakt jednym dotknięciem i dane strukturalne dla lokalnego SEO.",
      heading: "Strona internetowa dla wypożyczalni kamperów",
      roleShort: "Strona i kalendarz dostępności",
      summary:
        "Strona wypożyczalni kamperów z Dmosina w województwie łódzkim. Prezentuje trzy w pełni wyposażone kampery z liczbą miejsc i cenami za dobę w niskim i wysokim sezonie, a rezerwacja sprowadza się do telefonu albo e-maila.",
      audience:
        "Strona jest dla osób planujących wyjazd kamperem, które chcą porównać pojazdy i ceny, zanim zadzwonią. Właściciel dostał też prosty kalendarz, w którym widzi, który kamper i kiedy jest zajęty.",
      role:
        "Projekt dla klienta, firmy Wynajem Kamperów Dmosin. Zbudowałem stronę i kalendarz dostępności dla właściciela.",
      built: [
        "Flota: Benimar Tessoro 463, GiottiLine Siena 386 i Roller Team Zefiro 287 TL",
        "Ceny za dobę w niskim i wysokim sezonie",
        "Szczegóły kampera z opisem, listą wyposażenia i wirtualnym spacerem wideo",
        "Galeria zdjęć z miniaturami",
        "Opinie klientów",
        "Kontakt telefoniczny i e-mailowy jednym dotknięciem",
        "Kalendarz dostępności dla właściciela z widokiem na 12 miesięcy",
        "Zgoda na pliki cookie, regulamin i polityka prywatności",
      ],
      challenges: [
        {
          title: "Bez podwójnych rezerwacji",
          problem:
            "Właściciel wpisuje rezerwacje ręcznie, a przy trzech kamperach i całym sezonie łatwo przeoczyć nakładające się terminy.",
          solution:
            "Przed zapisaniem lub zmianą rezerwacji serwer sprawdza, czy termin nie nachodzi na inną rezerwację tego samego kampera, i odrzuca konflikt. Indeks w bazie na kamperze i datach sprawia, że to sprawdzenie jest szybkie.",
        },
        {
          title: "Czytelne sygnały dla lokalnego wyszukiwania",
          problem:
            "Mała wypożyczalnia potrzebuje, żeby wyszukiwarki dobrze rozumiały, co oferuje, gdzie i w jakiej cenie.",
          solution:
            "Strona ma dane strukturalne firmy lokalnej z lokalizacją i przedziałem cen, osobny produkt dla każdego kampera z cenami sezonowymi oraz sekcję FAQ. Do tego mapa witryny, reguły dla robotów, generowany obrazek do udostępnień i osobne metadane dla każdej sekcji.",
        },
        {
          title: "Galeria bez CMS-a",
          problem:
            "Galeria zdjęć miała się rozrastać bez dokładania do małej strony systemu do zarządzania treścią.",
          solution:
            "Galeria odczytuje listę zdjęć z folderu każdego kampera w chwili zapytania, więc nowe zdjęcie pojawia się po dodaniu pliku. Obrazy są serwowane przez next/image.",
        },
      ],
      tools: ["Font Awesome", "Vercel Analytics"],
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
  kakobuy: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    services: ["web-applications", "frontend-backend"],
    schema: { type: "CreativeWork" },
    en: {
      title: "Kakobuy Spreadsheet: multi-site product catalog",
      description:
        "Kakobuy Spreadsheet case study: a Next.js catalog platform shared by three affiliate sites, with spreadsheet sync, instant search, a blog and an app API.",
      heading: "One catalog platform behind three sites",
      roleShort: "Platform, sites, sync, admin and app API",
      summary:
        "An independent affiliate catalog for Kakobuy users that gathers Taobao, Weidian and 1688 listings into one searchable reference. It is the main hub of a network of three sites that run on the same platform and share one database.",
      audience:
        "It is for shoppers who buy through the Kakobuy shopping agent and want to browse finds with photos and prices before they order. The site owner runs products, featured items, announcements, giveaways and the blog from an admin dashboard.",
      role:
        "Client work. I built the platform behind the network: the Next.js sites, the shared database, the catalog sync, the admin dashboard and the API used by the companion apps.",
      built: [
        "Catalog with categories, QC photos and server-rendered product pages",
        "Instant search with live results and prices, plus price filters and sorting",
        "Blog with tutorials and buying guides written in Markdown",
        "Hub linking the Oopbuy and ACBuy sites and the companion apps",
        "Link converter and parcel tracking with translated carrier updates",
        "Admin dashboard for products, image uploads, featured items, announcements, giveaways and the blog",
        "Accounts with Apple, Google or email sign-in, sync and push notifications for the apps",
      ],
      challenges: [
        {
          title: "Syncing a spreadsheet into the catalog safely",
          problem:
            "The catalog starts life in a Google Sheet, and its product links sit inside cell hyperlinks that plain exports drop.",
          solution:
            "The sync reads the Sheets API with full cell data, so the links come through. Rows are matched by the marketplace item ID, and new items stay hidden until an admin approves them. If a scrape comes back suspiciously short, the sync stops instead of wiping the catalog. It runs every six hours, retries temporary errors and has a dry-run mode.",
        },
        {
          title: "SEO across two domains",
          problem:
            "The same deployment answers on two domains, and search engines should see one canonical address for every page.",
          solution:
            "Canonical URLs come from a fixed allow-list of hosts, never from the request headers. The sitemap lists pages, categories, products and blog posts, and the site carries structured data for the website, products and articles.",
        },
        {
          title: "Readable tracking for Chinese carrier updates",
          problem:
            "Carrier updates for parcels from China often arrive in Chinese.",
          solution:
            "The tracking API reads the carrier page, finds the Chinese lines and translates them in parallel with a timeout for each line, falling back to the original text when a translation fails.",
        },
        {
          title: "Database connections on serverless",
          problem:
            "Many warm serverless instances can use up the database connection pool and slow every request down.",
          solution:
            "Each instance keeps a small connection pool that releases idle connections quickly, and busy endpoints send CDN cache headers so repeated requests do not reach the database.",
        },
      ],
      tools: ["Google Sheets API", "Cloudflare R2", "APNs and FCM", "jose"],
    },
  },
  oopbuy: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    services: ["web-applications", "frontend-backend"],
    schema: { type: "CreativeWork" },
    en: {
      title: "Oopbuy Spreadsheet: product pages with QC photos",
      description:
        "Oopbuy Spreadsheet case study: product pages with a full-screen QC photo viewer, direct buy links for six shopping agents and SEO for client-rendered pages.",
      heading: "Product pages with QC photo galleries",
      roleShort: "Site on the shared platform",
      summary:
        "The Oopbuy edition of the spreadsheet network: an independent affiliate catalog where every product has its own page with the price, view and buy-link counts, an agent picker and a full QC photo gallery.",
      audience:
        "It is for shoppers who order through Oopbuy or another agent and want to check warehouse QC photos before they buy.",
      role:
        "Client work. I built the site on the shared spreadsheet platform.",
      built: [
        "Product pages with price, views and buy-link clicks",
        "QC photo gallery with a full-screen viewer, keyboard paging and zoom",
        "Agent picker with direct buy links for six shopping agents",
        "Up to 16 similar products on every product page",
        "Categories with sorting and price filters",
        "Favourites, cart, quick search, link converter and parcel tracking",
      ],
      challenges: [
        {
          title: "Fast QC photo review",
          problem:
            "Shoppers judge quality from many warehouse photos and need to go through them quickly.",
          solution:
            "A full-screen viewer pages through photos with the arrow keys, wraps around at the end, zooms towards the cursor and locks page scrolling while it is open.",
        },
        {
          title: "One product, six agents",
          problem:
            "Every shopping agent uses its own URL format for the same product.",
          solution:
            "The product page reads the platform and item ID from the source link and builds a link for each agent. The link converter recognises 35 hostname patterns, including agent links that wrap the original URL, and unwraps them.",
        },
        {
          title: "SEO for a client-rendered product page",
          problem:
            "The product page body renders in the browser, but search engines and link previews still need the right title, description and image.",
          solution:
            "A server layout builds the title, description, canonical URL, Open Graph data and Product structured data from a cached request, so every product has complete metadata in the first response.",
        },
        {
          title: "Three branded sites on one catalog",
          problem:
            "Three sites share one database but must keep their own brand and canonical domain.",
          solution:
            "Each site pins its own canonical origin through an allow-list, and the branding differences are kept to a small set of files.",
        },
      ],
      tools: ["Cloudflare R2", "Vercel Analytics"],
    },
  },
  acbuy: {
    stack: ["nextjs", "tailwind", "prisma", "postgresql"],
    services: ["web-applications", "frontend-backend"],
    schema: { type: "CreativeWork" },
    en: {
      title: "ACBuy Spreadsheet: link converter and cart",
      description:
        "ACBuy Spreadsheet case study: a link converter for six shopping agents, a cart that stays in sync across tabs, favourites and translated parcel tracking.",
      heading: "Shopping tools for ACBuy users",
      roleShort: "Site on the shared platform",
      summary:
        "The ACBuy edition of the spreadsheet network. Next to the shared catalog it focuses on shopping tools: a converter that turns one product link into links for several agents, favourites, a cart with an estimated subtotal and parcel tracking.",
      audience:
        "It is for shoppers who use ACBuy or another agent and want to convert links, plan an order and follow parcels in one place, without creating an account.",
      role:
        "Client work. I built the site on the shared spreadsheet platform.",
      built: [
        "Link converter with ready-to-copy links for six shopping agents, ACBuy first",
        "Cart with quantities and an estimated subtotal",
        "Favourites list",
        "Parcel tracking with translated carrier updates",
        "Categories with price filters",
        "Quick search",
      ],
      challenges: [
        {
          title: "A cart without accounts that stays consistent",
          problem:
            "The cart lives in the browser, but shoppers open several tabs, and server rendering must not disagree with what the browser has stored.",
          solution:
            "The cart subscribes to its own change event and to the browser's storage event, so every tab updates. The server renders an empty cart, so hydration never mismatches. Stored lines are validated and quantities are kept between 1 and 99.",
        },
        {
          title: "Normalising messy agent links",
          problem:
            "Shoppers paste links in many shapes: desktop and mobile, with the item ID in the query, the path or the hash, sometimes wrapped inside another agent's link.",
          solution:
            "A server-side parser turns links from 35 hostname patterns into a platform and item ID, and the converter then builds ready-to-copy links for six agents.",
        },
        {
          title: "Readable tracking for Chinese carrier events",
          problem:
            "Carrier events for parcels from China often arrive in Chinese.",
          solution:
            "The shared tracking API reads the carrier page and translates the Chinese lines in parallel, keeping the original text when a translation fails.",
        },
      ],
      tools: ["Cloudflare R2", "Vercel Analytics"],
    },
  },
  "kakobuy-app": {
    stack: ["ios", "swift", "android"],
    services: ["frontend-backend", "web-applications"],
    schema: { type: "MobileApplication", category: "ShoppingApplication" },
    en: {
      title: "Kakobuy App: native iOS app for a finds catalog",
      description:
        "Kakobuy App case study: a native SwiftUI app for iPhone and iPad with account sync, a native cart, translated parcel tracking and a fast image pipeline.",
      heading: "A native iPhone app for the Kakobuy Spreadsheet",
      roleShort: "iOS app and its backend endpoints",
      summary:
        "Kakobuy Spreadsheet brings the finds catalog to phones. On iPhone and iPad it is a native app with a hand-picked catalog, search and filters, collections synced to the user's account, parcel tracking with translated carrier updates and a currency converter with live rates. It is published on the App Store and Google Play.",
      audience:
        "It is for Kakobuy shoppers who browse finds on their phone and then check out on Kakobuy.",
      role:
        "Client work for Mediakron SRL. I built the iOS app in Swift and SwiftUI and the backend endpoints it uses on the Kakobuy site.",
      built: [
        "Native catalog with categories, search, price filters and sorting",
        "Favourites and collections synced to the user's account through the server",
        "Native cart with a hand-off to checkout on Kakobuy",
        "Parcel tracking with carrier updates translated into English",
        "Currency converter with live rates and a link converter",
        "Sign in with Apple, Google or email, and account deletion in the app",
        "Push notifications, announcements and giveaways",
        "Face ID app lock, Spotlight search for collections and home screen shortcuts",
      ],
      challenges: [
        {
          title: "A catalog app that feels native",
          problem:
            "App Review expects more than a website in a frame, but Kakobuy has no public order API, so checkout has to happen on Kakobuy.",
          solution:
            "I moved product management into native code: a native cart with quantities and an ordered state, an announcements inbox and iPad layouts, followed by a clear hand-off to checkout in an in-app browser.",
        },
        {
          title: "Sync across devices without iCloud",
          problem:
            "Favourites, collections and searches should follow the user between devices and platforms, not only between Apple devices.",
          solution:
            "The app pushes its local data to the server with a short delay and merges the server copy back per type: favourites and searches are combined, collections are merged by name, and local notes win over server ones. Users who are not signed in keep everything on the device.",
        },
        {
          title: "Smooth image-heavy feeds",
          problem:
            "Catalog feeds are mostly product photos, and scrolling should not stutter or download the same image twice.",
          solution:
            "An image pipeline merges simultaneous requests for the same URL, keeps decoded images in a size-limited memory cache on top of the URL cache, and category feeds load once and prefetch their images.",
        },
        {
          title: "App screens in the site's analytics",
          problem:
            "The site already uses web analytics, and the app's screens should be counted in the same place.",
          solution:
            "Native screen views are reported through a small page loaded in an off-screen web view, so they are counted by the same analytics script as the website.",
        },
      ],
      tools: ["SwiftUI", "UIKit", "WKWebView", "App Intents", "Core Spotlight"],
    },
  },
  "oopbuy-app": {
    stack: ["ios", "swift", "android"],
    services: ["frontend-backend", "web-applications"],
    schema: { type: "MobileApplication", category: "ShoppingApplication" },
    en: {
      title: "Oopbuy App: native iOS app for Oopbuy shoppers",
      description:
        "Oopbuy App case study: a SwiftUI app with prices in eight currencies, an in-app browser for agent pages, account sync and translated parcel tracking.",
      heading: "An iPhone app for Oopbuy shoppers",
      roleShort: "iOS app",
      summary:
        "Oopbuy Spreadsheet is a quick way to find products on Oopbuy from a phone. Shoppers browse a hand-picked catalog, search and filter, group finds into collections synced to their account and open any item in Oopbuy with one tap. It is published on the App Store and Google Play.",
      audience:
        "It is for shoppers who order through Oopbuy and want to browse, save and track their finds on the phone.",
      role:
        "Client work for Mediakron SRL. I built the iOS app in Swift and SwiftUI on top of the Oopbuy site's API.",
      built: [
        "Discover feed and a hand-picked catalog of trending finds",
        "Search by name or filter by category, price and sort order",
        "Prices in one of eight currencies, chosen during onboarding",
        "Watchlist and collections synced to the user's account through the server",
        "In-app browser for Oopbuy and other agent pages",
        "Parcel tracking with translated carrier updates and a link converter",
        "Privacy lock, home screen quick actions, Shortcuts and Spotlight",
      ],
      challenges: [
        {
          title: "Prices in the shopper's currency",
          problem:
            "The catalog is priced in US dollars, but shoppers think in their own currency.",
          solution:
            "The app loads exchange rates from the site's API, which caches them for an hour, and formats every price in search, product pages and feeds in the currency chosen during onboarding.",
        },
        {
          title: "Agent pages without leaving the app",
          problem:
            "Buying happens on the agent's website, and switching to Safari breaks the flow.",
          solution:
            "An in-app browser built on WKWebView has back, forward, reload and open in Safari, handles pop-ups, redirects and failures, and recovers when the web content process stops. Buy links are built per agent from the product's source link.",
        },
        {
          title: "One push backend for several apps",
          problem:
            "Two iOS apps and an Android app need push notifications from the same backend.",
          solution:
            "Devices are grouped by app bundle, so one APNs key signs pushes for every app in the team, and Android devices are reached through FCM. Both iOS apps send their bundle identifier when they register.",
        },
      ],
      tools: ["SwiftUI", "UIKit", "WKWebView", "App Intents", "Core Spotlight"],
    },
  },
};

export function caseStudyPath(slug, lang = "en") {
  return lang === "pl" ? `/pl/projekty/${slug}` : `/projects/${slug}`;
}

export function hasCaseStudy(slug, lang = "en") {
  return Boolean(CASE_STUDIES[slug]?.[lang]);
}

export const PL_CASE_STUDIES = Object.keys(CASE_STUDIES).filter((slug) => CASE_STUDIES[slug].pl);
