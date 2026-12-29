export const SERVICES = [
  {
    slug: "websites",
    tech: ["nextjs", "react", "tailwind", "threejs", "prisma", "postgresql", "cloudflare", "vercel"],
    proof: [
      { slug: "solidlayer", shot: 0 },
      { slug: "kampery", shot: 1 },
    ],
    en: {
      path: "/services/websites",
      title: "Websites for businesses",
      summary:
        "Company websites in Next.js that explain your offer at a glance: service pages, catalogs with options, enquiry and upload forms, and an admin panel.",
      metaTitle: "Next.js websites for businesses",
      description:
        "Custom business websites built in Next.js: service pages, catalogs with prices, enquiry and file upload forms, an admin panel and technical SEO from the start.",
      serviceType: "Website development",
      eyebrow: "Websites",
      heading: ["Websites for businesses,", "built in Next.js."],
      lead:
        "A website that explains your offer in one screen, pulls its catalog from a database and drops every enquiry straight into your inbox. I build it in Next.js, rendered on the server and ready for search engines from day one. SolidLayer, a 3D printing studio, and Kampery J&J, a camper rental, run on sites I built.",
      need: "A website that brings in enquiries",
      pitch:
        "A fast, server-rendered site that explains your offer, shows your catalog and sends every enquiry straight to your inbox.",
      points: [
        "Service pages and catalogs",
        "Enquiry and file upload forms",
        "Admin panel for products and prices",
        "Technical SEO from day one",
      ],
      showcase: {
        title: "Book a table on a sample restaurant site",
        description:
          "One codebase on a phone, a tablet and a desktop. Switch the device, jump to the opening hours and the map, or send a test booking and see the email the restaurant gets.",
        note: "Bistro Lumen is a made-up restaurant. The real sites I built are linked further down.",
        devicesLabel: "Preview size",
        devices: { phone: "Phone", tablet: "Tablet", desktop: "Desktop" },
        viewport: "Viewport",
        previewLabel: "Sample restaurant website",
        sectionsLabel: "Jump to a section",
        sections: [
          { id: "hero", label: "Top" },
          { id: "menu", label: "Menu" },
          { id: "hours", label: "Hours and map" },
          { id: "book", label: "Booking" },
          { id: "footer", label: "Contact" },
        ],
        tryBooking: "Send a test booking",
        notice: {
          from: "Email to the restaurant",
          title: "New table booking",
          line: "Table for 2, {day} at {time}",
          confirm: "Confirmation sent to the guest",
        },
        site: {
          url: "bistro-lumen.example",
          brand: "Bistro Lumen",
          nav: ["Menu", "Hours", "Booking"],
          cta: "Book a table",
          openNow: "Open today until 22:00",
          heroTitle: "Seasonal plates and fresh pasta, open late.",
          heroText: "Book a table in under a minute. You get a confirmation by email and the kitchen knows you are coming.",
          heroPrimary: "Book a table",
          heroSecondary: "See the menu",
          menuTitle: "From the menu",
          dishes: [
            { name: "Burrata", price: "€14", text: "Roasted tomatoes, basil oil" },
            { name: "Tagliatelle", price: "€19", text: "Wild mushrooms, parmesan" },
            { name: "Lemon tart", price: "€8", text: "Torched meringue" },
          ],
          hoursTitle: "Hours and location",
          hours: [
            ["Mon to Thu", "12:00 to 22:00"],
            ["Fri and Sat", "12:00 to 23:00"],
            ["Sun", "12:00 to 20:00"],
          ],
          address: "12 Sample Street",
          bookTitle: "Book a table",
          bookText: "Pick a day and a time. The confirmation arrives by email right away.",
          dayLabel: "Day",
          days: ["Today", "Tomorrow", "Friday"],
          daysInline: ["today", "tomorrow", "Friday"],
          timeLabel: "Time",
          times: ["18:00", "18:30", "19:00", "20:30"],
          fields: ["Name", "Phone or email"],
          send: "Request a table",
          sentTitle: "Booking received",
          sentText: "Table for 2, {day} at {time}. Check your inbox for the confirmation.",
          footer: "Phone · Email · 12 Sample Street",
        },
      },
      audienceTitle: "Who a custom website is for",
      audience: [
        "Service businesses that win clients through enquiries, calls or quote requests and need a site that explains the offer clearly.",
        "Companies with a catalog, price list or gallery that they want to update without calling a developer every time.",
        "Owners who have outgrown a template or page builder and need features it cannot provide, like file uploads, calculators or interactive previews.",
      ],
      buildsTitle: "What I build for business websites",
      builds: [
        {
          title: "Company and service pages",
          text:
            "Home, offer, process, FAQ and contact pages structured around the questions your customers ask, with one clear next step on each page.",
        },
        {
          title: "Catalogs and price lists",
          text:
            "Products or offers stored in a database, with categories and options. On SolidLayer each design has material, colour and size options that change the price.",
        },
        {
          title: "Enquiry and upload forms",
          text:
            "Forms that notify you by email and send the customer a confirmation. SolidLayer accepts 3D model files up to 50 MB, uploaded straight to private storage.",
        },
        {
          title: "Admin panel",
          text:
            "A simple panel to edit products, photos and prices, read messages or manage bookings. The Kampery J&J owner keeps rental dates in a 12-month calendar that blocks overlapping bookings.",
        },
        {
          title: "Interactive elements",
          text:
            "3D model previews with three.js, photo galleries, before and after comparisons and seasonal price tables, designed with phones in mind.",
        },
        {
          title: "Technical SEO",
          text:
            "Titles, descriptions, a sitemap, robots rules, Open Graph images and structured data such as LocalBusiness, Product and FAQ, set up from the start.",
        },
      ],
      included: [
        "Responsive layout for phones, tablets and desktops",
        "Contact or enquiry forms with email notifications",
        "Technical SEO: metadata, sitemap, robots rules and structured data",
        "Open Graph images for links shared on social media and messengers",
        "Cookie consent where the site uses cookies",
        "Deployment with your domain connected",
        "Fixes and changes after launch on request",
      ],
      proofNotes: {
        solidlayer:
          "Website for a CAD design and 3D printing studio: an interactive 3D hero, a catalog with material, colour and size options, file uploads up to 50 MB and an admin panel with a mail inbox.",
        kampery:
          "Website for a camper rental company: three campers with seasonal prices, a photo gallery, one-tap phone and email contact and a booking calendar for the owner.",
      },
      faq: [
        {
          q: "Can I update the content myself?",
          a:
            "Yes, where it makes sense. Content that changes often, like products, prices or photos, can live in a database with an admin panel, as on SolidLayer. Pages that rarely change stay in code, which keeps the site simple.",
        },
        {
          q: "Why Next.js and not WordPress or a site builder?",
          a:
            "A site builder is often enough for a simple page. A custom Next.js site makes sense when you need features a builder does not offer, like file uploads, a catalog with price options or a 3D preview, and when you want full control over the code. Pages are rendered on the server, so visitors and search engines get complete HTML.",
        },
        {
          q: "Will the website be ready for Google?",
          a:
            "It gets the technical basics: a unique title and description for each page, a sitemap, robots rules, structured data and Open Graph images, as on SolidLayer and Kampery J&J. Positions in search also depend on your content and competition, so I do not promise rankings.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "Mainly the number of pages, whether texts and photos are ready, whether you need a database and an admin panel, and custom features such as file uploads, calculators or 3D previews. After the brief you get a written scope and a quote for that scope.",
        },
        {
          q: "Do you help after launch?",
          a:
            "Yes. Fixes, new sections and changes work like the original project: you describe what you need, I scope and quote it, then build it.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/strony-internetowe",
      title: "Strony internetowe dla firm",
      summary:
        "Strony firmowe w Next.js, które tłumaczą ofertę od pierwszego ekranu: opis usług, katalogi z opcjami, formularze zapytań i plików oraz panel administracyjny.",
      metaTitle: "Strony internetowe dla firm w Next.js",
      description:
        "Tworzę strony internetowe dla firm w Next.js: opis usług, katalog z cenami, formularze zapytań i przesyłania plików, panel administracyjny i techniczne SEO.",
      serviceType: "Tworzenie stron internetowych",
      eyebrow: "Strony internetowe",
      heading: ["Strony internetowe dla firm,", "zbudowane w Next.js."],
      lead:
        "Strona, która tłumaczy ofertę na jednym ekranie, pobiera katalog z bazy danych i wrzuca każde zapytanie prosto do twojej skrzynki. Buduję ją w Next.js, renderowaną na serwerze i gotową pod wyszukiwarki od pierwszego dnia. Na stronach, które zbudowałem, działają SolidLayer, pracownia druku 3D, i Kampery J&J, wypożyczalnia kamperów.",
      need: "Strona, która przynosi zapytania",
      pitch:
        "Szybka strona renderowana na serwerze, która tłumaczy ofertę, pokazuje katalog i wysyła każde zapytanie prosto do twojej skrzynki.",
      points: [
        "Opis usług i katalogi",
        "Formularze zapytań i przesyłania plików",
        "Panel do produktów i cen",
        "Techniczne SEO od pierwszego dnia",
      ],
      showcase: {
        title: "Zarezerwuj stolik na przykładowej stronie restauracji",
        description:
          "Jeden kod na telefonie, tablecie i komputerze. Przełącz urządzenie, przejdź do godzin otwarcia i mapy albo wyślij testową rezerwację i zobacz e-mail, który dostaje restauracja.",
        note: "Bistro Lumen to wymyślona restauracja. Prawdziwe strony, które zbudowałem, znajdziesz niżej.",
        devicesLabel: "Rozmiar podglądu",
        devices: { phone: "Telefon", tablet: "Tablet", desktop: "Komputer" },
        viewport: "Szerokość",
        previewLabel: "Przykładowa strona restauracji",
        sectionsLabel: "Przejdź do sekcji",
        sections: [
          { id: "hero", label: "Początek" },
          { id: "menu", label: "Menu" },
          { id: "hours", label: "Godziny i mapa" },
          { id: "book", label: "Rezerwacja" },
          { id: "footer", label: "Kontakt" },
        ],
        tryBooking: "Wyślij testową rezerwację",
        notice: {
          from: "E-mail do restauracji",
          title: "Nowa rezerwacja stolika",
          line: "Stolik dla 2 osób, {day} o {time}",
          confirm: "Gość dostał potwierdzenie",
        },
        site: {
          url: "bistro-lumen.example",
          brand: "Bistro Lumen",
          nav: ["Menu", "Godziny", "Rezerwacja"],
          cta: "Zarezerwuj",
          openNow: "Dziś otwarte do 22:00",
          heroTitle: "Sezonowa kuchnia i świeży makaron, otwarte do późna.",
          heroText: "Stolik zarezerwujesz w minutę. Potwierdzenie przyjdzie e-mailem, a kuchnia będzie wiedziała, że przychodzisz.",
          heroPrimary: "Zarezerwuj stolik",
          heroSecondary: "Zobacz menu",
          menuTitle: "Z naszego menu",
          dishes: [
            { name: "Burrata", price: "59 zł", text: "Pieczone pomidory, olej bazyliowy" },
            { name: "Tagliatelle", price: "79 zł", text: "Leśne grzyby, parmezan" },
            { name: "Tarta cytrynowa", price: "34 zł", text: "Opalana beza" },
          ],
          hoursTitle: "Godziny i dojazd",
          hours: [
            ["Pon. do czw.", "12:00 do 22:00"],
            ["Pt. i sob.", "12:00 do 23:00"],
            ["Niedziela", "12:00 do 20:00"],
          ],
          address: "ul. Przykładowa 12",
          bookTitle: "Zarezerwuj stolik",
          bookText: "Wybierz dzień i godzinę. Potwierdzenie od razu trafi na twój e-mail.",
          dayLabel: "Dzień",
          days: ["Dziś", "Jutro", "Piątek"],
          daysInline: ["dziś", "jutro", "w piątek"],
          timeLabel: "Godzina",
          times: ["18:00", "18:30", "19:00", "20:30"],
          fields: ["Imię", "Telefon lub e-mail"],
          send: "Rezerwuję",
          sentTitle: "Rezerwacja przyjęta",
          sentText: "Stolik dla 2 osób, {day} o {time}. Potwierdzenie czeka w twojej skrzynce.",
          footer: "Telefon · E-mail · ul. Przykładowa 12",
        },
      },
      audienceTitle: "Dla kogo jest strona na zamówienie",
      audience: [
        "Dla firm usługowych, które zdobywają klientów przez zapytania, telefony lub prośby o wycenę i potrzebują strony, która jasno tłumaczy ofertę.",
        "Dla firm z katalogiem, cennikiem albo galerią, które chcą je aktualizować bez dzwonienia za każdym razem do programisty.",
        "Dla właścicieli, którym nie wystarcza już szablon lub kreator stron i którzy potrzebują funkcji, jakich on nie daje: przesyłania plików, kalkulatorów czy interaktywnych podglądów.",
      ],
      buildsTitle: "Co buduję w ramach strony firmowej",
      builds: [
        {
          title: "Strony firmowe i opis usług",
          text:
            "Strona główna, oferta, przebieg współpracy, FAQ i kontakt, ułożone wokół pytań, które zadają klienci, z jednym jasnym kolejnym krokiem na każdej podstronie.",
        },
        {
          title: "Katalogi i cenniki",
          text:
            "Produkty lub oferty zapisane w bazie danych, z kategoriami i opcjami. W SolidLayer każdy projekt ma do wyboru materiał, kolor i rozmiar, które zmieniają cenę.",
        },
        {
          title: "Formularze zapytań i przesyłania plików",
          text:
            "Formularze, które powiadamiają cię e-mailem i wysyłają klientowi potwierdzenie. SolidLayer przyjmuje pliki modeli 3D do 50 MB, przesyłane prosto do prywatnego magazynu plików.",
        },
        {
          title: "Panel administracyjny",
          text:
            "Prosty panel do edycji produktów, zdjęć i cen, czytania wiadomości czy zarządzania rezerwacjami. Właściciel Kampery J&J zapisuje terminy wynajmu w kalendarzu na 12 miesięcy, który blokuje nakładające się rezerwacje.",
        },
        {
          title: "Elementy interaktywne",
          text:
            "Podgląd modeli 3D w three.js, galerie zdjęć, porównania przed i po oraz tabele cen sezonowych, projektowane z myślą o telefonach.",
        },
        {
          title: "Techniczne SEO",
          text:
            "Tytuły, opisy, mapa strony, reguły robots, obrazy Open Graph i dane strukturalne, takie jak LocalBusiness, Product czy FAQ, ustawione od początku.",
        },
      ],
      included: [
        "Układ dopasowany do telefonów, tabletów i komputerów",
        "Formularze kontaktowe lub zapytań z powiadomieniami e-mail",
        "Techniczne SEO: metadane, mapa strony, reguły robots i dane strukturalne",
        "Obrazy Open Graph dla linków udostępnianych w mediach społecznościowych i komunikatorach",
        "Baner zgody na pliki cookie, jeśli strona ich używa",
        "Wdrożenie z podpięciem twojej domeny",
        "Poprawki i zmiany po uruchomieniu na zlecenie",
      ],
      proofNotes: {
        solidlayer:
          "Strona pracowni projektowania CAD i druku 3D: interaktywny model 3D na start, katalog z opcjami materiału, koloru i rozmiaru, przesyłanie plików do 50 MB i panel administracyjny ze skrzynką pocztową.",
        kampery:
          "Strona wypożyczalni kamperów: trzy kampery z cenami sezonowymi, galeria zdjęć, kontakt telefoniczny i mailowy jednym dotknięciem oraz kalendarz rezerwacji dla właściciela.",
      },
      faq: [
        {
          q: "Czy mogę sam aktualizować treści?",
          a:
            "Tak, tam, gdzie ma to sens. Treści, które często się zmieniają, jak produkty, ceny czy zdjęcia, mogą być w bazie danych z panelem administracyjnym, tak jak w SolidLayer. Podstrony, które zmieniają się rzadko, zostają w kodzie, dzięki czemu strona pozostaje prosta.",
        },
        {
          q: "Dlaczego Next.js, a nie WordPress albo kreator stron?",
          a:
            "Do prostej wizytówki kreator często wystarczy. Strona w Next.js ma sens, gdy potrzebujesz funkcji, których kreator nie oferuje, jak przesyłanie plików, katalog z opcjami cenowymi czy podgląd 3D, i gdy chcesz mieć pełną kontrolę nad kodem. Podstrony są renderowane na serwerze, więc odwiedzający i wyszukiwarki dostają gotowy HTML.",
        },
        {
          q: "Czy strona będzie przygotowana pod Google?",
          a:
            "Dostaje techniczne podstawy: unikalny tytuł i opis każdej podstrony, mapę strony, reguły robots, dane strukturalne i obrazy Open Graph, tak jak SolidLayer i Kampery J&J. Pozycje w wynikach wyszukiwania zależą też od treści i konkurencji, dlatego nie obiecuję konkretnych miejsc.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Głównie od liczby podstron, od tego, czy teksty i zdjęcia są gotowe, czy potrzebna jest baza danych z panelem administracyjnym, oraz od funkcji na zamówienie, takich jak przesyłanie plików, kalkulatory czy podgląd 3D. Po briefie dostajesz pisemny zakres i wycenę tego zakresu.",
        },
        {
          q: "Czy pomagasz po uruchomieniu strony?",
          a:
            "Tak. Poprawki, nowe sekcje i zmiany działają tak samo jak pierwszy projekt: opisujesz, czego potrzebujesz, ja przygotowuję zakres i wycenę, a potem to wdrażam.",
        },
      ],
    },
  },
  {
    slug: "web-applications",
    tech: ["nextjs", "react", "nodejs", "postgresql", "prisma", "stripe", "tailwind", "vercel"],
    proof: [
      { slug: "quickshop", shot: 0 },
      { slug: "quickpay", shot: 0 },
      { slug: "mbio", shot: 0 },
      { slug: "kakobuy", shot: 1 },
    ],
    en: {
      path: "/services/web-applications",
      title: "Web applications",
      summary:
        "Web apps with accounts, dashboards, plans, background jobs and APIs, from a first version (MVP) to a product running in production.",
      metaTitle: "Custom web application development",
      description:
        "Custom web app development in Next.js and PostgreSQL: SaaS products and MVPs, dashboards, admin panels, user accounts, subscriptions and APIs for mobile apps.",
      serviceType: "Web application development",
      eyebrow: "Web applications",
      heading: ["Custom web applications,", "from MVP to production."],
      lead:
        "Sign-in, dashboards, plans, teams, background jobs and an API other apps can call. I build the whole thing, from the database schema to the last button. My own products quickshop, quickpay and mbio run in production on this stack, each with its own accounts, dashboard and PostgreSQL database.",
      need: "A product with accounts and a dashboard",
      pitch:
        "A web app with sign-in, dashboards, plans and an API, built on the same stack that runs my own products in production.",
      points: [
        "Accounts, roles and teams",
        "Plans and Stripe subscriptions",
        "Background jobs and webhooks",
        "APIs for apps and bots",
      ],
      showcase: {
        title: "Run a sample clinic's day from one screen",
        description:
          "A scheduling tool with a light CRM for a made-up physio clinic. Online bookings land in the calendar, sync to Google Calendar, trigger SMS reminders and end as invoices you can export. Watch it run or click around.",
        note: "A made-up clinic. All names, times and amounts are generated sample data.",
        workspace: "Clinic desk",
        live: "Live",
        tabsLabel: "Sections",
        tabs: ["Calendar", "Patients", "Invoices"],
        today: "Today",
        rooms: ["Room 1", "Room 2"],
        stats: ["visits", "reminders", "unpaid"],
        appointments: [
          { id: "a1", room: 0, hour: 9, name: "Anna K.", type: "Check-up", amount: 60 },
          { id: "a2", room: 1, hour: 9, name: "Mark W.", type: "Massage", amount: 70 },
          { id: "a3", room: 0, hour: 10, name: "Eva M.", type: "Rehab", amount: 80 },
          { id: "a4", room: 0, hour: 12, name: "Tom B.", type: "Check-up", amount: 60 },
          { id: "a5", room: 1, hour: 12, name: "Jan S.", type: "Rehab", amount: 80 },
          { id: "a6", room: 1, hour: 13, name: "Kate L.", type: "Massage", amount: 70 },
        ],
        online: { id: "a7", room: 1, hour: 11, name: "Maria Z.", type: "Check-up", amount: 60 },
        feed: "Activity",
        history: ["Today's visits synced with Google Calendar", "Invoice INV-0141 paid by card", "Reminders sent for today's visits"],
        events: {
          booking: "{name} booked {time} online",
          sync: "{name} added to Google Calendar",
          reminder: "SMS reminder sent to {name}",
          invoice: "Invoice {id} issued to {name}",
          paid: "Invoice {id} paid by card",
          cancel: "{name} cancelled, slot offered to the waitlist",
        },
        doneLabel: "Visit done",
        remindedLabel: "Reminder sent",
        syncedLabel: "In Google Calendar",
        patientFiltersLabel: "Filter patients",
        patientFilters: ["All", "Follow-up due"],
        patientColumns: ["Patient", "Next visit", "Sessions", "Action"],
        patients: [
          { name: "Anna K.", next: "Today 9:00", sessions: "3 of 10" },
          { name: "Peter N.", next: "Not booked", sessions: "10 of 10", due: true },
          { name: "Eva M.", next: "Today 10:00", sessions: "6 of 10" },
          { name: "Chris D.", next: "Not booked", sessions: "8 of 8", due: true },
          { name: "Kate L.", next: "Today 13:00", sessions: "1 of 5" },
        ],
        remind: "Remind",
        remindSent: "Sent",
        booked: "Booked",
        invoicesTitle: "Latest invoices",
        formats: ["CSV", "PDF"],
        exportFile: "invoices-sample",
        exported: "{file} is ready to download",
        invoiceColumns: ["Invoice", "Patient", "Status", "Amount"],
        status: { paid: "Paid", unpaid: "Unpaid" },
        markPaid: "Mark as paid",
        invoices: [
          { id: "INV-0141", name: "Jan S.", amount: 80, paid: true },
          { id: "INV-0140", name: "Peter N.", amount: 70, paid: false },
          { id: "INV-0139", name: "Chris D.", amount: 60, paid: true },
        ],
        currency: { prefix: "€", suffix: "" },
        trace: ["UI", "API", "Database"],
        external: {
          sync: "Google Calendar",
          reminder: "SMS gateway",
          remind: "SMS gateway",
          paid: "Stripe",
          export: "CSV",
        },
      },
      audienceTitle: "Who a custom web app is for",
      audience: [
        "Founders who need a first production version (MVP) of a product, built on a stack that can grow instead of being rewritten.",
        "Businesses that need an internal tool, a client portal or an admin panel shaped around how they actually work.",
        "Products that need subscriptions, teams and roles, or one API shared by a website, a mobile app and a bot.",
      ],
      buildsTitle: "What I build in web applications",
      builds: [
        {
          title: "SaaS products with plans",
          text:
            "Free and paid plans with Stripe subscriptions, upgrades, cancellations and a billing portal, as in quickshop and quickpay.",
        },
        {
          title: "Dashboards and admin panels",
          text:
            "Screens for managing products, orders, users and content. The quickshop admin panel has roles and an audit log of admin actions.",
        },
        {
          title: "Accounts and sign-in",
          text:
            "Sign in with Discord, Apple or Google, or with email and password, including password reset and self-service account deletion.",
        },
        {
          title: "Teams and permissions",
          text: "Workspaces where the owner invites team members, as in quickshop and quickpay.",
        },
        {
          title: "APIs for other clients",
          text:
            "Endpoints used by mobile apps, Discord bots and game plugins. The Kakobuy platform serves three websites and two mobile apps from one backend.",
        },
        {
          title: "Background jobs",
          text:
            "Scheduled tasks, webhook retries with backoff and data sync, like the Kakobuy catalog that syncs from a Google Sheet on a schedule.",
        },
      ],
      included: [
        "Data model and PostgreSQL database with Prisma",
        "Authentication and role-based access",
        "Automated tests for the core business logic",
        "Rate limits and input validation on public endpoints",
        "Account data export and deletion where personal data is stored",
        "Deployment, environment setup and scheduled jobs",
        "Fixes and new features after launch on request",
      ],
      proofNotes: {
        quickshop:
          "Store platform for Minecraft servers: Stripe Connect onboarding for sellers, Free, Pro and Network plans, team access, custom domains and an admin panel with an audit log.",
        quickpay:
          "Payment platform for Discord servers and websites: a seller dashboard, role subscriptions, signed webhooks with retries, affiliates, discount codes and CSV exports.",
        mbio:
          "Link-in-bio page maker: accounts with password reset, profile pages at /@username with their own social previews, avatar and banner uploads, and a Spotify or Apple Music player.",
        kakobuy:
          "Product catalog platform behind three websites and two mobile apps: one database, accounts with Apple and Google sign-in, push notifications and a scheduled catalog sync.",
      },
      faq: [
        {
          q: "Can you build an MVP first and extend it later?",
          a:
            "Yes. The first version covers what real users need on day one, on the same stack I use for larger products: Next.js, PostgreSQL and Prisma. quickshop and quickpay run on that base, with plans, teams and integrations added over time.",
        },
        {
          q: "Can the app work with a mobile app, a bot or another system?",
          a:
            "Yes. The backend exposes an API for other clients. The Kakobuy platform serves its websites and mobile apps from one API, and the quickpay Discord bot and the quickshop Minecraft plugin talk to their web apps the same way.",
        },
        {
          q: "Where will the app run?",
          a:
            "My projects usually run on Vercel with a PostgreSQL database. Where your app runs, and on whose accounts, is agreed in the scope.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "The number of user roles and screens, integrations such as payments, sign-in providers or external APIs, data to migrate, and how complete the first version has to be. Larger apps can be split into stages, each scoped and quoted on its own.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/aplikacje-webowe",
      title: "Aplikacje webowe",
      summary:
        "Aplikacje webowe z kontami, panelami, planami, zadaniami w tle i API, od pierwszej wersji (MVP) po produkt działający na produkcji.",
      metaTitle: "Aplikacje webowe na zamówienie",
      description:
        "Tworzenie aplikacji webowych na zamówienie w Next.js i PostgreSQL: produkty SaaS i MVP, panele administracyjne, konta użytkowników, subskrypcje i API.",
      serviceType: "Tworzenie aplikacji webowych",
      eyebrow: "Aplikacje webowe",
      heading: ["Aplikacje webowe na zamówienie,", "od MVP po produkcję."],
      lead:
        "Logowanie, panele, plany, zespoły, zadania w tle i API, z którego mogą korzystać inne aplikacje. Buduję całość, od schematu bazy danych po ostatni przycisk. Moje własne produkty quickshop, quickpay i mbio działają na produkcji właśnie na tym stosie, każdy z własnymi kontami, panelem i bazą PostgreSQL.",
      need: "Produkt z kontami i panelem",
      pitch:
        "Aplikacja webowa z logowaniem, panelami, planami i API, zbudowana na tym samym stosie, na którym działają moje własne produkty.",
      points: [
        "Konta, role i zespoły",
        "Plany i subskrypcje Stripe",
        "Zadania w tle i webhooki",
        "API dla aplikacji i botów",
      ],
      showcase: {
        title: "Poprowadź dzień przykładowej przychodni z jednego ekranu",
        description:
          "Grafik z prostym CRM dla wymyślonego gabinetu fizjoterapii. Rezerwacje online trafiają do kalendarza, synchronizują się z Kalendarzem Google, wysyłają przypomnienia SMS i kończą się fakturą, którą możesz wyeksportować. Obserwuj albo poklikaj sam.",
        note: "Wymyślony gabinet. Wszystkie imiona, godziny i kwoty to wygenerowane dane przykładowe.",
        workspace: "Panel gabinetu",
        live: "Na żywo",
        tabsLabel: "Sekcje",
        tabs: ["Kalendarz", "Pacjenci", "Faktury"],
        today: "Dziś",
        rooms: ["Gabinet 1", "Gabinet 2"],
        stats: ["wizyt", "przypomnień", "do zapłaty"],
        appointments: [
          { id: "a1", room: 0, hour: 9, name: "Ola K.", type: "Konsultacja", amount: 200 },
          { id: "a2", room: 1, hour: 9, name: "Piotr W.", type: "Masaż", amount: 180 },
          { id: "a3", room: 0, hour: 10, name: "Ewa M.", type: "Rehabilitacja", amount: 220 },
          { id: "a4", room: 0, hour: 12, name: "Tomek B.", type: "Konsultacja", amount: 200 },
          { id: "a5", room: 1, hour: 12, name: "Jan S.", type: "Rehabilitacja", amount: 220 },
          { id: "a6", room: 1, hour: 13, name: "Kasia L.", type: "Masaż", amount: 180 },
        ],
        online: { id: "a7", room: 1, hour: 11, name: "Marta Z.", type: "Konsultacja", amount: 200 },
        feed: "Aktywność",
        history: ["Dzisiejsze wizyty zsynchronizowane z Kalendarzem Google", "Faktura INV-0141 opłacona kartą", "Przypomnienia o dzisiejszych wizytach wysłane"],
        events: {
          booking: "{name} rezerwuje online na {time}",
          sync: "Dodano do Kalendarza Google: {name}",
          reminder: "Przypomnienie SMS wysłane: {name}",
          invoice: "Faktura {id} wystawiona: {name}",
          paid: "Faktura {id} opłacona kartą",
          cancel: "{name} odwołuje wizytę, termin idzie do listy oczekujących",
        },
        doneLabel: "Wizyta odbyta",
        remindedLabel: "Przypomnienie wysłane",
        syncedLabel: "W Kalendarzu Google",
        patientFiltersLabel: "Filtruj pacjentów",
        patientFilters: ["Wszyscy", "Do kontaktu"],
        patientColumns: ["Pacjent", "Następna wizyta", "Sesje", "Akcja"],
        patients: [
          { name: "Ola K.", next: "Dziś 9:00", sessions: "3 z 10" },
          { name: "Paweł N.", next: "Brak terminu", sessions: "10 z 10", due: true },
          { name: "Ewa M.", next: "Dziś 10:00", sessions: "6 z 10" },
          { name: "Krzysztof D.", next: "Brak terminu", sessions: "8 z 8", due: true },
          { name: "Kasia L.", next: "Dziś 13:00", sessions: "1 z 5" },
        ],
        remind: "Przypomnij",
        remindSent: "Wysłane",
        booked: "Umówiony",
        invoicesTitle: "Ostatnie faktury",
        formats: ["CSV", "PDF"],
        exportFile: "faktury-przyklad",
        exported: "{file} gotowy do pobrania",
        invoiceColumns: ["Faktura", "Pacjent", "Status", "Kwota"],
        status: { paid: "Opłacona", unpaid: "Nieopłacona" },
        markPaid: "Oznacz jako opłaconą",
        invoices: [
          { id: "INV-0141", name: "Jan S.", amount: 220, paid: true },
          { id: "INV-0140", name: "Paweł N.", amount: 180, paid: false },
          { id: "INV-0139", name: "Krzysztof D.", amount: 200, paid: true },
        ],
        currency: { prefix: "", suffix: " zł" },
        trace: ["UI", "API", "Baza"],
        external: {
          sync: "Kalendarz Google",
          reminder: "bramka SMS",
          remind: "bramka SMS",
          paid: "Stripe",
          export: "CSV",
        },
      },
      audienceTitle: "Dla kogo jest aplikacja webowa na zamówienie",
      audience: [
        "Dla założycieli, którzy potrzebują pierwszej produkcyjnej wersji produktu (MVP) na technologii, która może rosnąć, zamiast trafić do przepisania.",
        "Dla firm, które potrzebują narzędzia wewnętrznego, portalu dla klientów albo panelu administracyjnego dopasowanego do tego, jak naprawdę pracują.",
        "Dla produktów, które potrzebują subskrypcji, zespołów i ról albo jednego API dla strony, aplikacji mobilnej i bota.",
      ],
      buildsTitle: "Co buduję w aplikacjach webowych",
      builds: [
        {
          title: "Produkty SaaS z planami",
          text:
            "Darmowe i płatne plany z subskrypcjami Stripe, zmianą planu, anulowaniem i portalem rozliczeń, jak w quickshop i quickpay.",
        },
        {
          title: "Panele zarządzania i administracji",
          text:
            "Ekrany do zarządzania produktami, zamówieniami, użytkownikami i treścią. Panel administracyjny quickshop ma role i dziennik działań administratorów.",
        },
        {
          title: "Konta i logowanie",
          text:
            "Logowanie przez Discord, Apple lub Google albo e-mailem i hasłem, z resetem hasła i samodzielnym usuwaniem konta.",
        },
        {
          title: "Zespoły i uprawnienia",
          text: "Przestrzenie robocze, do których właściciel zaprasza członków zespołu, jak w quickshop i quickpay.",
        },
        {
          title: "API dla innych klientów",
          text:
            "Endpointy, z których korzystają aplikacje mobilne, boty Discord i pluginy do gier. Platforma Kakobuy obsługuje trzy strony i dwie aplikacje mobilne z jednego backendu.",
        },
        {
          title: "Zadania w tle",
          text:
            "Zadania cykliczne, ponawianie webhooków z rosnącym odstępem i synchronizacja danych, jak katalog Kakobuy synchronizowany z arkusza Google według harmonogramu.",
        },
      ],
      included: [
        "Model danych i baza PostgreSQL z Prisma",
        "Uwierzytelnianie i dostęp oparty na rolach",
        "Testy automatyczne kluczowej logiki biznesowej",
        "Limity zapytań i walidacja danych na publicznych endpointach",
        "Eksport i usuwanie danych konta tam, gdzie przechowywane są dane osobowe",
        "Wdrożenie, konfiguracja środowisk i zadań cyklicznych",
        "Poprawki i nowe funkcje po uruchomieniu na zlecenie",
      ],
      proofNotes: {
        quickshop:
          "Platforma sklepów dla serwerów Minecraft: podłączanie kont sprzedawców przez Stripe Connect, plany Free, Pro i Network, dostęp dla zespołu, własne domeny i panel administracyjny z dziennikiem działań.",
        quickpay:
          "Platforma płatności dla serwerów Discord i stron internetowych: panel sprzedawcy, subskrypcje ról, podpisane webhooki z ponowieniami, program partnerski, kody rabatowe i eksport CSV.",
        mbio:
          "Kreator stron typu link in bio: konta z resetem hasła, profile pod adresem /@nazwa z własnym podglądem przy udostępnianiu, przesyłanie awatarów i banerów oraz odtwarzacz Spotify albo Apple Music.",
        kakobuy:
          "Platforma katalogu produktów, na której działają trzy strony i dwie aplikacje mobilne: jedna baza danych, konta z logowaniem przez Apple i Google, powiadomienia push i cykliczna synchronizacja katalogu.",
      },
      faq: [
        {
          q: "Czy możesz zbudować najpierw MVP i rozwijać je później?",
          a:
            "Tak. Pierwsza wersja obejmuje to, czego użytkownicy potrzebują od pierwszego dnia, na tej samej technologii, której używam przy większych produktach: Next.js, PostgreSQL i Prisma. quickshop i quickpay działają na tej bazie, a plany, zespoły i integracje dochodziły z czasem.",
        },
        {
          q: "Czy aplikacja może współpracować z aplikacją mobilną, botem albo innym systemem?",
          a:
            "Tak. Backend udostępnia API dla innych klientów. Platforma Kakobuy obsługuje swoje strony i aplikacje mobilne z jednego API, a bot Discord quickpay i plugin Minecraft quickshop komunikują się ze swoimi aplikacjami webowymi w ten sam sposób.",
        },
        {
          q: "Gdzie będzie działać aplikacja?",
          a:
            "Moje projekty zwykle działają na Vercelu z bazą PostgreSQL. To, gdzie działa twoja aplikacja i na czyich kontach, ustalamy w zakresie projektu.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Od liczby ról użytkowników i ekranów, integracji takich jak płatności, dostawcy logowania czy zewnętrzne API, ilości danych do przeniesienia i tego, jak kompletna ma być pierwsza wersja. Większe aplikacje można podzielić na etapy, z osobnym zakresem i wyceną każdego z nich.",
        },
      ],
    },
  },
  {
    slug: "stripe-payments",
    tech: ["stripe", "stripeConnect", "stripeBilling", "nextjs", "nodejs", "postgresql", "prisma"],
    proof: [
      { slug: "quickshop", shot: 2 },
      { slug: "quickpay", shot: 2 },
    ],
    en: {
      path: "/services/stripe-payments",
      title: "Stripe payments",
      summary:
        "Stripe Checkout, subscriptions and Connect payouts, with webhooks that record each payment once and handle refunds and disputes.",
      metaTitle: "Stripe integration developer",
      description:
        "Stripe integration for websites, apps and platforms: Checkout, subscriptions, Stripe Connect, webhooks, refunds, disputes and BLIK, as in two live platforms.",
      serviceType: "Payment integration",
      eyebrow: "Stripe payments",
      heading: ["Stripe integration developer", "for sites, apps and platforms."],
      lead:
        "Checkout that opens in one click, webhooks that record every payment exactly once, sellers paid straight into their own Stripe accounts and refunds that take access back automatically. My own platforms quickshop and quickpay run on this setup with Stripe Connect.",
      need: "Taking payments or paying out sellers",
      pitch:
        "Stripe Checkout, subscriptions and Connect, wired so every payment is recorded once and refunds and disputes are handled on the server.",
      points: [
        "Hosted or embedded checkout",
        "Subscriptions and the customer portal",
        "Stripe Connect for platforms",
        "BLIK, iDEAL and Apple Pay",
      ],
      showcase: {
        title: "Follow a gym membership from sign-up to renewal",
        description:
          "A sample gym sells monthly memberships and one-off passes. Watch the first payment, the webhook that activates the pass, the monthly renewal, a failed card and the customer portal. It plays on its own, or pick a step.",
        note: "A sample gym with sample prices. quickshop and quickpay run on the same Stripe parts: Checkout, Billing subscriptions and verified webhooks.",
        label: "Stripe Billing, memberships",
        diagramLabel: "Membership flow: member, Stripe Checkout, Stripe Billing, your server, access",
        stepsLabel: "Membership steps",
        nodes: [
          { icon: "user", label: "Member", sub: "Phone or desktop" },
          { icon: "card", label: "Checkout", sub: "Checkout and portal" },
          { icon: "billing", label: "Billing", sub: "Plans and invoices" },
          { icon: "webhook", label: "Server", sub: "Webhook endpoint" },
          { icon: "access", label: "Access", sub: "Pass and bookings" },
        ],
        steps: [
          {
            title: "Plan picked",
            text:
              "The member picks the monthly plan for €39. My server creates a Checkout Session in subscription mode with their email and the plan's price.",
            path: [0, 1],
            code: [
              "stripe.checkout.sessions.create({",
              "  mode: \"subscription\",",
              "  line_items: [{ price: monthly, quantity: 1 }],",
              "  customer_email: member.email,",
              "})",
            ],
          },
          {
            title: "First payment",
            text:
              "The subscription is paid by card, Apple Pay or Google Pay. One-off passes and booking deposits can also take BLIK or Przelewy24. Stripe creates the customer, the subscription and the first invoice.",
            path: [0, 1, 2, 1, 0],
            code: ["subscription.status: \"active\"", "invoice.status: \"paid\"", "invoice PDF emailed to the member"],
          },
          {
            title: "Pass activated",
            text:
              "The server verifies the webhook signature, saves the subscription once by its ID and activates the member's pass and class bookings.",
            path: [2, 3, 4],
            code: [
              "event = stripe.webhooks.constructEvent(body, signature, secret)",
              "event.type: \"checkout.session.completed\"",
              "member.upsert({ subscriptionId, status: \"active\" })",
              "pass.activate(member)",
            ],
          },
          {
            title: "Monthly renewal",
            text:
              "Every month Stripe Billing charges the saved card and emails the invoice. The invoice.paid webhook moves the pass end date forward, with nothing to do by hand.",
            path: [2, 3, 4],
            code: ["event.type: \"invoice.paid\"", "billing_reason: \"subscription_cycle\"", "pass.validUntil = period.end"],
          },
          {
            title: "Failed card",
            text:
              "When a renewal fails, Stripe retries it and emails the member a link to update the card. The server marks the pass as past due and pauses it only after the last retry.",
            path: [2, 3, 4],
            fail: 0,
            code: [
              "event.type: \"invoice.payment_failed\"",
              "subscription.status: \"past_due\"",
              "retries and a card update email from Stripe",
              "pass paused after the last retry",
            ],
          },
          {
            title: "Customer portal",
            text:
              "Members change the plan, replace the card, download invoices or cancel in the Stripe customer portal. Every change comes back as a webhook and updates their access.",
            path: [0, 1, 2, 3, 4],
            code: [
              "stripe.billingPortal.sessions.create({",
              "  customer: member.stripeId,",
              "  return_url: accountPage,",
              "})",
              "customer.subscription.updated, deleted",
            ],
          },
        ],
      },
      audienceTitle: "Who needs a Stripe integration",
      audience: [
        "Businesses adding online payments or subscriptions to an existing website or app.",
        "Platforms and marketplaces where each seller connects their own Stripe account and gets paid directly.",
        "Communities selling access, roles or digital goods on Discord or Minecraft servers.",
      ],
      buildsTitle: "What I build with Stripe",
      builds: [
        {
          title: "Checkout, hosted or embedded",
          text:
            "Stripe Checkout as a hosted page or embedded on your site. The quickpay website button opens an embedded checkout from one custom element and one script tag.",
        },
        {
          title: "Subscriptions and billing",
          text:
            "Plans, upgrades, cancellations, the customer portal and invoices with Stripe Billing, used for quickshop and quickpay plans and for monthly or yearly Discord role subscriptions.",
        },
        {
          title: "Stripe Connect platforms",
          text:
            "Seller onboarding through Stripe-hosted forms, direct charges on the seller's account and a platform fee per sale based on the seller's plan.",
        },
        {
          title: "Webhooks that record each payment once",
          text:
            "Signature checks, a unique payment ID and database locks, so repeated or out-of-order events from Stripe do not create duplicate orders.",
        },
        {
          title: "Refunds and disputes",
          text:
            "Refund and dispute events update the order. In quickshop a refunded or disputed order is held, so it is not delivered in game.",
        },
        {
          title: "Local payment methods",
          text:
            "BLIK, iDEAL, Apple Pay and other methods through Stripe's payment method settings, depending on the account and currency, as in quickshop stores.",
        },
      ],
      included: [
        "Work in Stripe test mode before going live",
        "Webhook endpoint with signature verification",
        "Payments stored in your database and matched to Stripe",
        "Handling of failed, refunded and disputed payments",
        "Receipt emails or Stripe invoices for buyers",
        "Delivery after payment: access, roles, codes or signed webhooks to your server",
      ],
      proofNotes: {
        quickshop:
          "Each store owner connects their own Stripe account and gets paid directly. Plans are Stripe subscriptions, and refund and dispute events hold orders before in-game delivery.",
        quickpay:
          "Checkout through a Discord bot, a website button or a hosted product page, always as a direct charge on the seller's Stripe account, plus role subscriptions and signed webhooks.",
      },
      faq: [
        {
          q: "Which Stripe products have you used in production?",
          a:
            "Checkout (hosted and embedded), Billing with subscriptions and the customer portal, Connect for platforms that pay sellers, webhooks, refunds and disputes. All of them run in quickshop and quickpay.",
        },
        {
          q: "Can customers pay with BLIK or Apple Pay?",
          a:
            "Yes, if the method is enabled in your Stripe account and fits the currency: BLIK works with PLN and iDEAL with EUR. quickshop stores offer BLIK, iDEAL and Apple Pay this way.",
        },
        {
          q: "Do I need my own Stripe account?",
          a:
            "Yes. Payments go to a Stripe account in your business's name, and you keep full access to its dashboard. On a Connect platform, each seller connects their own account instead.",
        },
        {
          q: "Can you add Stripe to an existing site or app?",
          a:
            "Yes, as long as there is a backend that can create payments and receive webhooks, or one can be added. The flow stays the same: create the payment on the server, confirm it from the webhook, then deliver.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "Whether you need one-off payments, subscriptions or a Connect platform, how many payment flows and currencies there are, what happens after payment, such as emails, access or delivery, and how refunds and disputes should be handled.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/platnosci-stripe",
      title: "Płatności Stripe",
      summary:
        "Stripe Checkout, subskrypcje i wypłaty przez Connect, z webhookami, które zapisują każdą płatność raz i obsługują zwroty oraz spory.",
      metaTitle: "Integracja płatności Stripe",
      description:
        "Integracja płatności Stripe na stronie, w aplikacji i na platformie: Checkout, subskrypcje, Stripe Connect, BLIK, webhooki, zwroty i spory.",
      serviceType: "Integracja płatności",
      eyebrow: "Płatności Stripe",
      heading: ["Integracja płatności Stripe", "na stronie, w aplikacji i na platformie."],
      lead:
        "Checkout otwierany jednym kliknięciem, webhooki, które zapisują każdą płatność dokładnie raz, sprzedawcy dostający pieniądze prosto na własne konta Stripe i zwroty, które same odbierają dostęp. Na takim układzie ze Stripe Connect działają moje platformy quickshop i quickpay.",
      need: "Płatności online albo wypłaty dla sprzedawców",
      pitch:
        "Stripe Checkout, subskrypcje i Connect połączone tak, żeby każda płatność zapisała się raz, a zwroty i spory były obsługiwane po stronie serwera.",
      points: [
        "Checkout na stronie Stripe lub osadzony",
        "Subskrypcje i portal klienta",
        "Stripe Connect dla platform",
        "BLIK, iDEAL i Apple Pay",
      ],
      showcase: {
        title: "Prześledź karnet na siłownię od zakupu do odnowienia",
        description:
          "Przykładowa siłownia sprzedaje karnety miesięczne i jednorazowe wejścia. Zobacz pierwszą płatność, webhook, który aktywuje karnet, comiesięczne odnowienie, odrzuconą kartę i portal klienta. Odtwarza się samo, możesz też wybrać krok.",
        note: "Przykładowa siłownia i przykładowe ceny. quickshop i quickpay działają na tych samych elementach Stripe: Checkout, subskrypcjach w Billing i weryfikowanych webhookach.",
        label: "Stripe Billing, karnety",
        diagramLabel: "Przepływ karnetu: klient, Stripe Checkout, Stripe Billing, twój serwer, dostęp",
        stepsLabel: "Kroki karnetu",
        nodes: [
          { icon: "user", label: "Klient", sub: "Telefon lub komputer" },
          { icon: "card", label: "Checkout", sub: "Checkout i portal" },
          { icon: "billing", label: "Billing", sub: "Plany i faktury" },
          { icon: "webhook", label: "Serwer", sub: "Endpoint webhooków" },
          { icon: "access", label: "Dostęp", sub: "Karnet i zapisy" },
        ],
        steps: [
          {
            title: "Wybór karnetu",
            text:
              "Klient wybiera karnet miesięczny za 149 zł. Mój serwer tworzy Checkout Session w trybie subskrypcji, z e-mailem klienta i ceną planu.",
            path: [0, 1],
            code: [
              "stripe.checkout.sessions.create({",
              "  mode: \"subscription\",",
              "  line_items: [{ price: monthly, quantity: 1 }],",
              "  customer_email: member.email,",
              "})",
            ],
          },
          {
            title: "Pierwsza płatność",
            text:
              "Subskrypcję opłaca się kartą, Apple Pay albo Google Pay. Jednorazowe wejścia i zaliczki za rezerwacje mogą iść też przez BLIK lub Przelewy24. Stripe tworzy klienta, subskrypcję i pierwszą fakturę.",
            path: [0, 1, 2, 1, 0],
            code: ["subscription.status: \"active\"", "invoice.status: \"paid\"", "faktura PDF wysłana klientowi e-mailem"],
          },
          {
            title: "Karnet aktywny",
            text:
              "Serwer weryfikuje podpis webhooka, zapisuje subskrypcję tylko raz, po jej ID, i aktywuje karnet oraz zapisy na zajęcia.",
            path: [2, 3, 4],
            code: [
              "event = stripe.webhooks.constructEvent(body, signature, secret)",
              "event.type: \"checkout.session.completed\"",
              "member.upsert({ subscriptionId, status: \"active\" })",
              "pass.activate(member)",
            ],
          },
          {
            title: "Odnowienie co miesiąc",
            text:
              "Co miesiąc Stripe Billing obciąża zapisaną kartę i wysyła fakturę e-mailem. Webhook invoice.paid przesuwa datę ważności karnetu, bez żadnej ręcznej pracy.",
            path: [2, 3, 4],
            code: ["event.type: \"invoice.paid\"", "billing_reason: \"subscription_cycle\"", "pass.validUntil = period.end"],
          },
          {
            title: "Odrzucona karta",
            text:
              "Gdy odnowienie się nie uda, Stripe ponawia próbę i wysyła klientowi link do zmiany karty. Serwer oznacza karnet jako zaległy i wstrzymuje go dopiero po ostatniej próbie.",
            path: [2, 3, 4],
            fail: 0,
            code: [
              "event.type: \"invoice.payment_failed\"",
              "subscription.status: \"past_due\"",
              "ponowienia i e-mail ze zmianą karty od Stripe",
              "karnet wstrzymany po ostatniej próbie",
            ],
          },
          {
            title: "Portal klienta",
            text:
              "W portalu klienta Stripe można zmienić plan, podmienić kartę, pobrać faktury albo zrezygnować. Każda zmiana wraca jako webhook i aktualizuje dostęp.",
            path: [0, 1, 2, 3, 4],
            code: [
              "stripe.billingPortal.sessions.create({",
              "  customer: member.stripeId,",
              "  return_url: accountPage,",
              "})",
              "customer.subscription.updated, deleted",
            ],
          },
        ],
      },
      audienceTitle: "Komu przyda się integracja Stripe",
      audience: [
        "Firmom, które dodają płatności online lub subskrypcje do istniejącej strony albo aplikacji.",
        "Platformom i marketplace'om, na których każdy sprzedawca podłącza własne konto Stripe i dostaje pieniądze bezpośrednio.",
        "Społecznościom, które sprzedają dostęp, role lub produkty cyfrowe na serwerach Discord albo Minecraft.",
      ],
      buildsTitle: "Co buduję na Stripe",
      builds: [
        {
          title: "Checkout na stronie Stripe lub osadzony",
          text:
            "Stripe Checkout jako osobna strona Stripe albo osadzony na twojej stronie. Przycisk quickpay otwiera osadzony checkout z jednego własnego elementu HTML i jednego tagu script.",
        },
        {
          title: "Subskrypcje i rozliczenia",
          text:
            "Plany, zmiana planu, anulowanie, portal klienta i faktury w Stripe Billing, używane w planach quickshop i quickpay oraz w miesięcznych i rocznych subskrypcjach ról na Discordzie.",
        },
        {
          title: "Platformy na Stripe Connect",
          text:
            "Rejestracja sprzedawców przez formularze Stripe, płatności bezpośrednio na koncie sprzedawcy i prowizja platformy od każdej sprzedaży zależna od planu sprzedawcy.",
        },
        {
          title: "Webhooki, które zapisują każdą płatność raz",
          text:
            "Weryfikacja podpisu, unikalny identyfikator płatności i blokady w bazie danych, dzięki którym powtórzone lub spóźnione zdarzenia ze Stripe nie tworzą zdublowanych zamówień.",
        },
        {
          title: "Zwroty i spory",
          text:
            "Zdarzenia zwrotów i sporów aktualizują zamówienie. W quickshop zamówienie po zwrocie lub w trakcie sporu jest wstrzymywane, więc nie trafia do gry.",
        },
        {
          title: "Lokalne metody płatności",
          text:
            "BLIK, iDEAL, Apple Pay i inne metody przez ustawienia metod płatności w Stripe, zależnie od konta i waluty, tak jak w sklepach quickshop.",
        },
      ],
      included: [
        "Praca w trybie testowym Stripe przed uruchomieniem",
        "Endpoint webhooków z weryfikacją podpisu",
        "Płatności zapisane w twojej bazie i powiązane ze Stripe",
        "Obsługa nieudanych płatności, zwrotów i sporów",
        "E-maile z potwierdzeniem lub faktury Stripe dla kupujących",
        "Dostarczenie po płatności: dostęp, role, kody lub podpisane webhooki do twojego serwera",
      ],
      proofNotes: {
        quickshop:
          "Każdy właściciel sklepu podłącza własne konto Stripe i dostaje pieniądze bezpośrednio. Plany to subskrypcje Stripe, a zdarzenia zwrotów i sporów wstrzymują zamówienia przed dostarczeniem w grze.",
        quickpay:
          "Płatność przez bota Discord, przycisk na stronie lub hostowaną stronę produktu, zawsze bezpośrednio na koncie Stripe sprzedawcy, do tego subskrypcje ról i podpisane webhooki.",
      },
      faq: [
        {
          q: "Z jakich produktów Stripe korzystasz na produkcji?",
          a:
            "Checkout (na stronie Stripe i osadzony), Billing z subskrypcjami i portalem klienta, Connect dla platform wypłacających pieniądze sprzedawcom, webhooki, zwroty i spory. Wszystkie działają w quickshop i quickpay.",
        },
        {
          q: "Czy klienci mogą płacić BLIKIEM albo Apple Pay?",
          a:
            "Tak, jeśli metoda jest włączona na twoim koncie Stripe i pasuje do waluty: BLIK działa z PLN, a iDEAL z EUR. Sklepy quickshop oferują w ten sposób BLIK, iDEAL i Apple Pay.",
        },
        {
          q: "Czy potrzebuję własnego konta Stripe?",
          a:
            "Tak. Płatności trafiają na konto Stripe zarejestrowane na twoją firmę i masz pełny dostęp do jego panelu. Na platformie z Connect każdy sprzedawca podłącza za to własne konto.",
        },
        {
          q: "Czy możesz dodać Stripe do istniejącej strony lub aplikacji?",
          a:
            "Tak, jeśli ma backend, który może tworzyć płatności i odbierać webhooki, albo da się go dodać. Schemat jest ten sam: płatność tworzona na serwerze, potwierdzenie z webhooka, potem dostarczenie.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Od tego, czy potrzebujesz płatności jednorazowych, subskrypcji czy platformy na Connect, od liczby ścieżek płatności i walut, od tego, co dzieje się po płatności, na przykład e-maile, dostęp czy dostarczenie, oraz od sposobu obsługi zwrotów i sporów.",
        },
      ],
    },
  },
  {
    slug: "ecommerce",
    tech: ["nextjs", "react", "stripe", "postgresql", "prisma", "tailwind", "cloudflare"],
    proof: [
      { slug: "quickshop", shot: 1 },
      { slug: "solidlayer", shot: 5 },
      { slug: "kakobuy", shot: 1 },
    ],
    en: {
      path: "/services/ecommerce",
      title: "Online stores",
      summary:
        "Custom Next.js stores with search, filters, product options, a cart and Stripe checkout, for products a ready-made platform handles poorly.",
      metaTitle: "Custom online stores with Next.js and Stripe",
      description:
        "Custom Next.js e-commerce with Stripe checkout: product catalog with search and filters, product options, cart, discount codes, order emails and admin panel.",
      serviceType: "E-commerce development",
      eyebrow: "Online stores",
      heading: ["Custom online stores", "with Stripe checkout."],
      lead:
        "A catalog customers can search and filter, product pages where options change the price, a cart, discount codes and a Stripe checkout that pays into your account. Orders are confirmed by webhooks, and digital goods can be delivered as soon as Stripe confirms the payment. quickshop, my store platform, runs every one of these parts.",
      need: "Selling products online",
      pitch:
        "A store shaped around your products: search and filters, options that change the price, a cart and a Stripe checkout that pays into your account.",
      points: [
        "Catalog with search and filters",
        "Product options and variants",
        "Discount codes and vouchers",
        "Automatic delivery of digital goods",
      ],
      showcase: {
        title: "Order from a sample coffee roastery",
        description:
          "Choose a coffee, a bag size and a grind, watch the stock count, apply a code and pick a parcel locker or a courier. A sample of what a custom store can include.",
        note: "Sample roastery, products and prices. No real payment is made and no order is sent.",
        store: "Sample Roasters",
        stagesLabel: "Order progress",
        stages: ["Catalog", "Product", "Cart", "Delivery", "Order"],
        catalogTitle: "Coffee and gear",
        filterLabel: "Filter by category",
        categories: ["All", "Coffee", "Drip bags", "Gear"],
        sortLabel: "Sort",
        sorts: ["Featured", "Price"],
        products: [
          { name: "Ethiopia Guji", cat: 1, price: 14, notes: "Bergamot, peach, black tea", stock: [12, 6, 2] },
          { name: "Colombia Huila", cat: 1, price: 12, notes: "Caramel, red apple", stock: [20, 3, 0] },
          { name: "House espresso", cat: 1, price: 11, notes: "Dark chocolate, hazelnut", stock: [30, 14, 8] },
          { name: "Drip bags, 10 pack", cat: 2, price: 9, notes: "Ethiopia Guji, ready to brew", stock: [0] },
          { name: "Pour-over dripper", cat: 3, price: 19, notes: "Ceramic, size 02", stock: [7] },
          { name: "Coffee scale", cat: 3, price: 35, notes: "0.1 g, built-in timer", stock: [4] },
        ],
        back: "Back",
        weightLabel: "Bag size",
        weights: ["250 g", "500 g", "1 kg"],
        weightPrices: [0, 10, 26],
        grindLabel: "Grind",
        grinds: ["Whole bean", "Espresso", "Filter"],
        inStock: "In stock: {n}",
        fewLeft: "Only {n} left",
        soldOut: "Sold out",
        add: "Add to cart",
        cartTitle: "Cart",
        empty: "Your cart is empty. Pick something from the catalog.",
        less: "Remove one",
        more: "Add one",
        code: "WELCOME10",
        apply: "Apply",
        applied: "Applied",
        subtotal: "Products",
        discount: "Code WELCOME10",
        freeFrom: 40,
        freeHint: "Add {amount} more for free delivery",
        freeDone: "Delivery is free",
        freeLabel: "Free",
        toDelivery: "Delivery and payment",
        deliveryTitle: "Delivery and payment",
        deliveryLabel: "Delivery",
        deliveries: [
          { name: "Parcel locker", detail: "InPost, pick a locker near you", short: "parcel locker" },
          { name: "Courier", detail: "Next working day, to your door", short: "courier" },
        ],
        deliveryPrices: [3.5, 5.9],
        methodLabel: "Payment method",
        methods: ["BLIK", "Card", "Przelewy24"],
        total: "Total",
        pay: "Pay {amount}",
        paying: "Processing",
        doneTitle: "Paid. Order #1042 confirmed.",
        doneSteps: [
          "Payment confirmed by a Stripe webhook ({method})",
          "Stock updated: {product}, {left} left",
          "Order confirmation emailed to the buyer",
          "Shipping label for the {delivery} created, the tracking link follows by email",
        ],
        currency: { prefix: "€", suffix: "", decimal: "." },
      },
      audienceTitle: "Who a custom online store is for",
      audience: [
        "Businesses whose products have options, variants or pricing rules that a ready-made shop handles poorly.",
        "Sellers of digital goods, access or services that should be delivered automatically after payment.",
        "Brands that want their own storefront and checkout, with payments going to their own Stripe account.",
      ],
      buildsTitle: "What I build for online stores",
      builds: [
        {
          title: "Catalog, search and filters",
          text: "Categories, price filters, sorting and instant search with live results, as in the Kakobuy catalog.",
        },
        {
          title: "Product pages with options",
          text:
            "Galleries, full-screen photo viewers and options such as material, colour and size that change the price, as on SolidLayer.",
        },
        {
          title: "Cart and Stripe checkout",
          text:
            "A cart and a Stripe checkout with cards, BLIK, Apple Pay and other methods your account supports. quickshop stores work this way.",
        },
        {
          title: "Discount codes and gift vouchers",
          text:
            "Codes with usage limits that are reserved during checkout, and vouchers customers can redeem in the store.",
        },
        {
          title: "Several languages and currencies",
          text: "quickshop storefronts are available in 19 languages, and each store sells in one of 13 currencies.",
        },
        {
          title: "Orders and delivery",
          text:
            "Orders recorded from Stripe webhooks, refunds from the admin panel, receipt emails and automatic delivery for digital products.",
        },
      ],
      included: [
        "Product data in PostgreSQL with an admin panel to manage it",
        "Stripe checkout with orders confirmed by webhooks",
        "Order confirmation emails for buyers",
        "Metadata, structured data and a sitemap for product pages",
        "Mobile-first layout, from browsing to checkout",
        "Fixes and new features after launch on request",
      ],
      proofNotes: {
        quickshop:
          "Store builder for Minecraft servers: 23 store themes, a cart and Stripe checkout, discount codes, gift vouchers, 19 languages and automatic in-game delivery.",
        solidlayer:
          "Catalog of ready-made designs with prices and material, colour and size options. Orders are sent as enquiries, without online payment.",
        kakobuy:
          "Product catalog with categories, price filters, instant search, product pages and favourites. Buy links lead to external shopping agents, so the site has no checkout.",
      },
      faq: [
        {
          q: "Why a custom store and not a ready-made platform?",
          a:
            "A ready-made platform is quicker to start and fits many shops. A custom store makes sense when your products need options, pricing or delivery that a platform does not handle well, or when you want full control over the storefront and checkout.",
        },
        {
          q: "Which payment methods can the store accept?",
          a:
            "Cards plus the methods Stripe supports for your account and currency, such as BLIK, iDEAL or Apple Pay. Payments go to your own Stripe account.",
        },
        {
          q: "Can I manage products and orders myself?",
          a:
            "Yes. Products, prices, photos and orders are managed in an admin panel, and refunds can be issued from it or from the Stripe dashboard.",
        },
        {
          q: "Can the store sell digital products with automatic delivery?",
          a:
            "Yes. After Stripe confirms the payment, the order can trigger delivery: a code, an account upgrade, a Discord role or an in-game item. quickshop and quickpay deliver this way.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "The number of products and variants, payment and shipping rules, integrations such as invoicing or stock levels, importing existing product data, and the number of languages and currencies.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/sklepy-internetowe",
      title: "Sklepy internetowe",
      summary:
        "Sklepy na zamówienie w Next.js z wyszukiwarką, filtrami, opcjami produktów, koszykiem i płatnościami Stripe, dla produktów, z którymi gotowa platforma sobie nie radzi.",
      metaTitle: "Sklep internetowy na zamówienie ze Stripe",
      description:
        "Sklep internetowy na zamówienie w Next.js z płatnościami Stripe: katalog z wyszukiwarką i filtrami, warianty produktów, koszyk, kody rabatowe i panel zamówień.",
      serviceType: "Tworzenie sklepów internetowych",
      eyebrow: "Sklepy internetowe",
      heading: ["Sklep internetowy na zamówienie,", "z płatnościami Stripe."],
      lead:
        "Katalog z wyszukiwarką i filtrami, strony produktów, na których opcje zmieniają cenę, koszyk, kody rabatowe i checkout Stripe, który wpłaca pieniądze na twoje konto. Zamówienia potwierdzają webhooki, a produkty cyfrowe mogą trafić do klienta, gdy tylko Stripe potwierdzi płatność. quickshop, moja platforma sklepów, korzysta z każdego z tych elementów.",
      need: "Sprzedaż produktów w internecie",
      pitch:
        "Sklep dopasowany do twoich produktów: wyszukiwarka i filtry, opcje zmieniające cenę, koszyk i checkout Stripe, który wpłaca pieniądze na twoje konto.",
      points: [
        "Katalog z wyszukiwarką i filtrami",
        "Opcje i warianty produktów",
        "Kody rabatowe i vouchery",
        "Automatyczne dostarczanie produktów cyfrowych",
      ],
      showcase: {
        title: "Złóż zamówienie w przykładowej palarni kawy",
        description:
          "Wybierz kawę, wielkość opakowania i sposób mielenia, sprawdź stan magazynu, wpisz kod rabatowy i wybierz paczkomat albo kuriera. Przykład tego, co może mieć sklep zbudowany na zamówienie.",
        note: "Przykładowa palarnia, produkty i ceny. Żadna płatność nie jest wykonywana i żadne zamówienie nie jest wysyłane.",
        store: "Przykładowa Palarnia",
        stagesLabel: "Postęp zamówienia",
        stages: ["Katalog", "Produkt", "Koszyk", "Dostawa", "Zamówienie"],
        catalogTitle: "Kawa i akcesoria",
        filterLabel: "Filtruj według kategorii",
        categories: ["Wszystko", "Kawa", "Dripy", "Akcesoria"],
        sortLabel: "Sortuj",
        sorts: ["Polecane", "Cena"],
        products: [
          { name: "Etiopia Guji", cat: 1, price: 59, notes: "Bergamotka, brzoskwinia, czarna herbata", stock: [12, 6, 2] },
          { name: "Kolumbia Huila", cat: 1, price: 52, notes: "Karmel, czerwone jabłko", stock: [20, 3, 0] },
          { name: "Blend espresso", cat: 1, price: 45, notes: "Gorzka czekolada, orzech laskowy", stock: [30, 14, 8] },
          { name: "Dripy, 10 sztuk", cat: 2, price: 39, notes: "Etiopia Guji, gotowe do parzenia", stock: [0] },
          { name: "Drip ceramiczny", cat: 3, price: 79, notes: "Do przelewu, rozmiar 02", stock: [7] },
          { name: "Waga do kawy", cat: 3, price: 149, notes: "Dokładność 0,1 g, wbudowany minutnik", stock: [4] },
        ],
        back: "Wróć",
        weightLabel: "Opakowanie",
        weights: ["250 g", "500 g", "1 kg"],
        weightPrices: [0, 40, 105],
        grindLabel: "Mielenie",
        grinds: ["Ziarno", "Espresso", "Przelew"],
        inStock: "Na stanie: {n}",
        fewLeft: "Ostatnie sztuki: {n}",
        soldOut: "Wyprzedane",
        add: "Do koszyka",
        cartTitle: "Koszyk",
        empty: "Koszyk jest pusty. Wybierz coś z katalogu.",
        less: "Usuń jedną sztukę",
        more: "Dodaj jedną sztukę",
        code: "WITAJ10",
        apply: "Zastosuj",
        applied: "Dodano",
        subtotal: "Produkty",
        discount: "Kod WITAJ10",
        freeFrom: 150,
        freeHint: "Do darmowej dostawy brakuje {amount}",
        freeDone: "Masz darmową dostawę",
        freeLabel: "Gratis",
        toDelivery: "Dostawa i płatność",
        deliveryTitle: "Dostawa i płatność",
        deliveryLabel: "Dostawa",
        deliveries: [
          { name: "Paczkomat", detail: "InPost, wybierz paczkomat w pobliżu", short: "paczkomatu" },
          { name: "Kurier", detail: "Następnego dnia roboczego, pod drzwi", short: "kuriera" },
        ],
        deliveryPrices: [13.99, 19.99],
        methodLabel: "Metoda płatności",
        methods: ["BLIK", "Karta", "Przelewy24"],
        total: "Razem",
        pay: "Zapłać {amount}",
        paying: "Przetwarzanie",
        doneTitle: "Opłacone. Zamówienie #1042 potwierdzone.",
        doneSteps: [
          "Płatność potwierdzona webhookiem Stripe ({method})",
          "Stan magazynu zaktualizowany: {product}, zostało {left}",
          "Potwierdzenie zamówienia wysłane e-mailem do kupującego",
          "Etykieta dla {delivery} gotowa, link do śledzenia przyjdzie e-mailem",
        ],
        currency: { prefix: "", suffix: " zł", decimal: "," },
      },
      audienceTitle: "Dla kogo jest sklep na zamówienie",
      audience: [
        "Dla firm, których produkty mają opcje, warianty albo zasady cenowe, z którymi gotowy sklep sobie nie radzi.",
        "Dla sprzedawców produktów cyfrowych, dostępów lub usług, które mają być dostarczane automatycznie po płatności.",
        "Dla marek, które chcą mieć własny sklep i checkout, z płatnościami trafiającymi na ich własne konto Stripe.",
      ],
      buildsTitle: "Co buduję w sklepach internetowych",
      builds: [
        {
          title: "Katalog, wyszukiwarka i filtry",
          text:
            "Kategorie, filtry cen, sortowanie i błyskawiczna wyszukiwarka z wynikami na żywo, jak w katalogu Kakobuy.",
        },
        {
          title: "Strony produktów z wariantami",
          text:
            "Galerie, podgląd zdjęć na pełnym ekranie i opcje, takie jak materiał, kolor czy rozmiar, które zmieniają cenę, jak w SolidLayer.",
        },
        {
          title: "Koszyk i płatności Stripe",
          text:
            "Koszyk i checkout Stripe z kartami, BLIKIEM, Apple Pay i innymi metodami dostępnymi na twoim koncie. Tak działają sklepy quickshop.",
        },
        {
          title: "Kody rabatowe i karty podarunkowe",
          text: "Kody z limitem użyć, rezerwowane na czas płatności, oraz vouchery, które klient realizuje w sklepie.",
        },
        {
          title: "Wiele języków i walut",
          text: "Sklepy quickshop działają w 19 językach, a każdy sklep sprzedaje w jednej z 13 walut.",
        },
        {
          title: "Zamówienia i dostarczenie",
          text:
            "Zamówienia zapisywane z webhooków Stripe, zwroty z panelu, e-maile z potwierdzeniem i automatyczne dostarczanie produktów cyfrowych.",
        },
      ],
      included: [
        "Dane produktów w PostgreSQL z panelem do zarządzania nimi",
        "Checkout Stripe z zamówieniami potwierdzanymi przez webhooki",
        "E-maile z potwierdzeniem zamówienia dla kupujących",
        "Metadane, dane strukturalne i mapa strony dla stron produktów",
        "Układ projektowany najpierw pod telefony, od przeglądania po płatność",
        "Poprawki i nowe funkcje po uruchomieniu na zlecenie",
      ],
      proofNotes: {
        quickshop:
          "Kreator sklepów dla serwerów Minecraft: 23 motywy sklepów, koszyk i checkout Stripe, kody rabatowe, vouchery, 19 języków i automatyczne dostarczanie w grze.",
        solidlayer:
          "Katalog gotowych projektów z cenami i opcjami materiału, koloru i rozmiaru. Zamówienia trafiają jako zapytania, bez płatności online.",
        kakobuy:
          "Katalog produktów z kategoriami, filtrami cen, błyskawiczną wyszukiwarką, stronami produktów i ulubionymi. Linki zakupowe prowadzą do zewnętrznych pośredników, więc strona nie ma checkoutu.",
      },
      faq: [
        {
          q: "Dlaczego sklep na zamówienie, a nie gotowa platforma?",
          a:
            "Gotowa platforma pozwala wystartować szybciej i sprawdza się w wielu sklepach. Sklep na zamówienie ma sens, gdy twoje produkty wymagają opcji, cen lub dostarczania, z którymi platforma sobie nie radzi, albo gdy chcesz mieć pełną kontrolę nad sklepem i procesem płatności.",
        },
        {
          q: "Jakie metody płatności obsłuży sklep?",
          a:
            "Karty i metody, które Stripe obsługuje dla twojego konta i waluty, na przykład BLIK, iDEAL czy Apple Pay. Płatności trafiają na twoje własne konto Stripe.",
        },
        {
          q: "Czy mogę sam zarządzać produktami i zamówieniami?",
          a:
            "Tak. Produkty, ceny, zdjęcia i zamówienia obsługujesz w panelu administracyjnym, a zwroty możesz zlecić z tego panelu albo z panelu Stripe.",
        },
        {
          q: "Czy sklep może sprzedawać produkty cyfrowe z automatycznym dostarczeniem?",
          a:
            "Tak. Gdy Stripe potwierdzi płatność, zamówienie może uruchomić dostarczenie: kod, rozszerzenie konta, rolę na Discordzie albo przedmiot w grze. Tak działają quickshop i quickpay.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Od liczby produktów i wariantów, zasad płatności i wysyłki, integracji, na przykład z fakturowaniem lub stanami magazynowymi, importu istniejących danych produktów oraz liczby języków i walut.",
        },
      ],
    },
  },
  {
    slug: "frontend-backend",
    tech: ["javascript", "nextjs", "react", "nodejs", "tailwind", "postgresql", "prisma", "java", "cloudflare"],
    proof: [
      { slug: "quickpay", shot: 3 },
      { slug: "kakobuy", shot: 0 },
      { slug: "solidlayer", shot: 6 },
    ],
    en: {
      path: "/services/frontend-backend",
      title: "Frontend and backend development",
      summary:
        "The whole stack in one pair of hands: React and Next.js interfaces, APIs, PostgreSQL, caching, background jobs and integrations.",
      metaTitle: "Frontend and backend development",
      description:
        "Frontend and backend development in Next.js, React and Node.js: interfaces, REST APIs, PostgreSQL databases, background jobs and push notifications.",
      serviceType: "Software development",
      eyebrow: "Frontend and backend",
      heading: ["Frontend and backend", "development for your product."],
      lead:
        "The interface people click and everything that answers it: APIs with validation and rate limits, PostgreSQL schemas, caching, background jobs, webhooks and file storage. I work across the whole stack, so one feature can go from the button to the database in one pass.",
      need: "Help with an existing codebase or a backend",
      pitch:
        "Features that cross the interface, the API and the database, built in your repository and following its conventions.",
      points: [
        "React and Next.js interfaces",
        "REST APIs with validation",
        "PostgreSQL with Prisma",
        "Uploads, email and push",
      ],
      showcase: {
        title: "Follow one order through an integration hub",
        description:
          "A sample store sells online, a warehouse ships and an accounting tool issues invoices. A small hub in the middle passes every order on through a queue, so a slow or broken API never loses it. Let it play or step through it.",
        note: "A sample setup with placeholder APIs. Job names and values are shortened for reading.",
        label: "Integration hub, queue and retries",
        diagramLabel: "Order path: store, hub API, queue, then the warehouse API and the accounting API",
        stepsLabel: "Integration steps",
        layout: "hub",
        queueLabel: "Queue",
        statuses: { queued: "queued", running: "running", retry: "retry", done: "done" },
        nodes: [
          { icon: "store", label: "Store", sub: "Order webhook" },
          { icon: "api", label: "Hub API", sub: "Verify, deduplicate" },
          { icon: "queue", label: "Queue", sub: "Jobs and retries" },
          { icon: "warehouse", label: "Warehouse", sub: "Shipping API" },
          { icon: "accounting", label: "Accounting", sub: "Invoicing API" },
        ],
        steps: [
          {
            title: "Order received",
            text:
              "The store sends an order.paid webhook. The hub checks the signature, saves the event ID so a duplicate is ignored, and answers 200 right away.",
            path: [0, 1, 0],
            jobs: [{ name: "order.paid #1042", status: "done", note: "saved" }],
          },
          {
            title: "Jobs queued",
            text:
              "Instead of calling every API inside the webhook, the hub puts two jobs on a queue: create the shipment and issue the invoice.",
            path: [1, 2],
            jobs: [
              { name: "shipment.create #1042", status: "queued" },
              { name: "invoice.create #1042", status: "queued" },
            ],
          },
          {
            title: "Warehouse API",
            text: "A worker sends the order to the warehouse API. It answers 201 with a shipment ID and the job is done.",
            path: [2, 3, 2],
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "queued" },
            ],
          },
          {
            title: "Accounting fails",
            text:
              "The accounting API answers 503. The job is not lost: it goes back on the queue with a delay that grows after every attempt.",
            path: [2, 4, 2],
            fail: 1,
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "retry", note: "30 s" },
            ],
          },
          {
            title: "Retry succeeds",
            text:
              "The second attempt issues the invoice. A job that keeps failing lands on a separate list and sends an alert to Slack or email, so nothing fails silently.",
            path: [2, 4, 2],
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "done", note: "2/5" },
            ],
          },
          {
            title: "Status synced",
            text:
              "When the parcel ships, the tracking number travels back to the store through the same queue and the customer gets the shipping email.",
            path: [3, 2, 1, 0],
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "done", note: "2/5" },
              { name: "order.fulfil #1042", status: "done", note: "tracking" },
            ],
          },
        ],
      },
      audienceTitle: "Who this kind of work is for",
      audience: [
        "Owners and teams with an existing Next.js or React codebase that needs new features, fixes or a cleanup.",
        "Projects that need a backend: an API, a database, sign-in, file storage or scheduled jobs.",
        "Products where a website, a mobile app and a bot or plugin should share one backend.",
      ],
      buildsTitle: "What I build on the frontend and backend",
      builds: [
        {
          title: "Interfaces",
          text:
            "Responsive React and Next.js interfaces with Tailwind CSS, keyboard support and motion that respects reduced-motion settings, like this site.",
        },
        {
          title: "REST APIs",
          text:
            "Endpoints for websites, mobile apps, Discord bots and Minecraft plugins, with authentication, validation and rate limits.",
        },
        {
          title: "Databases",
          text:
            "PostgreSQL schemas with Prisma, indexes and transactions, plus database locks where two requests could change the same record.",
        },
        {
          title: "Webhooks and background jobs",
          text:
            "Incoming webhooks verified by signature, outgoing signed webhooks with retries, and scheduled jobs for sync and retries.",
        },
        {
          title: "File uploads and storage",
          text:
            "Large files sent straight from the browser to Cloudflare R2 with signed URLs, as on SolidLayer, where customers upload 3D files up to 50 MB.",
        },
        {
          title: "Email and notifications",
          text:
            "Transactional emails, an IMAP and SMTP inbox inside an admin panel, and push notifications to iOS and Android through APNs and FCM.",
        },
      ],
      included: [
        "Work in your repository, following its existing conventions",
        "Automated tests for the logic that matters most",
        "Validation and rate limits on public endpoints",
        "Database migrations and environment configuration",
        "Deployment of each change",
        "Fixes and new features after launch on request",
      ],
      proofNotes: {
        quickpay:
          "One Next.js backend for a seller dashboard, an embeddable checkout button and a Discord bot, with signed webhooks, retries and scheduled jobs.",
        kakobuy:
          "Shared backend for three websites and two mobile apps: a catalog API, accounts, cross-device sync, push notifications and a scheduled import from a Google Sheet.",
        solidlayer:
          "Direct uploads to private storage, a catalog in PostgreSQL, transactional emails and an admin panel with an IMAP and SMTP inbox.",
      },
      faq: [
        {
          q: "Can you work on an existing codebase?",
          a:
            "Yes. I read the code first, follow its conventions and change what the task needs. The stack I know best is JavaScript with Next.js, React, Node.js, PostgreSQL and Prisma.",
        },
        {
          q: "Do you take only frontend or only backend work?",
          a:
            "Either, or both. Most of my projects cover the whole stack, which helps when one feature touches the interface, the API and the database at the same time.",
        },
        {
          q: "Can one backend serve a website, a mobile app and a bot?",
          a:
            "Yes. The Kakobuy platform serves three websites and two mobile apps from one API and one database, and the quickpay web app serves its Discord bot and its website checkout button.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "The size and state of the existing code, how clearly the task is defined, the integrations involved and whether tests already exist. Ongoing work can be scoped and quoted task by task.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/frontend-i-backend",
      title: "Frontend i backend",
      summary:
        "Cały stos w jednych rękach: interfejsy w React i Next.js, API, PostgreSQL, cache, zadania w tle i integracje.",
      metaTitle: "Programista frontend i backend",
      description:
        "Programista frontend i backend w Next.js, React i Node.js: interfejsy, REST API, bazy danych PostgreSQL, zadania w tle, przesyłanie plików i powiadomienia push.",
      serviceType: "Programowanie aplikacji",
      eyebrow: "Frontend i backend",
      heading: ["Programista frontend i backend", "dla twojego produktu."],
      lead:
        "Interfejs, który klikają ludzie, i wszystko, co na niego odpowiada: API z walidacją i limitami zapytań, schematy PostgreSQL, cache, zadania w tle, webhooki i przechowywanie plików. Pracuję na całym stosie, więc jedna funkcja może przejść od przycisku do bazy danych za jednym podejściem.",
      need: "Pomoc przy istniejącym kodzie albo backendzie",
      pitch:
        "Funkcje, które przechodzą przez interfejs, API i bazę danych, budowane w twoim repozytorium i zgodnie z jego konwencjami.",
      points: ["Interfejsy w React i Next.js", "REST API z walidacją", "PostgreSQL z Prisma", "Pliki, e-maile i push"],
      showcase: {
        title: "Prześledź jedno zamówienie przez hub integracji",
        description:
          "Przykładowy sklep sprzedaje online, magazyn wysyła paczki, a program księgowy wystawia faktury. Mały hub pośrodku przekazuje każde zamówienie dalej przez kolejkę, więc wolne albo niedziałające API go nie zgubi. Puść automatycznie albo przejdź krok po kroku.",
        note: "Przykładowa konfiguracja z zastępczymi API. Nazwy zadań i wartości są skrócone dla czytelności.",
        label: "Hub integracji, kolejka i ponowienia",
        diagramLabel: "Droga zamówienia: sklep, API hubu, kolejka, a dalej API magazynu i API księgowości",
        stepsLabel: "Kroki integracji",
        layout: "hub",
        queueLabel: "Kolejka",
        statuses: { queued: "w kolejce", running: "w toku", retry: "ponowienie", done: "gotowe" },
        nodes: [
          { icon: "store", label: "Sklep", sub: "Webhook zamówienia" },
          { icon: "api", label: "API hubu", sub: "Podpis, duplikaty" },
          { icon: "queue", label: "Kolejka", sub: "Zadania i ponowienia" },
          { icon: "warehouse", label: "Magazyn", sub: "API wysyłek" },
          { icon: "accounting", label: "Księgowość", sub: "API faktur" },
        ],
        steps: [
          {
            title: "Nowe zamówienie",
            text:
              "Sklep wysyła webhook order.paid. Hub sprawdza podpis, zapisuje ID zdarzenia, żeby zignorować ewentualny duplikat, i od razu odpowiada 200.",
            path: [0, 1, 0],
            jobs: [{ name: "order.paid #1042", status: "done", note: "zapisane" }],
          },
          {
            title: "Zadania w kolejce",
            text:
              "Zamiast wołać wszystkie API wewnątrz webhooka, hub odkłada do kolejki dwa zadania: utworzenie przesyłki i wystawienie faktury.",
            path: [1, 2],
            jobs: [
              { name: "shipment.create #1042", status: "queued" },
              { name: "invoice.create #1042", status: "queued" },
            ],
          },
          {
            title: "API magazynu",
            text: "Worker wysyła zamówienie do API magazynu. Odpowiedź 201 z numerem przesyłki kończy zadanie.",
            path: [2, 3, 2],
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "queued" },
            ],
          },
          {
            title: "Księgowość nie odpowiada",
            text:
              "API księgowości zwraca 503. Zadanie nie przepada: wraca do kolejki z opóźnieniem, które rośnie po każdej próbie.",
            path: [2, 4, 2],
            fail: 1,
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "retry", note: "30 s" },
            ],
          },
          {
            title: "Ponowienie się udaje",
            text:
              "Druga próba wystawia fakturę. Zadanie, które ciągle się wywraca, trafia na osobną listę i wysyła alert na Slacka albo e-mail, więc nic nie ginie po cichu.",
            path: [2, 4, 2],
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "done", note: "2/5" },
            ],
          },
          {
            title: "Status wraca",
            text:
              "Gdy paczka wyjedzie, numer śledzenia wraca do sklepu przez tę samą kolejkę, a klient dostaje e-mail o wysyłce.",
            path: [3, 2, 1, 0],
            jobs: [
              { name: "shipment.create #1042", status: "done", note: "201" },
              { name: "invoice.create #1042", status: "done", note: "2/5" },
              { name: "order.fulfil #1042", status: "done", note: "numer śledzenia" },
            ],
          },
        ],
      },
      audienceTitle: "Dla kogo jest ta usługa",
      audience: [
        "Dla właścicieli i zespołów z istniejącym kodem w Next.js lub React, który potrzebuje nowych funkcji, poprawek albo uporządkowania.",
        "Dla projektów, które potrzebują backendu: API, bazy danych, logowania, przechowywania plików lub zadań cyklicznych.",
        "Dla produktów, w których strona, aplikacja mobilna i bot albo plugin mają korzystać z jednego backendu.",
      ],
      buildsTitle: "Co robię po stronie frontendu i backendu",
      builds: [
        {
          title: "Interfejsy",
          text:
            "Responsywne interfejsy w React i Next.js z Tailwind CSS, obsługą klawiatury i animacjami, które respektują ustawienie ograniczonego ruchu, jak na tej stronie.",
        },
        {
          title: "REST API",
          text:
            "Endpointy dla stron, aplikacji mobilnych, botów Discord i pluginów Minecraft, z uwierzytelnianiem, walidacją i limitami zapytań.",
        },
        {
          title: "Bazy danych",
          text:
            "Schematy PostgreSQL z Prisma, indeksy i transakcje oraz blokady w bazie tam, gdzie dwa żądania mogą zmienić ten sam rekord.",
        },
        {
          title: "Webhooki i zadania w tle",
          text:
            "Przychodzące webhooki weryfikowane podpisem, wychodzące podpisane webhooki z ponowieniami i zadania cykliczne do synchronizacji i ponowień.",
        },
        {
          title: "Przesyłanie i przechowywanie plików",
          text:
            "Duże pliki wysyłane prosto z przeglądarki do Cloudflare R2 przez podpisane adresy, jak w SolidLayer, gdzie klienci przesyłają pliki 3D do 50 MB.",
        },
        {
          title: "E-maile i powiadomienia",
          text:
            "E-maile transakcyjne, skrzynka IMAP i SMTP w panelu administracyjnym oraz powiadomienia push na iOS i Androida przez APNs i FCM.",
        },
      ],
      included: [
        "Praca w twoim repozytorium, zgodnie z przyjętymi w nim konwencjami",
        "Testy automatyczne dla najważniejszej logiki",
        "Walidacja i limity zapytań na publicznych endpointach",
        "Migracje bazy danych i konfiguracja środowisk",
        "Wdrożenie każdej zmiany",
        "Poprawki i nowe funkcje po uruchomieniu na zlecenie",
      ],
      proofNotes: {
        quickpay:
          "Jeden backend w Next.js dla panelu sprzedawcy, osadzanego przycisku płatności i bota Discord, z podpisanymi webhookami, ponowieniami i zadaniami cyklicznymi.",
        kakobuy:
          "Wspólny backend dla trzech stron i dwóch aplikacji mobilnych: API katalogu, konta, synchronizacja między urządzeniami, powiadomienia push i cykliczny import z arkusza Google.",
        solidlayer:
          "Przesyłanie plików prosto do prywatnego magazynu, katalog w PostgreSQL, e-maile transakcyjne i panel administracyjny ze skrzynką IMAP i SMTP.",
      },
      faq: [
        {
          q: "Czy możesz pracować na istniejącym kodzie?",
          a:
            "Tak. Najpierw czytam kod, trzymam się jego konwencji i zmieniam to, czego wymaga zadanie. Najlepiej znam JavaScript z Next.js, React, Node.js, PostgreSQL i Prisma.",
        },
        {
          q: "Czy bierzesz tylko frontend albo tylko backend?",
          a:
            "Jedno, drugie albo oba naraz. Większość moich projektów obejmuje cały stos, co pomaga, gdy jedna funkcja dotyka jednocześnie interfejsu, API i bazy danych.",
        },
        {
          q: "Czy jeden backend może obsłużyć stronę, aplikację mobilną i bota?",
          a:
            "Tak. Platforma Kakobuy obsługuje trzy strony i dwie aplikacje mobilne z jednego API i jednej bazy danych, a aplikacja webowa quickpay obsługuje swojego bota Discord i przycisk płatności na stronach.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Od rozmiaru i stanu istniejącego kodu, tego, jak jasno opisane jest zadanie, potrzebnych integracji i tego, czy istnieją już testy. Stałą współpracę można wyceniać zadanie po zadaniu.",
        },
      ],
    },
  },
  {
    slug: "mobile-apps",
    tech: ["swift", "swiftui", "kotlin", "ios", "android", "nextjs", "postgresql"],
    proof: [
      { slug: "kakobuy-app", shot: 0 },
      { slug: "oopbuy-app", shot: 0 },
    ],
    en: {
      path: "/services/mobile-apps",
      title: "Mobile apps for iOS and Android",
      summary:
        "Native mobile apps: Swift and SwiftUI on iPhone, Kotlin on Android, both on one backend that also sends their push notifications.",
      metaTitle: "Native iOS and Android app development",
      description:
        "Native mobile apps for iOS and Android: Swift and SwiftUI on iPhone and iPad, Kotlin on Android, one API backend and push through APNs and FCM.",
      serviceType: "Mobile app development",
      eyebrow: "Mobile apps",
      heading: ["Native mobile apps", "for iOS and Android."],
      lead:
        "I build apps that feel at home on each platform: Swift and SwiftUI on iPhone and iPad, Kotlin on Android, both talking to one web backend. Kakobuy Spreadsheet and Oopbuy Spreadsheet, two apps I built for Mediakron SRL, are live on the App Store and Google Play.",
      need: "An app on iPhone and Android",
      pitch:
        "Native apps in both stores: Swift and SwiftUI on iOS, Kotlin on Android, sharing one backend with your website.",
      points: [
        "Native on iOS and Android",
        "Push through APNs and FCM",
        "Sign in with Apple and account deletion",
        "Ready for App Store and Google Play review",
      ],
      showcase: {
        title: "One app, native on iPhone and Android",
        description:
          "A sample app built twice, the native way: SwiftUI on the left, Kotlin on the right, both fed by one backend. Switch screens, tap a product or send a push to both phones.",
        note: "A generic sample app, not a client's app. The live apps are linked below.",
        tabsLabel: "App screens",
        screens: ["Catalog", "Search", "Product"],
        descriptions: [
          "Catalog screen on both phones: category chips and a grid of products.",
          "Search screen on both phones: a search field, filter chips and a list of results.",
          "Product screen on both phones: a photo, the price and buttons to open the item in the store or save it.",
        ],
        pushButton: "Send a push",
        pushSent: "A push notification arrived on both phones.",
        frontLabel: "Phone in front",
        platforms: ["iPhone", "Android"],
        captions: ["Swift, SwiftUI", "Kotlin"],
        app: {
          name: "Sample app",
          now: "now",
          tabs: ["Discover", "Search"],
          categories: ["All", "Shoes", "Bags", "Audio"],
          filters: ["Price", "Category", "Sort"],
          query: "Sneakers",
          products: [
            { name: "Sneakers", price: "$89" },
            { name: "Backpack", price: "$54" },
            { name: "Headphones", price: "$79" },
            { name: "Jacket", price: "$65" },
          ],
          open: "Open in store",
          save: "Save",
          section: "Popular",
          seeAll: "See all",
          sizeLabel: "Size",
          nav: ["Home", "Search", "Saved", "Account"],
          pushTitle: "Price drop",
          pushBody: "An item you saved is cheaper today.",
        },
      },
      audienceTitle: "Who a native mobile app is for",
      audience: [
        "Businesses with a website or platform whose users want the same catalog, account and data on their phone.",
        "Products that need push notifications, system sign-in and fast native screens, not a website wrapped in an app.",
        "Teams with an existing API that need native apps in both stores built on top of it.",
      ],
      buildsTitle: "What I build in mobile apps",
      builds: [
        {
          title: "Two native codebases",
          text:
            "SwiftUI screens on iOS, with UIKit where it fits better, and a native Kotlin app on Android. Each one is written in its platform's own language and tools.",
        },
        {
          title: "One backend for both",
          text:
            "Catalog, search, accounts and notifications come from one Next.js API. The Kakobuy backend serves its websites and the apps on both platforms.",
        },
        {
          title: "Push on both platforms",
          text:
            "APNs for iPhone and FCM for Android from the same backend. Devices are grouped by app, so one APNs key signs notifications for every app in the team.",
        },
        {
          title: "Accounts and sync on iPhone",
          text:
            "Sign in with Apple, Google or email and account deletion in the app. Favourites, collections and the cart follow the account through the server, with merge rules for each kind of data.",
        },
        {
          title: "In-app browser",
          text:
            "A WKWebView browser with back, forward, reload and crash recovery, so store pages open without leaving the app.",
        },
        {
          title: "iOS system features",
          text: "Spotlight search, Siri Shortcuts through App Intents, home screen quick actions and a Face ID lock.",
        },
      ],
      included: [
        "Native code: Swift and SwiftUI for iOS, Kotlin for Android",
        "Backend endpoints the apps need, built or extended on the web side",
        "Push notifications through APNs and FCM",
        "Sign in with Apple and in-app account deletion on iOS",
        "Image caching for smooth scrolling through long feeds",
        "Builds prepared for App Store and Google Play review",
        "Fixes and updates after release on request",
      ],
      proofNotes: {
        "kakobuy-app":
          "Catalog app for iPhone, iPad and Android. On iOS: a native cart, collections synced through the account, parcel tracking, a currency converter, Spotlight and Siri Shortcuts. Kakobuy Sheets has 100K+ downloads on Google Play.",
        "oopbuy-app":
          "Catalog app for iPhone and Android. On iOS: prices in one of 8 currencies, a watchlist, collections, an in-app browser and a Face ID privacy lock. Oopbuy Sheets has 1K+ downloads on Google Play.",
      },
      faq: [
        {
          q: "Do you build for both iOS and Android?",
          a:
            "Yes. Kakobuy Spreadsheet and Oopbuy Spreadsheet are native on both: Swift and SwiftUI on iPhone, Kotlin on Android, published on the App Store and Google Play.",
        },
        {
          q: "Native or one codebase for both platforms?",
          a:
            "I write each platform natively: SwiftUI on iOS and Kotlin on Android. Each app gets its system's own controls, gestures and features, and the shared logic lives in one backend that both apps call.",
        },
        {
          q: "Can the app use my existing website or API?",
          a:
            "Yes. The iPhone apps run on the APIs of their websites: catalog, search, accounts and sync come from one Next.js backend. The same backend sends push notifications to iPhone through APNs and to Android through FCM. If an endpoint is missing, I add it on the backend.",
        },
        {
          q: "Will the app pass App Store and Google Play review?",
          a:
            "Nobody can promise that, but I build with the store guidelines in mind: Sign in with Apple next to other sign-in options, account deletion inside the app, and enough native functionality that the app is more than a wrapped website.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "The number of screens, one platform or both, whether a backend and API already exist, sign-in and push notifications, tablet layouts, and system features such as Spotlight, Shortcuts or widgets.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/aplikacje-mobilne",
      title: "Aplikacje mobilne na iOS i Androida",
      summary:
        "Natywne aplikacje mobilne: Swift i SwiftUI na iPhone'a, Kotlin na Androida, obie na jednym backendzie, który wysyła też ich powiadomienia push.",
      metaTitle: "Aplikacje mobilne na iOS i Androida (Swift, Kotlin)",
      description:
        "Natywne aplikacje mobilne na zamówienie: Swift i SwiftUI na iPhone'a i iPada, Kotlin na Androida, jeden backend z API oraz push przez APNs i FCM.",
      serviceType: "Tworzenie aplikacji mobilnych",
      eyebrow: "Aplikacje mobilne",
      heading: ["Natywne aplikacje mobilne", "na iOS i Androida."],
      lead:
        "Buduję aplikacje, które na każdej platformie czują się jak u siebie: Swift i SwiftUI na iPhonie i iPadzie, Kotlin na Androidzie, a obie rozmawiają z jednym backendem webowym. Kakobuy Spreadsheet i Oopbuy Spreadsheet, dwie aplikacje zbudowane dla Mediakron SRL, są dostępne w App Store i Google Play.",
      need: "Aplikacja na iPhone'a i Androida",
      pitch:
        "Natywne aplikacje w obu sklepach: Swift i SwiftUI na iOS, Kotlin na Androidzie, z jednym backendem wspólnym z twoją stroną.",
      points: [
        "Natywnie na iOS i Androidzie",
        "Push przez APNs i FCM",
        "Logowanie przez Apple i usuwanie konta",
        "Gotowe do weryfikacji w App Store i Google Play",
      ],
      showcase: {
        title: "Jedna aplikacja, natywnie na iPhonie i Androidzie",
        description:
          "Przykładowa aplikacja zbudowana dwa razy, natywnie: SwiftUI po lewej, Kotlin po prawej, obie zasilane jednym backendem. Przełączaj ekrany, dotknij produktu albo wyślij push na oba telefony.",
        note: "Ogólna przykładowa aplikacja, a nie aplikacja klienta. Działające aplikacje znajdziesz niżej.",
        tabsLabel: "Ekrany aplikacji",
        screens: ["Katalog", "Szukaj", "Produkt"],
        descriptions: [
          "Ekran katalogu na obu telefonach: kategorie i siatka produktów.",
          "Ekran wyszukiwania na obu telefonach: pole wyszukiwania, filtry i lista wyników.",
          "Ekran produktu na obu telefonach: zdjęcie, cena i przyciski do otwarcia w sklepie albo zapisania.",
        ],
        pushButton: "Wyślij push",
        pushSent: "Powiadomienie push dotarło na oba telefony.",
        frontLabel: "Telefon z przodu",
        platforms: ["iPhone", "Android"],
        captions: ["Swift, SwiftUI", "Kotlin"],
        app: {
          name: "Przykładowa aplikacja",
          now: "teraz",
          tabs: ["Odkrywaj", "Szukaj"],
          categories: ["Wszystko", "Buty", "Torby", "Audio"],
          filters: ["Cena", "Kategoria", "Sortuj"],
          query: "Sneakersy",
          products: [
            { name: "Sneakersy", price: "349 zł" },
            { name: "Plecak", price: "199 zł" },
            { name: "Słuchawki", price: "299 zł" },
            { name: "Kurtka", price: "259 zł" },
          ],
          open: "Otwórz w sklepie",
          save: "Zapisz",
          section: "Popularne",
          seeAll: "Pokaż wszystko",
          sizeLabel: "Rozmiar",
          nav: ["Start", "Szukaj", "Zapisane", "Konto"],
          pushTitle: "Niższa cena",
          pushBody: "Zapisany produkt jest dziś tańszy.",
        },
      },
      audienceTitle: "Dla kogo jest natywna aplikacja mobilna",
      audience: [
        "Dla firm ze stroną lub platformą, których użytkownicy chcą mieć ten sam katalog, konto i dane w telefonie.",
        "Dla produktów, które potrzebują powiadomień push, logowania systemowego i szybkich natywnych ekranów, a nie strony zamkniętej w aplikacji.",
        "Dla zespołów z gotowym API, które potrzebują natywnych aplikacji w obu sklepach, zbudowanych na tym API.",
      ],
      buildsTitle: "Co buduję w aplikacjach mobilnych",
      builds: [
        {
          title: "Dwa natywne kody",
          text:
            "Ekrany w SwiftUI na iOS, z UIKit tam, gdzie lepiej się sprawdza, i natywna aplikacja w Kotlinie na Androida. Każda jest pisana w języku i narzędziach swojej platformy.",
        },
        {
          title: "Jeden backend dla obu",
          text:
            "Katalog, wyszukiwanie, konta i powiadomienia pochodzą z jednego API w Next.js. Backend Kakobuy obsługuje swoje strony i aplikacje na obu platformach.",
        },
        {
          title: "Push na obu platformach",
          text:
            "APNs dla iPhone'a i FCM dla Androida z tego samego backendu. Urządzenia są pogrupowane według aplikacji, więc jeden klucz APNs podpisuje powiadomienia dla wszystkich aplikacji zespołu.",
        },
        {
          title: "Konta i synchronizacja na iPhonie",
          text:
            "Logowanie przez Apple, Google lub e-mail i usuwanie konta w aplikacji. Ulubione, kolekcje i koszyk idą za kontem przez serwer, z regułami scalania dla każdego rodzaju danych.",
        },
        {
          title: "Wbudowana przeglądarka",
          text:
            "Przeglądarka na WKWebView z nawigacją wstecz i dalej, odświeżaniem i odzyskiwaniem po awarii, dzięki której strony sklepu otwierają się bez wychodzenia z aplikacji.",
        },
        {
          title: "Funkcje systemu iOS",
          text:
            "Wyszukiwanie Spotlight, skróty Siri przez App Intents, szybkie akcje na ekranie głównym i blokada Face ID.",
        },
      ],
      included: [
        "Natywny kod: Swift i SwiftUI na iOS, Kotlin na Androida",
        "Endpointy backendu potrzebne aplikacjom, zbudowane lub rozbudowane po stronie webowej",
        "Powiadomienia push przez APNs i FCM",
        "Logowanie przez Apple i usuwanie konta w aplikacji na iOS",
        "Pamięć podręczna obrazów dla płynnego przewijania długich list",
        "Buildy przygotowane do weryfikacji w App Store i Google Play",
        "Poprawki i aktualizacje po publikacji na zlecenie",
      ],
      proofNotes: {
        "kakobuy-app":
          "Aplikacja katalogowa na iPhone'a, iPada i Androida. Na iOS: natywny koszyk, kolekcje synchronizowane przez konto, śledzenie przesyłek, przelicznik walut, Spotlight i skróty Siri. Kakobuy Sheets ma ponad 100 tys. pobrań w Google Play.",
        "oopbuy-app":
          "Aplikacja katalogowa na iPhone'a i Androida. Na iOS: ceny w jednej z 8 walut, lista obserwowanych, kolekcje, wbudowana przeglądarka i blokada Face ID. Oopbuy Sheets ma ponad tysiąc pobrań w Google Play.",
      },
      faq: [
        {
          q: "Czy tworzysz aplikacje i na iOS, i na Androida?",
          a:
            "Tak. Kakobuy Spreadsheet i Oopbuy Spreadsheet są natywne na obu platformach: Swift i SwiftUI na iPhonie, Kotlin na Androidzie, obie opublikowane w App Store i Google Play.",
        },
        {
          q: "Natywnie czy jeden kod na obie platformy?",
          a:
            "Każdą platformę piszę natywnie: SwiftUI na iOS i Kotlin na Androida. Każda aplikacja dostaje kontrolki, gesty i funkcje swojego systemu, a wspólna logika siedzi w jednym backendzie, z którego korzystają obie.",
        },
        {
          q: "Czy aplikacja może korzystać z mojej strony lub API?",
          a:
            "Tak. Aplikacje na iPhone'a działają na API swoich stron: katalog, wyszukiwanie, konta i synchronizacja pochodzą z jednego backendu w Next.js. Ten sam backend wysyła powiadomienia push na iPhone'a przez APNs i na Androida przez FCM. Jeśli brakuje endpointu, dodaję go po stronie backendu.",
        },
        {
          q: "Czy aplikacja przejdzie weryfikację w App Store i Google Play?",
          a:
            "Nikt nie może tego obiecać, ale buduję zgodnie z wytycznymi sklepów: logowanie przez Apple obok innych metod, usuwanie konta w aplikacji i tyle natywnych funkcji, żeby aplikacja była czymś więcej niż stroną w ramce.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Od liczby ekranów, tego, czy potrzebna jest jedna platforma czy obie, czy backend i API już istnieją, logowania i powiadomień push, układów na tablety oraz funkcji systemu, takich jak Spotlight, skróty czy widżety.",
        },
      ],
    },
  },
  {
    slug: "discord-bots",
    tech: ["discordjs", "nodejs", "javascript", "nextjs", "stripe", "postgresql", "docker"],
    proof: [
      { slug: "quickpay", shot: 1 },
      { slug: "quickshop", shot: 0 },
    ],
    en: {
      path: "/services/discord-bots",
      title: "Discord bots",
      summary:
        "Discord bots with slash commands that sell roles and products through Stripe and deliver them automatically after payment.",
      metaTitle: "Custom Discord bot development",
      description:
        "Custom Discord bots in discord.js: slash commands, paid roles and role subscriptions with Stripe, automatic delivery and a backend shared with your website.",
      serviceType: "Discord bot development",
      eyebrow: "Discord bots",
      heading: ["Custom Discord bots,", "connected to your product."],
      lead:
        "Type /buy, pick a product, pay with Stripe and the role shows up a moment later. I build bots that sell, deliver and stay in sync with your website's backend. The quickpay bot is one I built and maintain.",
      need: "Selling roles or access on Discord",
      pitch:
        "A bot with slash commands that sells through Stripe, grants roles after payment and takes them back after a refund.",
      points: [
        "Slash commands and buttons",
        "Paid roles and role subscriptions",
        "Codes and messages sent by DM",
        "Backend shared with your website",
      ],
      showcase: {
        title: "Run a sample community server with one bot",
        description:
          "Pick a scenario: self-service roles, a support ticket, the spam filter catching a link or a scheduled event reminder. Each one is a common job for a custom community bot.",
        note: "Sample server, members and messages.",
        scenesLabel: "Bot scenarios",
        scenes: [
          { id: "roles", label: "Roles", channel: "roles" },
          {
            id: "tickets",
            label: "Tickets",
            channel: "help",
            trigger: { command: "/ticket", hint: "Open a private support ticket", text: "/ticket topic: I can't see the events channel" },
          },
          {
            id: "moderation",
            label: "Moderation",
            channel: "general",
            trigger: { label: "Test", hint: "A brand new account posts a spam link", text: "Send a test spam message" },
          },
          {
            id: "reminders",
            label: "Reminders",
            channel: "events",
            trigger: { command: "/remind", hint: "Schedule a message for the server", text: "/remind when: 20:00 text: Game night" },
          },
        ],
        server: "Sample community",
        channels: ["welcome", "roles", "general", "help", "events", "mod-log"],
        bot: "Helper",
        app: "APP",
        user: "you",
        mod: "mod_ana",
        members: ["alex", "sam"],
        online: "Online",
        moderators: "Moderators",
        typing: "{name} is typing",
        send: "Send",
        used: "used",
        placeholder: "Message #{channel}",
        rolesScene: {
          title: "Pick your roles",
          text: "Tap a button to get pings for the things you care about. Tap it again to drop the role.",
          options: ["Events", "Game nights", "Dev talk"],
          added: "You now have the {role} role.",
          removed: "Removed the {role} role.",
          only: "Only you can see this",
        },
        ticketsScene: {
          intro: "Need help? Use /ticket and describe the problem. A private channel opens for you and the moderators.",
          command: "/ticket",
          args: "topic: I can't see the events channel",
          openedTitle: "Ticket #0042 opened",
          openedText: "Private channel #ticket-0042 created. A moderator will answer there.",
          claim: "Claim",
          close: "Close ticket",
          claimedNote: "Claimed the ticket",
          claimed: "Hi! I gave you the Events role, the channel should be visible now.",
          closed: "Ticket closed. The transcript is saved in #ticket-log.",
          channel: "ticket-0042",
        },
        moderationScene: {
          intro: "The spam filter is on: links from new accounts and mass mentions are removed.",
          spammer: "new_user_93",
          spam: "free nitro, claim it here: sample-link.example",
          removed: "Message removed by Helper",
          logTitle: "Spam removed",
          log: "Suspicious link from {name} removed. 10 minute timeout, logged in #mod-log.",
        },
        remindersScene: {
          intro: "Use /remind to schedule a message for the server.",
          command: "/remind",
          args: "when: 20:00 text: Game night",
          set: "Reminder set for 20:00. I will ping @Game nights in #events.",
          time: "Today at 20:00",
          mention: "@Game nights",
          ping: "Game night starts now. Join the voice channel!",
        },
      },
      audienceTitle: "Who a custom Discord bot is for",
      audience: [
        "Community owners who sell access, roles or digital products on their Discord server.",
        "Products that want their features available inside Discord, next to their website.",
        "Servers that need automation tied to a website, a database or payments.",
      ],
      buildsTitle: "What I build in Discord bots",
      builds: [
        {
          title: "Slash commands and interactive messages",
          text:
            "Commands with buttons, menus and messages built with Discord's Components V2, like /buy, /purchases and /subscriptions in the quickpay bot.",
        },
        {
          title: "Paid roles and subscriptions",
          text:
            "Permanent or time-limited roles and monthly or yearly role subscriptions, paid through Stripe on the seller's own account.",
        },
        {
          title: "Automatic delivery",
          text:
            "After payment the bot grants the role, sends a direct message with the product, code or note, and adds receipt and invoice buttons.",
        },
        {
          title: "Role safety checks",
          text:
            "Before granting a role the bot refuses @everyone, managed roles, roles with staff permissions and roles above its own.",
        },
        {
          title: "Backend-driven design",
          text:
            "The bot holds no payment keys or database credentials. Every decision is made by the web backend over an authenticated API.",
        },
        {
          title: "Sign in with Discord",
          text: "Websites and dashboards where users log in with their Discord account, as in quickshop and quickpay.",
        },
      ],
      included: [
        "Bot built with discord.js, with slash commands registered",
        "Connection to your backend over an authenticated API",
        "Retries with backoff for failed deliveries",
        "Docker image with a health check for hosting",
        "Automated tests for the delivery logic",
        "Fixes and new commands after launch on request",
      ],
      proofNotes: {
        quickpay:
          "Discord bot that lists a server's products, hands buyers a Stripe checkout, grants roles after payment and removes them after refunds or disputes.",
        quickshop:
          "Store platform where sellers sign in with Discord. Its Minecraft plugin delivers purchases the same way the bot does: it polls the backend and confirms each order once.",
      },
      faq: [
        {
          q: "Can the bot take payments?",
          a:
            "Yes, through Stripe. A slash command gives the buyer a checkout link, Stripe confirms the payment to the backend, and the bot delivers the role or product. The money goes to the seller's Stripe account.",
        },
        {
          q: "Where does the bot run?",
          a:
            "On any server that runs Node.js or Docker. The quickpay bot ships with a Dockerfile and a health check and can also run on Pterodactyl panels.",
        },
        {
          q: "Does the bot need administrator permissions?",
          a:
            "No, only the permissions its job requires. For role sales it checks every role before granting it and refuses roles with staff permissions or roles above its own.",
        },
        {
          q: "What affects the cost and time?",
          a:
            "The number of commands, whether payments are involved, the backend and database the bot needs, any dashboard for server owners, and how the bot will be hosted.",
        },
      ],
    },
    pl: {
      path: "/pl/uslugi/boty-discord",
      title: "Boty Discord",
      summary:
        "Boty Discord z komendami slash, które sprzedają role i produkty przez Stripe i dostarczają je automatycznie po płatności.",
      metaTitle: "Boty Discord na zamówienie",
      description:
        "Boty Discord na zamówienie w discord.js: komendy slash, płatne role i subskrypcje ról przez Stripe, automatyczne dostarczanie i backend wspólny z twoją stroną.",
      serviceType: "Tworzenie botów Discord",
      eyebrow: "Boty Discord",
      heading: ["Boty Discord na zamówienie,", "połączone z twoim produktem."],
      lead:
        "Wpisujesz /buy, wybierasz produkt, płacisz przez Stripe, a chwilę później masz rolę. Buduję boty, które sprzedają, dostarczają i działają razem z backendem twojej strony. Jednym z nich jest bot quickpay, który zbudowałem i utrzymuję.",
      need: "Sprzedaż ról albo dostępu na Discordzie",
      pitch: "Bot z komendami slash, który sprzedaje przez Stripe, nadaje role po płatności i odbiera je po zwrocie.",
      points: [
        "Komendy slash i przyciski",
        "Płatne role i subskrypcje ról",
        "Kody i wiadomości wysyłane prywatnie",
        "Backend wspólny z twoją stroną",
      ],
      showcase: {
        title: "Poprowadź przykładowy serwer społeczności z jednym botem",
        description:
          "Wybierz scenariusz: role do samodzielnego wyboru, zgłoszenie do moderatorów, filtr spamu łapiący link albo zaplanowane przypomnienie o wydarzeniu. To typowe zadania bota dla społeczności.",
        note: "Przykładowy serwer, użytkownicy i wiadomości.",
        scenesLabel: "Scenariusze bota",
        scenes: [
          { id: "roles", label: "Role", channel: "role" },
          {
            id: "tickets",
            label: "Zgłoszenia",
            channel: "pomoc",
            trigger: { command: "/ticket", hint: "Otwórz prywatne zgłoszenie", text: "/ticket temat: nie widzę kanału wydarzeń" },
          },
          {
            id: "moderation",
            label: "Moderacja",
            channel: "ogólny",
            trigger: { label: "Test", hint: "Świeżo założone konto wrzuca spamerski link", text: "Wyślij testowy spam" },
          },
          {
            id: "reminders",
            label: "Przypomnienia",
            channel: "wydarzenia",
            trigger: { command: "/remind", hint: "Zaplanuj wiadomość na serwerze", text: "/remind kiedy: 20:00 treść: Wieczór gier" },
          },
        ],
        server: "Przykładowa społeczność",
        channels: ["witamy", "role", "ogólny", "pomoc", "wydarzenia", "mod-log"],
        bot: "Helper",
        app: "APP",
        user: "ty",
        mod: "mod_ania",
        members: ["ola", "kuba"],
        online: "Dostępni",
        moderators: "Moderatorzy",
        typing: "{name} pisze",
        send: "Wyślij",
        used: "użył(a)",
        placeholder: "Napisz na #{channel}",
        rolesScene: {
          title: "Wybierz swoje role",
          text: "Kliknij przycisk, żeby dostawać powiadomienia o tym, co cię interesuje. Kliknij ponownie, żeby zdjąć rolę.",
          options: ["Wydarzenia", "Wieczory gier", "Programowanie"],
          added: "Masz teraz rolę {role}.",
          removed: "Zdjęto rolę {role}.",
          only: "Widzisz to tylko ty",
        },
        ticketsScene: {
          intro: "Potrzebujesz pomocy? Użyj /ticket i opisz problem. Otworzy się prywatny kanał dla ciebie i moderatorów.",
          command: "/ticket",
          args: "temat: nie widzę kanału wydarzeń",
          openedTitle: "Zgłoszenie #0042 otwarte",
          openedText: "Utworzono prywatny kanał #ticket-0042. Moderator odpisze właśnie tam.",
          claim: "Przejmij",
          close: "Zamknij zgłoszenie",
          claimedNote: "Przejęła zgłoszenie",
          claimed: "Cześć! Dodałam ci rolę Wydarzenia, kanał powinien być już widoczny.",
          closed: "Zgłoszenie zamknięte. Zapis rozmowy trafił na #ticket-log.",
          channel: "ticket-0042",
        },
        moderationScene: {
          intro: "Filtr spamu działa: linki od nowych kont i masowe oznaczenia są usuwane.",
          spammer: "nowy_user_93",
          spam: "darmowe nitro, odbierz tutaj: sample-link.example",
          removed: "Wiadomość usunięta przez Helpera",
          logTitle: "Usunięto spam",
          log: "Usunięto podejrzany link od {name}. Wyciszenie na 10 minut, wpis na #mod-log.",
        },
        remindersScene: {
          intro: "Użyj /remind, żeby zaplanować wiadomość na serwerze.",
          command: "/remind",
          args: "kiedy: 20:00 treść: Wieczór gier",
          set: "Przypomnienie ustawione na 20:00. Oznaczę @Wieczory gier na #wydarzenia.",
          time: "Dziś o 20:00",
          mention: "@Wieczory gier",
          ping: "Wieczór gier właśnie się zaczyna. Wpadajcie na kanał głosowy!",
        },
      },
      audienceTitle: "Dla kogo jest bot Discord na zamówienie",
      audience: [
        "Dla właścicieli społeczności, którzy sprzedają dostęp, role albo produkty cyfrowe na swoim serwerze Discord.",
        "Dla produktów, które chcą udostępnić swoje funkcje w Discordzie, obok strony internetowej.",
        "Dla serwerów, które potrzebują automatyzacji powiązanej ze stroną, bazą danych lub płatnościami.",
      ],
      buildsTitle: "Co buduję w botach Discord",
      builds: [
        {
          title: "Komendy slash i interaktywne wiadomości",
          text:
            "Komendy z przyciskami, menu i wiadomościami w Components V2 Discorda, jak /buy, /purchases i /subscriptions w bocie quickpay.",
        },
        {
          title: "Płatne role i subskrypcje",
          text:
            "Role na stałe lub na określony czas oraz miesięczne i roczne subskrypcje ról, opłacane przez Stripe na własnym koncie sprzedawcy.",
        },
        {
          title: "Automatyczne dostarczanie",
          text:
            "Po płatności bot nadaje rolę, wysyła wiadomość prywatną z produktem, kodem lub notatką i dodaje przyciski z potwierdzeniem i fakturą.",
        },
        {
          title: "Kontrola bezpieczeństwa ról",
          text:
            "Przed nadaniem roli bot odrzuca @everyone, role zarządzane przez integracje, role z uprawnieniami administracyjnymi lub moderatorskimi i role wyższe niż jego własna.",
        },
        {
          title: "Logika po stronie backendu",
          text:
            "Bot nie przechowuje kluczy płatności ani danych dostępowych do bazy. Każdą decyzję podejmuje backend strony przez uwierzytelnione API.",
        },
        {
          title: "Logowanie przez Discord",
          text: "Strony i panele, do których użytkownicy logują się kontem Discord, jak w quickshop i quickpay.",
        },
      ],
      included: [
        "Bot w discord.js z zarejestrowanymi komendami slash",
        "Połączenie z twoim backendem przez uwierzytelnione API",
        "Ponawianie nieudanych dostarczeń z rosnącym odstępem",
        "Obraz Docker ze sprawdzaniem stanu do hostingu",
        "Testy automatyczne logiki dostarczania",
        "Poprawki i nowe komendy po uruchomieniu na zlecenie",
      ],
      proofNotes: {
        quickpay:
          "Bot Discord, który pokazuje produkty serwera, daje kupującemu link do płatności Stripe, nadaje role po płatności i odbiera je po zwrocie lub sporze.",
        quickshop:
          "Platforma sklepów, do której sprzedawcy logują się przez Discord. Jej plugin Minecraft dostarcza zakupy tak samo jak bot: odpytuje backend i potwierdza każde zamówienie raz.",
      },
      faq: [
        {
          q: "Czy bot może przyjmować płatności?",
          a:
            "Tak, przez Stripe. Komenda slash daje kupującemu link do płatności, Stripe potwierdza ją backendowi, a bot dostarcza rolę lub produkt. Pieniądze trafiają na konto Stripe sprzedawcy.",
        },
        {
          q: "Gdzie działa bot?",
          a:
            "Na każdym serwerze z Node.js lub Dockerem. Bot quickpay ma gotowy Dockerfile ze sprawdzaniem stanu i może działać też na panelach Pterodactyl.",
        },
        {
          q: "Czy bot potrzebuje uprawnień administratora?",
          a:
            "Nie, tylko tych, których wymaga jego zadanie. Przy sprzedaży ról sprawdza każdą rolę przed nadaniem i odrzuca role z uprawnieniami administracyjnymi lub moderatorskimi oraz role wyższe niż jego własna.",
        },
        {
          q: "Od czego zależy koszt i czas realizacji?",
          a:
            "Od liczby komend, tego, czy w grę wchodzą płatności, backendu i bazy danych, których potrzebuje bot, ewentualnego panelu dla właścicieli serwerów i sposobu hostingu.",
        },
      ],
    },
  },
];

export const SERVICES_HUB = {
  en: {
    path: "/services",
    metaTitle: "Next.js and React development services",
    description:
      "Websites, web apps, online stores, Stripe payments, iOS and Android apps and Discord bots by xKotelek, each with a live demo and real projects.",
    eyebrow: "Services",
    heading: ["Next.js and React", "development services."],
    lead:
      "I build websites, web applications, online stores and Stripe payment flows in Next.js and React, native mobile apps for iOS and Android, and Discord bots that sell and deliver. Every service page has a live demo you can click through and links to projects running in production.",
    servicesEyebrow: "Services",
    servicesTitle: "Every service, side by side",
    servicesDescription: "Each page has a live demo, what I build, what is included and the projects that show it.",
    processEyebrow: "Process",
    processTitle: "How working together looks",
    processDescription: "The same steps apply to a small website and to a larger app.",
    steps: [
      {
        title: "Brief",
        text:
          "You describe what you need: the goal, who it is for and what already exists. A few sentences through the contact form or by email are enough to start.",
      },
      {
        title: "Scope and quote",
        text:
          "I turn the brief into a written scope: pages or features, integrations and what is left out. The quote is based on that scope, so we both know what it covers.",
      },
      {
        title: "Build with previews",
        text:
          "I build in stages and share preview links along the way, so you can check the real site or app on your phone and computer and comment early.",
      },
      {
        title: "Launch",
        text:
          "When the scope is done and approved, the project goes live on your domain, in the App Store and Google Play or on your Discord server, with the technical SEO basics in place where they apply.",
      },
      {
        title: "Support",
        text:
          "After launch I handle fixes, changes and new features on request, priced the same way: a short scope, then the work.",
      },
    ],
    techEyebrow: "Stack",
    techTitle: "Technologies I work with",
    techDescription: "Chosen per project. These are the tools behind the live work shown on this site.",
    techGroups: [
      { title: "Web", items: ["nextjs", "react", "javascript", "tailwind", "threejs"] },
      {
        title: "Backend and data",
        items: ["nodejs", "postgresql", "prisma", "stripe", "cloudflare", "vercel", "docker"],
      },
      { title: "Apps and bots", items: ["swift", "swiftui", "kotlin", "ios", "android", "discordjs", "java"] },
    ],
    finder: {
      eyebrow: "Start here",
      title: "What are you building?",
      description:
        "Pick the closest match. Each answer leads to a page with a live demo and the real projects behind it.",
      label: "What you need",
      open: "See how I build it",
    },
  },
  pl: {
    path: "/pl/uslugi",
    metaTitle: "Usługi programistyczne dla firm: Next.js i React",
    description:
      "Strony internetowe, aplikacje webowe, sklepy, płatności Stripe, aplikacje na iOS i Androida oraz boty Discord. Każda usługa z demo na żywo i projektami.",
    eyebrow: "Usługi",
    heading: ["Usługi programistyczne", "w Next.js i React."],
    lead:
      "Tworzę strony internetowe, aplikacje webowe, sklepy internetowe i płatności Stripe w Next.js i React, natywne aplikacje mobilne na iOS i Androida oraz boty Discord, które sprzedają i dostarczają. Na stronie każdej usługi jest demo na żywo do przeklikania i linki do projektów, które działają na produkcji.",
    servicesEyebrow: "Usługi",
    servicesTitle: "Wszystkie usługi obok siebie",
    servicesDescription:
      "Na każdej stronie jest demo na żywo, opis tego, co buduję, zakres usługi i projekty, które to pokazują.",
    processEyebrow: "Współpraca",
    processTitle: "Jak wygląda współpraca",
    processDescription: "Te same kroki obowiązują przy małej stronie i przy większej aplikacji.",
    steps: [
      {
        title: "Brief",
        text:
          "Opisujesz, czego potrzebujesz: cel, dla kogo to jest i co już istnieje. Na start wystarczy kilka zdań przez formularz kontaktowy albo e-mail.",
      },
      {
        title: "Zakres i wycena",
        text:
          "Zamieniam brief w pisemny zakres: podstrony lub funkcje, integracje i to, czego projekt nie obejmuje. Wycena opiera się na tym zakresie, więc obie strony wiedzą, co zawiera.",
      },
      {
        title: "Realizacja z podglądem",
        text:
          "Buduję etapami i udostępniam linki do podglądu, więc możesz sprawdzić prawdziwą stronę lub aplikację na telefonie i komputerze i zgłaszać uwagi na bieżąco.",
      },
      {
        title: "Uruchomienie",
        text:
          "Gdy zakres jest gotowy i zaakceptowany, projekt startuje na twojej domenie, w App Store i Google Play albo na twoim serwerze Discord, z podstawami technicznego SEO tam, gdzie mają zastosowanie.",
      },
      {
        title: "Wsparcie",
        text:
          "Po uruchomieniu zajmuję się poprawkami, zmianami i nowymi funkcjami na zlecenie, wycenianymi tak samo: krótki zakres, potem praca.",
      },
    ],
    techEyebrow: "Technologie",
    techTitle: "Technologie, z których korzystam",
    techDescription: "Dobierane do projektu. Na tych narzędziach działają projekty pokazane na tej stronie.",
    techGroups: [
      { title: "Web", items: ["nextjs", "react", "javascript", "tailwind", "threejs"] },
      {
        title: "Backend i dane",
        items: ["nodejs", "postgresql", "prisma", "stripe", "cloudflare", "vercel", "docker"],
      },
      { title: "Aplikacje i boty", items: ["swift", "swiftui", "kotlin", "ios", "android", "discordjs", "java"] },
    ],
    finder: {
      eyebrow: "Zacznij tutaj",
      title: "Co budujesz?",
      description:
        "Wybierz to, co pasuje najbardziej. Każda odpowiedź prowadzi do strony z demo na żywo i prawdziwymi projektami.",
      label: "Czego potrzebujesz",
      open: "Zobacz, jak to buduję",
    },
  },
};

export const SERVICE_UI = {
  en: {
    home: "Home",
    services: "Services",
    breadcrumb: "Breadcrumb",
    contact: "/contact",
    start: "Start a project",
    seeWork: "See the projects",
    seeServices: "See the services",
    learnMore: "Read more",
    audienceEyebrow: "Who it is for",
    buildsEyebrow: "What I build",
    includedEyebrow: "Included",
    includedTitle: "What is included",
    techEyebrow: "Stack",
    techTitle: "Technologies",
    techDescription: "The tools behind the projects below.",
    proofEyebrow: "Projects",
    proofTitle: "Live projects with this work",
    proofDescription: "Each one has a case study with more detail and a link to the live product.",
    faqEyebrow: "FAQ",
    faqTitle: "Frequently asked questions",
    otherEyebrow: "More",
    otherTitle: "Other services",
    product: "Own product",
    client: "Client project",
    caseStudy: (name) => `${name} case study`,
    visit: (domain) => `Visit ${domain}`,
    english: "",
    demo: {
      eyebrow: "Live demo",
      cta: "Try the live demo",
      sample: "Sample data",
      pause: "Pause",
      play: "Play",
      replay: "Start over",
    },
  },
  pl: {
    home: "Start",
    services: "Usługi",
    breadcrumb: "Ścieżka nawigacji",
    contact: "/pl/kontakt",
    start: "Porozmawiajmy o projekcie",
    seeWork: "Zobacz projekty",
    seeServices: "Zobacz usługi",
    learnMore: "Więcej",
    audienceEyebrow: "Dla kogo",
    buildsEyebrow: "Co buduję",
    includedEyebrow: "W zakresie",
    includedTitle: "Co obejmuje usługa",
    techEyebrow: "Technologie",
    techTitle: "Technologie",
    techDescription: "Narzędzia, na których działają projekty poniżej.",
    proofEyebrow: "Projekty",
    proofTitle: "Działające projekty z tą pracą",
    proofDescription: "Każdy ma opis projektu z większą liczbą szczegółów i link do działającej wersji.",
    faqEyebrow: "FAQ",
    faqTitle: "Najczęstsze pytania",
    otherEyebrow: "Więcej",
    otherTitle: "Pozostałe usługi",
    product: "Własny produkt",
    client: "Projekt dla klienta",
    caseStudy: (name) => `Opis projektu ${name}`,
    visit: (domain) => `Odwiedź ${domain}`,
    english: "po angielsku",
    demo: {
      eyebrow: "Demo na żywo",
      cta: "Wypróbuj demo",
      sample: "Dane przykładowe",
      pause: "Pauza",
      play: "Odtwórz",
      replay: "Od nowa",
    },
  },
};

export const SHOT_ALT_PL = {
  "solidlayer-0": "Strona główna SolidLayer z interaktywnym modelem łodzi 3D",
  "solidlayer-5": "Katalog gotowych projektów na stronie SolidLayer",
  "solidlayer-6": "Formularz przesyłania plików modeli 3D na stronie SolidLayer",
  "kampery-1": "Flota Kampery J&J z cenami sezonowymi",
  "quickshop-0": "Strona główna quickshop z podglądem działającego sklepu",
  "quickshop-1": "Przykładowy sklep zbudowany w quickshop z motywem Aurora",
  "quickshop-2": "Siatka produktów w przykładowym sklepie quickshop z cenami i koszykiem",
  "quickpay-0": "Strona główna quickpay z podglądem sklepu na Discordzie i płatności",
  "quickpay-1": "Sklep na Discordzie, w którym kupujący wybiera produkt i płaci bez wychodzenia z serwera",
  "quickpay-2": "Przycisk płatności quickpay osadzony na stronie internetowej",
  "quickpay-3": "Hostowana strona produktu z linkiem do płatności i kodem QR",
  "mbio-0": "Profil @xKotelek w mbio z muzyką, linkami i licznikiem wyświetleń",
  "kakobuy-0": "Strona główna Kakobuy Spreadsheet",
  "kakobuy-1": "Błyskawiczna wyszukiwarka z wynikami i cenami na żywo",
  "kakobuy-app-0": "Ekran główny Kakobuy App z popularnymi produktami",
  "oopbuy-app-0": "Ekran odkrywania w Oopbuy App",
};

export const segmentOf = (path) => path.split("/").pop();

export function serviceBySegment(lang, segment) {
  return SERVICES.find((s) => segmentOf(s[lang].path) === segment) ?? null;
}
