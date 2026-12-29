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
    pl: {
      title:
        "quickshop: sklepy serwerów Minecraft ze Stripe",
      description:
        "Jak zbudowałem quickshop, platformę sklepów dla serwerów Minecraft: wypłaty Stripe prosto do właścicieli, 23 motywy, 19 języków i plugin do dostawy w grze.",
      heading:
        "Sklepy serwerów Minecraft z wypłatami prosto przez Stripe",
      roleShort:
        "Projekt i development: aplikacja, płatności, plugin",
      summary:
        "quickshop to mój własny produkt: kreator sklepów dla serwerów Minecraft. Właściciel otwiera sklep z wybranym motywem, podłącza własne konto Stripe i sprzedaje rangi, klucze i przedmioty, a plugin dostarcza każdy zakup w grze.",
      audience:
        "Jest dla właścicieli serwerów Minecraft, którzy chcą mieć własny sklep bez pośrednika trzymającego pieniądze. Gracze dostają sklep w swoim języku i walucie, a właściciel dostaje wypłaty prosto na swoje konto Stripe.",
      role:
        "Mój własny produkt. Zbudowałem całość: aplikację w Next.js, integrację ze Stripe, system motywów i plugin w Javie, który działa na serwerach gry.",
      built: [
        "Kreator sklepów z 23 motywami, każdy z działającym sklepem demo, edytorem motywu i własnym CSS",
        "Onboarding Stripe Connect, dzięki któremu każdy sprzedawca dostaje pieniądze na własne konto Stripe",
        "Płatności metodami włączonymi na koncie Stripe sprzedawcy, takimi jak BLIK, iDEAL i Apple Pay",
        "Sklepy w 19 językach i 13 walutach, z jedną walutą na sklep",
        "Jeden plugin dla Spigot, Paper, Folia i Velocity, który dostarcza zakupy w grze",
        "Kody rabatowe z limitem użyć, vouchery prezentowe, zwroty i obsługa sporów",
        "Plany Free, Pro i Network: płatne plany rozliczane jako subskrypcje Stripe i z własnymi domenami",
        "Import produktów z Tebex i CraftingStore oraz członkowie zespołu i zaproszenia",
      ],
      challenges: [
        {
          title: "Płatności, które trafiają prosto do sprzedawcy",
          problem:
            "Platformy sklepowe często same zbierają pieniądze i wypłacają je sprzedawcom później. Chciałem, żeby każda płatność od początku trafiała na własne konto Stripe właściciela serwera, a platforma i tak pobierała opłatę za plan.",
          solution:
            "Każdy sprzedawca dostaje połączone konto Stripe z pełnym dostępem do panelu Stripe, zakładane przez hostowany onboarding Stripe. Każda płatność to bezpośrednie obciążenie tego konta z opłatą aplikacji zależną od planu sprzedawcy. Jeden endpoint webhooków obsługuje zdarzenia połączonych kont (zamówienia, zwroty, spory) i zdarzenia platformy (subskrypcje). Dane płatności są podpisane, a zamówienie zapisuje się dopiero wtedy, gdy zgadza się podpis i pobrana opłata.",
        },
        {
          title: "Każdy zakup dostarczony dokładnie raz",
          problem:
            "Serwery gier się restartują, padają i tracą połączenie. Kupiona ranga ma dotrzeć raz, nie zero razy i nie dwa, nawet gdy kilka serwerów w jednej sieci pyta o zamówienia tego samego sklepu.",
          solution:
            "Plugin co kilka sekund pyta API o niedostarczone zamówienia i przejmuje każde z nich jedną atomową aktualizacją w bazie, więc zamówienie może wziąć tylko jeden serwer. Zanim wyśle zgłoszenie, zapisuje je w dzienniku na dysku, więc po awarii ponawia je z tym samym tokenem, zamiast drugi raz wykonywać komendy. Zamówienia mogą czekać, aż gracz wejdzie na serwer, a zamówienia zwrócone lub objęte sporem nigdy nie są dostarczane.",
        },
        {
          title: "Jeden plugin na cztery platformy serwerowe",
          problem:
            "Spigot i Paper, Folia z wątkami regionów i proxy Velocity planują zadania na różne sposoby, a właściciel nie powinien musieć wybierać właściwej wersji.",
          solution:
            "Mała warstwa abstrakcji nad harmonogramem ma osobną implementację dla każdej platformy, a wielomodułowy projekt Maven pakuje wszystko do jednego pliku jar. Na każdej z nich działa ten sam mechanizm dostawy.",
        },
        {
          title: "Własny CSS, który nie zepsuje sklepu",
          problem:
            "Autorzy motywów i sprzedawcy mogą dodawać własny CSS do sklepów, w których płacą prawdziwi kupujący.",
          solution:
            "Napisany specjalnie do tego walidator CSS pilnuje limitów rozmiaru i liczby reguł, blokuje importy, zewnętrzne adresy i wartości przypominające skrypty oraz przyjmuje tylko selektory z udokumentowanej struktury sklepu. Motywy są trzymane w repozytorium na GitHubie, sprawdzane przed publikacją i dostają zrzuty podglądu z automatycznego workflow w Playwright.",
        },
      ],
      tools: ["Stripe Connect", "Stripe Billing", "NextAuth z Discordem", "Cloudflare R2", "Maven", "Playwright"],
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
    pl: {
      title:
        "quickpay: płatności na Discordzie ze Stripe",
      description:
        "Jak zbudowałem quickpay: sprzedawcy przyjmują płatności przez bota Discord, przycisk na stronie albo stronę produktu, a pieniądze trafiają na ich konto Stripe.",
      heading:
        "Płatności na Discordzie i stronach przez własne konto Stripe",
      roleShort:
        "Projekt i development: aplikacja, płatności, bot",
      summary:
        "quickpay to mój własny produkt płatniczy dla społeczności na Discordzie i stron internetowych. Sprzedawca loguje się przez Discorda, podłącza własne konto Stripe i sprzedaje przez bota na Discordzie, przycisk płatności na dowolnej stronie albo hostowaną stronę produktu.",
      audience:
        "Jest dla właścicieli serwerów Discord i twórców, którzy sprzedają role, dostęp, kody lub subskrypcje, oraz dla właścicieli stron, którzy chcą mieć przycisk płatności bez budowania własnego koszyka. Kupujący płacą przez Stripe Checkout i dostają zakup automatycznie.",
      role:
        "Mój własny produkt. Zbudowałem aplikację webową, backend płatności i webhooków, osadzany przycisk płatności i bota na Discorda.",
      built: [
        "Sklep w bocie na Discordzie z komendami /buy, /purchases i /subscriptions",
        "Produkty, które nadają rolę na stałe lub na określoną liczbę dni, wysyłają wiadomość albo wydają unikalny kod",
        "Miesięczne i roczne subskrypcje ról, zarządzane w portalu klienta Stripe",
        "Przycisk płatności na stronę: jeden własny element i jeden znacznik script z osadzonym Stripe Checkout",
        "Hostowane strony produktów z własnym obrazkiem do udostępnień i kodem QR",
        "Podpisane webhooki do serwera sprzedawcy dla płatności, zwrotów i sporów, z ponowieniami i dziennikiem dostarczeń",
        "Kody rabatowe, afiliacje, napiwki i cele zbiórek z nakładkami do OBS",
        "Strony publiczne, płatności i bot w 19 językach",
      ],
      challenges: [
        {
          title: "Płatności bez trzymania pieniędzy sprzedawców",
          problem:
            "Każdy sprzedawca musi dostawać pieniądze bezpośrednio, na własne konto i z własnym panelem Stripe, a quickpay i tak pobiera niewielką prowizję od sprzedaży.",
          solution:
            "Każdy sprzedawca dostaje połączone konto Stripe zakładane przez hostowany onboarding Stripe. Każda płatność, z Discorda albo ze strony, to bezpośrednie obciążenie konta sprzedawcy z opłatą aplikacji liczoną w najmniejszej jednostce waluty, a subskrypcje ról mają opłatę procentową. Jeśli dwa żądania próbują w tej samej chwili połączyć tego samego sprzedawcę, zostaje tylko jedno konto.",
        },
        {
          title: "Każda sprzedaż zapisana dokładnie raz",
          problem:
            "Stripe dostarcza webhooki co najmniej raz i nie zawsze po kolei, a kupujący może zamknąć kartę, zanim dotrze do strony z potwierdzeniem.",
          solution:
            "Sprzedaż jest zapisywana wyłącznie na podstawie webhooka, nigdy ze strony potwierdzenia, i tylko dla płatności utworzonych przez samo quickpay. Unikalny identyfikator płatności i blokady doradcze w Postgresie sprawiają, że powtórzone dostarczenia niczego nie psują. Zwroty i spory pobierają aktualne kwoty ze Stripe pod tą samą blokadą, więc spóźnione zdarzenie nie zapisze starych wartości.",
        },
        {
          title: "Niezawodna dostawa na Discorda i do serwerów sprzedawców",
          problem:
            "Po płatności kupujący oczekuje roli albo wiadomości od razu, a serwer sprzedawcy może być niedostępny w chwili wysłania zdarzenia.",
          solution:
            "Bot co 15 sekund sprawdza opłacone zamówienia, upewnia się, że rolę można bezpiecznie nadać, nadaje ją, potwierdza to w backendzie i dopiero wtedy pisze do kupującego, więc przerwa w działaniu nigdy nie wyśle potwierdzenia dwa razy. Bot pamięta, które role nadał, więc zwrot odbiera tylko te. Dla stron każde zdarzenie jest podpisane HMAC-SHA256 ze znacznikiem czasu i ponawiane według harmonogramu od minuty do 24 godzin.",
        },
        {
          title: "Kody rabatowe, których nie da się nadużyć",
          problem:
            "Kod z limitem kilku użyć może zostać wykorzystany przez kilku kupujących w tej samej sekundzie.",
          solution:
            "Każde użycie jest rezerwowane w transakcji bazy danych z blokadą, więc ostatniego użycia nie da się wydać dwa razy, a rezerwacja jest zwalniana, gdy płatność wygaśnie albo się nie powiedzie. Limity zapytań są zapisywane w Postgresie i liczone osobno dla klienta, sieci, strony i sprzedawcy.",
        },
      ],
      tools: ["Stripe Connect", "Stripe Checkout", "discord.js", "NextAuth z Discordem", "Vercel Cron"],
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
        "Profile music from Spotify or Apple Music",
        "Ten accent colours or a hex code, used as an accent or for the whole page",
        "Avatar and banner upload, with the banner on the card or behind the whole page",
        "18 types of links as a two-column list or icons, with one main button, badges and a view counter",
        "Sign-up protected by hCaptcha, log-in and password reset by email",
        "Dashboard with a live preview, drag and drop for links and a warning before unsaved changes are lost",
        "Homepage and features page with scroll scenes drawn in pixel art, which stay still when the system asks for reduced motion",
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
            "Social links are limited to known types and script-like URLs are rejected, colours must be hex values, song links from Spotify and Apple Music are validated and usernames follow a strict pattern. Avatars and banners accept PNG, JPEG, GIF and WebP up to 4 MB, and a Content Security Policy limits what a profile page can load.",
        },
      ],
      tools: ["NextAuth", "Cloudinary", "hCaptcha", "Nodemailer"],
    },
    pl: {
      title:
        "mbio: kreator stron link in bio w Next.js",
      description:
        "Studium przypadku mbio, mojego darmowego kreatora stron bio: profile pod @nazwą z muzyką, odznakami i linkami, podglądy linków i bezpieczne konta.",
      heading:
        "Darmowy kreator stron link in bio",
      roleShort:
        "Projekt i development: profile, panel, API",
      summary:
        "mbio to mój własny, darmowy kreator stron bio. Użytkownik rezerwuje nazwę i dostaje stronę pod adresem mbio.kotelek.dev/@nazwa z muzyką, kolorem akcentu, odznakami, linkami do social mediów i licznikiem wyświetleń.",
      audience:
        "Jest dla każdego, kto chce mieć jeden link do wklejenia w profilu, od prostej strony osobistej po coś bardziej rozbudowanego. Nie ma płatnego planu.",
      role:
        "Mój własny produkt. Zbudowałem strony profili, panel użytkownika, konta i API, które za nimi stoi.",
      built: [
        "Strony profili pod /@nazwa z własnym tytułem, opisem i obrazkiem podglądu",
        "Muzyka w profilu ze Spotify albo Apple Music",
        "Dziesięć kolorów akcentu albo kod hex, jako akcent lub kolor całej strony",
        "Przesyłanie awatara i banera, z banerem na karcie albo za całą stroną",
        "18 rodzajów linków jako lista w dwóch kolumnach albo ikony, z jednym głównym przyciskiem, odznakami i licznikiem wyświetleń",
        "Rejestracja chroniona przez hCaptcha, logowanie i reset hasła przez e-mail",
        "Panel z podglądem na żywo, przeciąganiem linków i ostrzeżeniem przed utratą niezapisanych zmian",
        "Strona główna i strona funkcji ze scenami w pixel arcie, które reagują na przewijanie, a przy ograniczonym ruchu w systemie stoją w miejscu",
      ],
      challenges: [
        {
          title: "Podgląd linku dla każdego profilu",
          problem:
            "Linki do bio trafiają na czaty i do social mediów, gdzie ogólny podgląd wygląda tak samo dla każdego użytkownika.",
          solution:
            "Każda strona @nazwa buduje własny tytuł, opis oraz obrazek Open Graph i Twitter z awatara użytkownika, a kolor motywu przeglądarki ustawia na kolor akcentu użytkownika.",
        },
        {
          title: "Reset hasła, który nie zdradza kont",
          problem:
            "Formularz resetu nie powinien zdradzać, czy dany adres e-mail ma konto, a linki resetujące nie powinny działać w nieskończoność.",
          solution:
            "Tokeny resetu są losowe, wygasają po 24 godzinach i są przechowywane wyłącznie jako hash. Formularz odpowiada tak samo bez względu na to, czy adres istnieje, i ma limity na adres IP i na adres e-mail. Logowanie trwa tyle samo dla nieistniejących kont, a rejestracja wymaga sprawdzenia hCaptcha po stronie serwera.",
        },
        {
          title: "Treści profili od użytkowników",
          problem:
            "Każdy profil pokazuje linki, kolory i osadzenia wybrane przez właściciela, na stronie, którą może otworzyć każdy.",
          solution:
            "Linki do social mediów są ograniczone do znanych typów, a adresy przypominające skrypty są odrzucane. Kolory muszą być wartościami hex, linki do utworów ze Spotify i Apple Music są walidowane, a nazwy użytkowników muszą pasować do ścisłego wzorca. Awatary i banery przyjmują PNG, JPEG, GIF i WebP do 4 MB, a Content Security Policy ogranicza, co strona profilu może załadować.",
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
    pl: {
      title:
        "Kakobuy Spreadsheet: katalog dla trzech stron",
      description:
        "Studium przypadku Kakobuy Spreadsheet: katalog w Next.js wspólny dla trzech stron afiliacyjnych, z synchronizacją arkusza, wyszukiwarką i API dla aplikacji.",
      heading:
        "Jedna platforma katalogowa za trzema stronami",
      roleShort:
        "Platforma, strony, synchronizacja, panel i API",
      summary:
        "Niezależny katalog afiliacyjny dla użytkowników Kakobuy, który zbiera oferty z Taobao, Weidian i 1688 w jeden przeszukiwalny zbiór. To główna strona sieci trzech serwisów, które działają na tej samej platformie i dzielą jedną bazę danych.",
      audience:
        "Jest dla osób kupujących przez agenta zakupowego Kakobuy, które chcą przejrzeć znaleziska ze zdjęciami i cenami przed zamówieniem. Właściciel strony zarządza produktami, wyróżnieniami, ogłoszeniami, konkursami i blogiem w panelu administracyjnym.",
      role:
        "Projekt dla klienta. Zbudowałem platformę, na której stoi cała sieć: strony w Next.js, wspólną bazę danych, synchronizację katalogu, panel administracyjny i API używane przez aplikacje mobilne.",
      built: [
        "Katalog z kategoriami, zdjęciami QC i stronami produktów renderowanymi na serwerze",
        "Wyszukiwanie na żywo z wynikami i cenami oraz filtry cen i sortowanie",
        "Blog z tutorialami i poradnikami zakupowymi pisanymi w Markdownie",
        "Strona łącząca serwisy Oopbuy i ACBuy oraz aplikacje mobilne",
        "Konwerter linków i śledzenie paczek z przetłumaczonymi komunikatami przewoźników",
        "Panel administracyjny do produktów, przesyłania zdjęć, wyróżnień, ogłoszeń, konkursów i bloga",
        "Konta z logowaniem przez Apple, Google lub e-mail, synchronizacja i powiadomienia push dla aplikacji",
      ],
      challenges: [
        {
          title: "Bezpieczna synchronizacja arkusza z katalogiem",
          problem:
            "Katalog powstaje w Arkuszu Google, a linki do produktów siedzą w hiperłączach komórek, które zwykły eksport gubi.",
          solution:
            "Synchronizacja czyta Sheets API z pełnymi danymi komórek, więc linki przechodzą. Wiersze są dopasowywane po identyfikatorze produktu z marketplace'u, a nowe pozycje pozostają ukryte, dopóki administrator ich nie zatwierdzi. Jeśli pobrane dane są podejrzanie krótkie, synchronizacja się zatrzymuje, zamiast wyczyścić katalog. Działa co sześć godzin, ponawia chwilowe błędy i ma tryb próbny.",
        },
        {
          title: "SEO na dwóch domenach",
          problem:
            "To samo wdrożenie odpowiada na dwóch domenach, a wyszukiwarki powinny widzieć jeden kanoniczny adres każdej strony.",
          solution:
            "Adresy kanoniczne pochodzą ze stałej listy dozwolonych hostów, nigdy z nagłówków żądania. Mapa witryny obejmuje strony, kategorie, produkty i wpisy na blogu, a serwis ma dane strukturalne dla witryny, produktów i artykułów.",
        },
        {
          title: "Czytelne śledzenie chińskich komunikatów przewoźników",
          problem:
            "Komunikaty przewoźników o paczkach z Chin często przychodzą po chińsku.",
          solution:
            "API śledzenia czyta stronę przewoźnika, znajduje chińskie linie i tłumaczy je równolegle z limitem czasu dla każdej linii, a gdy tłumaczenie się nie uda, zostawia oryginalny tekst.",
        },
        {
          title: "Połączenia z bazą na serverless",
          problem:
            "Wiele rozgrzanych instancji serverless może wyczerpać pulę połączeń z bazą i spowolnić każde żądanie.",
          solution:
            "Każda instancja ma małą pulę połączeń, która szybko zwalnia nieużywane połączenia, a często odpytywane endpointy wysyłają nagłówki cache dla CDN, więc powtarzane żądania nie trafiają do bazy.",
        },
      ],
      tools: ["Google Sheets API", "Cloudflare R2", "APNs i FCM", "jose"],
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
    pl: {
      title:
        "Oopbuy Spreadsheet: produkty ze zdjęciami QC",
      description:
        "Studium przypadku Oopbuy Spreadsheet: strony produktów z pełnoekranową przeglądarką zdjęć QC, linki zakupu dla sześciu agentów i SEO dla stron z przeglądarki.",
      heading:
        "Strony produktów z galeriami zdjęć QC",
      roleShort:
        "Serwis na wspólnej platformie",
      summary:
        "Wersja sieci spreadsheetów dla Oopbuy: niezależny katalog afiliacyjny, w którym każdy produkt ma własną stronę z ceną, liczbą wyświetleń i kliknięć w link zakupu, wyborem agenta i pełną galerią zdjęć QC.",
      audience:
        "Jest dla osób zamawiających przez Oopbuy lub innego agenta, które chcą przed zakupem obejrzeć zdjęcia QC z magazynu.",
      role:
        "Projekt dla klienta. Zbudowałem serwis na wspólnej platformie spreadsheetów.",
      built: [
        "Strony produktów z ceną, wyświetleniami i kliknięciami w link zakupu",
        "Galeria zdjęć QC z pełnoekranową przeglądarką, przełączaniem z klawiatury i powiększeniem",
        "Wybór agenta z bezpośrednimi linkami zakupu dla sześciu agentów",
        "Do 16 podobnych produktów na każdej stronie produktu",
        "Kategorie z sortowaniem i filtrami cen",
        "Ulubione, koszyk, szybkie wyszukiwanie, konwerter linków i śledzenie paczek",
      ],
      challenges: [
        {
          title: "Szybki przegląd zdjęć QC",
          problem:
            "Kupujący oceniają jakość na podstawie wielu zdjęć z magazynu i muszą szybko je przejrzeć.",
          solution:
            "Pełnoekranowa przeglądarka przełącza zdjęcia strzałkami na klawiaturze, po ostatnim wraca do pierwszego, powiększa w stronę kursora i blokuje przewijanie strony, gdy jest otwarta.",
        },
        {
          title: "Jeden produkt, sześciu agentów",
          problem:
            "Każdy agent zakupowy używa własnego formatu adresu dla tego samego produktu.",
          solution:
            "Strona produktu odczytuje platformę i identyfikator produktu z linku źródłowego i buduje link dla każdego agenta. Konwerter linków rozpoznaje 35 wzorców nazw hostów, w tym linki agentów, które opakowują oryginalny adres, i je rozpakowuje.",
        },
        {
          title: "SEO dla strony produktu renderowanej w przeglądarce",
          problem:
            "Treść strony produktu renderuje się w przeglądarce, a wyszukiwarki i podglądy linków i tak potrzebują właściwego tytułu, opisu i obrazka.",
          solution:
            "Layout po stronie serwera buduje tytuł, opis, adres kanoniczny, dane Open Graph i dane strukturalne Product z zapytania zapisanego w cache, więc każdy produkt ma komplet metadanych już w pierwszej odpowiedzi.",
        },
        {
          title: "Trzy marki na jednym katalogu",
          problem:
            "Trzy serwisy dzielą jedną bazę danych, ale muszą zachować własną markę i kanoniczną domenę.",
          solution:
            "Każdy serwis ustala własny kanoniczny adres przez listę dozwolonych hostów, a różnice w wyglądzie marek ograniczają się do kilku plików.",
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
    pl: {
      title:
        "ACBuy Spreadsheet: konwerter linków i koszyk",
      description:
        "Studium przypadku ACBuy Spreadsheet: konwerter linków dla sześciu agentów, koszyk zgodny między kartami, ulubione i śledzenie paczek z tłumaczeniem komunikatów.",
      heading:
        "Narzędzia zakupowe dla użytkowników ACBuy",
      roleShort:
        "Serwis na wspólnej platformie",
      summary:
        "Wersja sieci spreadsheetów dla ACBuy. Obok wspólnego katalogu stawia na narzędzia zakupowe: konwerter, który zamienia jeden link do produktu na linki dla kilku agentów, ulubione, koszyk z szacowaną sumą i śledzenie paczek.",
      audience:
        "Jest dla osób kupujących przez ACBuy lub innego agenta, które chcą w jednym miejscu konwertować linki, planować zamówienie i śledzić paczki, bez zakładania konta.",
      role:
        "Projekt dla klienta. Zbudowałem serwis na wspólnej platformie spreadsheetów.",
      built: [
        "Konwerter linków z gotowymi do skopiowania linkami dla sześciu agentów, z ACBuy na pierwszym miejscu",
        "Koszyk z ilościami i szacowaną sumą",
        "Lista ulubionych",
        "Śledzenie paczek z przetłumaczonymi komunikatami przewoźników",
        "Kategorie z filtrami cen",
        "Szybkie wyszukiwanie",
      ],
      challenges: [
        {
          title: "Spójny koszyk bez kont",
          problem:
            "Koszyk żyje w przeglądarce, ale kupujący otwierają kilka kart, a renderowanie na serwerze nie może się kłócić z tym, co zapisała przeglądarka.",
          solution:
            "Koszyk nasłuchuje własnego zdarzenia zmiany i zdarzenia storage przeglądarki, więc aktualizuje się w każdej karcie. Serwer renderuje pusty koszyk, więc hydratacja nigdy się nie rozjeżdża. Zapisane pozycje są walidowane, a ilości mieszczą się w zakresie od 1 do 99.",
        },
        {
          title: "Porządek w chaotycznych linkach agentów",
          problem:
            "Kupujący wklejają linki w wielu postaciach: z wersji desktopowej i mobilnej, z identyfikatorem produktu w parametrze, ścieżce albo po znaku #, czasem opakowane w link innego agenta.",
          solution:
            "Parser po stronie serwera zamienia linki z 35 wzorców nazw hostów na platformę i identyfikator produktu, a konwerter buduje z nich gotowe do skopiowania linki dla sześciu agentów.",
        },
        {
          title: "Czytelne śledzenie chińskich komunikatów przewoźników",
          problem:
            "Zdarzenia przewoźników dla paczek z Chin często przychodzą po chińsku.",
          solution:
            "Wspólne API śledzenia czyta stronę przewoźnika i tłumaczy chińskie linie równolegle, a gdy tłumaczenie się nie uda, zostawia oryginalny tekst.",
        },
      ],
      tools: ["Cloudflare R2", "Vercel Analytics"],
    },
  },
  "kakobuy-app": {
    stack: ["ios", "swift", "swiftui", "android", "kotlin"],
    services: ["mobile-apps", "frontend-backend"],
    schema: { type: "MobileApplication", category: "ShoppingApplication" },
    en: {
      title: "Kakobuy App: native iOS and Android catalog app",
      description:
        "Kakobuy App case study: native apps for iPhone in SwiftUI and Android in Kotlin, with account sync, a native cart, translated parcel tracking and fast feeds.",
      heading: "Native iPhone and Android apps for the Kakobuy Spreadsheet",
      roleShort: "iOS and Android apps and their backend endpoints",
      summary:
        "Kakobuy Spreadsheet brings the finds catalog to phones. On iPhone and iPad it is a native SwiftUI app with a hand-picked catalog, search and filters, collections synced to the user's account, parcel tracking with translated carrier updates and a currency converter with live rates. On Android it is a native Kotlin app, Kakobuy Sheets, with 100K+ downloads on Google Play.",
      audience:
        "It is for Kakobuy shoppers who browse finds on their phone and then check out on Kakobuy.",
      role:
        "Client work for Mediakron SRL. I built the iOS app in Swift and SwiftUI, the native Android app in Kotlin and the backend endpoints both apps use on the Kakobuy site.",
      built: [
        "Native catalog with categories, search, price filters and sorting",
        "Native Android app in Kotlin, published on Google Play as Kakobuy Sheets",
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
      tools: ["UIKit", "WKWebView", "App Intents", "Core Spotlight"],
    },
    pl: {
      title:
        "Kakobuy App: natywna aplikacja na iOS i Androida",
      description:
        "Studium przypadku Kakobuy App: natywne aplikacje na iPhone'a w SwiftUI i na Androida w Kotlinie, z synchronizacją konta, koszykiem i śledzeniem paczek.",
      heading:
        "Natywne aplikacje na iPhone'a i Androida dla Kakobuy Spreadsheet",
      roleShort:
        "Aplikacje na iOS i Androida oraz ich endpointy",
      summary:
        "Kakobuy Spreadsheet przenosi katalog znalezisk na telefony. Na iPhonie i iPadzie to natywna aplikacja w SwiftUI z ręcznie wybranym katalogiem, wyszukiwarką i filtrami, kolekcjami zsynchronizowanymi z kontem, śledzeniem paczek z przetłumaczonymi komunikatami przewoźników i przelicznikiem walut z aktualnymi kursami. Na Androidzie to natywna aplikacja w Kotlinie, Kakobuy Sheets, z ponad 100 tys. pobrań w Google Play.",
      audience:
        "Jest dla osób kupujących przez Kakobuy, które przeglądają znaleziska na telefonie, a potem finalizują zamówienie w Kakobuy.",
      role:
        "Projekt dla klienta, firmy Mediakron SRL. Zbudowałem aplikację na iOS w Swift i SwiftUI, natywną aplikację na Androida w Kotlinie i endpointy w backendzie serwisu Kakobuy, z których korzystają obie.",
      built: [
        "Natywny katalog z kategoriami, wyszukiwarką, filtrami cen i sortowaniem",
        "Natywna aplikacja na Androida w Kotlinie, opublikowana w Google Play jako Kakobuy Sheets",
        "Ulubione i kolekcje synchronizowane z kontem użytkownika przez serwer",
        "Natywny koszyk z przejściem do finalizacji zamówienia w Kakobuy",
        "Śledzenie paczek z komunikatami przewoźników przetłumaczonymi na angielski",
        "Przelicznik walut z aktualnymi kursami i konwerter linków",
        "Logowanie przez Apple, Google lub e-mail oraz usuwanie konta w aplikacji",
        "Powiadomienia push, ogłoszenia i konkursy",
        "Blokada aplikacji przez Face ID, wyszukiwanie kolekcji w Spotlight i skróty na ekranie głównym",
      ],
      challenges: [
        {
          title: "Aplikacja katalogowa, która działa natywnie",
          problem:
            "App Review oczekuje czegoś więcej niż strony w ramce, a Kakobuy nie ma publicznego API zamówień, więc finalizacja zakupu musi odbywać się w Kakobuy.",
          solution:
            "Przeniosłem zarządzanie produktami do natywnego kodu: natywny koszyk z ilościami i stanem zamówienia, skrzynkę ogłoszeń i układy na iPada, a na końcu wyraźne przejście do finalizacji zamówienia w przeglądarce w aplikacji.",
        },
        {
          title: "Synchronizacja między urządzeniami bez iCloud",
          problem:
            "Ulubione, kolekcje i wyszukiwania powinny podążać za użytkownikiem między urządzeniami i platformami, nie tylko między urządzeniami Apple.",
          solution:
            "Aplikacja z krótkim opóźnieniem wysyła lokalne dane na serwer i scala kopię z serwera osobno dla każdego typu: ulubione i wyszukiwania są łączone, kolekcje scalane po nazwie, a lokalne notatki mają pierwszeństwo przed tymi z serwera. Niezalogowani użytkownicy trzymają wszystko na urządzeniu.",
        },
        {
          title: "Płynne listy pełne zdjęć",
          problem:
            "Listy w katalogu to głównie zdjęcia produktów, a przewijanie nie powinno się zacinać ani pobierać tego samego zdjęcia dwa razy.",
          solution:
            "Potok obrazów łączy równoczesne żądania o ten sam adres i trzyma zdekodowane obrazy w pamięci podręcznej z limitem rozmiaru, nad cache adresów URL, a listy kategorii ładują się raz i z wyprzedzeniem pobierają zdjęcia.",
        },
        {
          title: "Ekrany aplikacji w statystykach strony",
          problem:
            "Strona korzysta już z analityki webowej, a wyświetlenia ekranów aplikacji powinny być liczone w tym samym miejscu.",
          solution:
            "Natywne wyświetlenia ekranów są raportowane przez małą stronę ładowaną w niewidocznym web view, więc liczy je ten sam skrypt analityki co stronę.",
        },
      ],
      tools: ["UIKit", "WKWebView", "App Intents", "Core Spotlight"],
    },
  },
  "oopbuy-app": {
    stack: ["ios", "swift", "swiftui", "android", "kotlin"],
    services: ["mobile-apps", "frontend-backend"],
    schema: { type: "MobileApplication", category: "ShoppingApplication" },
    en: {
      title: "Oopbuy App: native iOS and Android shopping app",
      description:
        "Oopbuy App case study: native apps in SwiftUI and Kotlin with prices in eight currencies, an in-app browser for agent pages, account sync and parcel tracking.",
      heading: "iPhone and Android apps for Oopbuy shoppers",
      roleShort: "iOS and Android apps",
      summary:
        "Oopbuy Spreadsheet is a quick way to find products on Oopbuy from a phone. Shoppers browse a hand-picked catalog, search and filter, group finds into collections synced to their account and open any item in Oopbuy with one tap. It is a native SwiftUI app on the App Store and a native Kotlin app, Oopbuy Sheets, with 1K+ downloads on Google Play.",
      audience:
        "It is for shoppers who order through Oopbuy and want to browse, save and track their finds on the phone.",
      role:
        "Client work for Mediakron SRL. I built the iOS app in Swift and SwiftUI and the native Android app in Kotlin, both on top of the Oopbuy site's API.",
      built: [
        "Discover feed and a hand-picked catalog of trending finds",
        "Native Android app in Kotlin, published on Google Play as Oopbuy Sheets",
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
            "Two iOS apps and their Android versions need push notifications from the same backend.",
          solution:
            "Devices are grouped by app bundle, so one APNs key signs pushes for every app in the team, and Android devices are reached through FCM. Both iOS apps send their bundle identifier when they register.",
        },
      ],
      tools: ["UIKit", "WKWebView", "App Intents", "Core Spotlight"],
    },
    pl: {
      title:
        "Oopbuy App: natywna aplikacja na iOS i Androida",
      description:
        "Studium przypadku Oopbuy App: natywne aplikacje w SwiftUI i Kotlinie z cenami w ośmiu walutach, przeglądarką stron agentów, synchronizacją i śledzeniem paczek.",
      heading:
        "Aplikacje na iPhone'a i Androida dla kupujących w Oopbuy",
      roleShort:
        "Aplikacje na iOS i Androida",
      summary:
        "Oopbuy Spreadsheet to szybki sposób na szukanie produktów w Oopbuy z telefonu. Kupujący przeglądają ręcznie wybrany katalog, szukają i filtrują, grupują znaleziska w kolekcje zsynchronizowane z kontem i otwierają dowolny produkt w Oopbuy jednym dotknięciem. To natywna aplikacja w SwiftUI w App Store i natywna aplikacja w Kotlinie, Oopbuy Sheets, z ponad 1 tys. pobrań w Google Play.",
      audience:
        "Jest dla osób zamawiających przez Oopbuy, które chcą przeglądać, zapisywać i śledzić znaleziska na telefonie.",
      role:
        "Projekt dla klienta, firmy Mediakron SRL. Zbudowałem aplikację na iOS w Swift i SwiftUI oraz natywną aplikację na Androida w Kotlinie, obie na bazie API serwisu Oopbuy.",
      built: [
        "Ekran odkrywania i ręcznie wybrany katalog popularnych znalezisk",
        "Natywna aplikacja na Androida w Kotlinie, opublikowana w Google Play jako Oopbuy Sheets",
        "Wyszukiwanie po nazwie i filtry kategorii, ceny i kolejności",
        "Ceny w jednej z ośmiu walut, wybranej przy pierwszym uruchomieniu",
        "Lista obserwowanych i kolekcje synchronizowane z kontem użytkownika przez serwer",
        "Przeglądarka w aplikacji dla Oopbuy i stron innych agentów",
        "Śledzenie paczek z przetłumaczonymi komunikatami przewoźników i konwerter linków",
        "Blokada prywatności, szybkie akcje na ekranie głównym, Skróty i Spotlight",
      ],
      challenges: [
        {
          title: "Ceny w walucie kupującego",
          problem:
            "Katalog ma ceny w dolarach amerykańskich, a kupujący myślą we własnej walucie.",
          solution:
            "Aplikacja pobiera kursy walut z API serwisu, które trzyma je w cache przez godzinę, i formatuje każdą cenę w wyszukiwarce, na stronach produktów i w listach w walucie wybranej przy pierwszym uruchomieniu.",
        },
        {
          title: "Strony agentów bez wychodzenia z aplikacji",
          problem:
            "Zakup odbywa się na stronie agenta, a przejście do Safari przerywa cały proces.",
          solution:
            "Przeglądarka w aplikacji zbudowana na WKWebView ma przyciski wstecz, dalej, odśwież i otwórz w Safari, obsługuje wyskakujące okna, przekierowania i błędy oraz wraca do działania, gdy proces treści webowych się zatrzyma. Linki zakupu są budowane osobno dla każdego agenta z linku źródłowego produktu.",
        },
        {
          title: "Jeden backend powiadomień dla kilku aplikacji",
          problem:
            "Dwie aplikacje na iOS i ich wersje na Androida potrzebują powiadomień push z tego samego backendu.",
          solution:
            "Urządzenia są grupowane według pakietu aplikacji, więc jeden klucz APNs podpisuje powiadomienia dla każdej aplikacji w zespole, a urządzenia z Androidem dostają je przez FCM. Obie aplikacje na iOS wysyłają przy rejestracji swój identyfikator pakietu.",
        },
      ],
      tools: ["UIKit", "WKWebView", "App Intents", "Core Spotlight"],
    },
  },
};

export { caseStudyPath } from "@/lib/paths";

export function hasCaseStudy(slug, lang = "en") {
  return Boolean(CASE_STUDIES[slug]?.[lang]);
}

export const PL_CASE_STUDIES = Object.keys(CASE_STUDIES).filter((slug) => CASE_STUDIES[slug].pl);
