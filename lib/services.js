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
        title: "Resize a sample site from phone to desktop",
        description:
          "One codebase, three screens. Switch the device to watch the layout rearrange, scroll inside the frame or jump straight to a section.",
        note: "A generic sample page. The real sites I built are linked further down.",
        devicesLabel: "Preview size",
        devices: { phone: "Phone", tablet: "Tablet", desktop: "Desktop" },
        viewport: "Viewport",
        previewLabel: "Sample website preview",
        sectionsLabel: "Jump to a section",
        sections: [
          { id: "hero", label: "Hero" },
          { id: "offer", label: "Offer" },
          { id: "catalog", label: "Catalog" },
          { id: "form", label: "Enquiry form" },
          { id: "footer", label: "Contact" },
        ],
        site: {
          url: "your-company.com",
          brand: "Your company",
          nav: ["Offer", "Catalog", "Contact"],
          cta: "Get a quote",
          heroTitle: "Your offer, clear in one screen.",
          heroText:
            "Pages that answer customer questions, a catalog you edit yourself and a form that lands in your inbox.",
          heroPrimary: "Send an enquiry",
          heroSecondary: "See the catalog",
          offerTitle: "What we do",
          offers: [
            { title: "Design", text: "From an idea to a ready plan." },
            { title: "Production", text: "Made in your size and colour." },
            { title: "Delivery", text: "Shipped or picked up." },
          ],
          catalogTitle: "Catalog",
          products: ["Model A", "Model B", "Model C"],
          optionsLabel: "Finish",
          options: ["Matte", "Gloss"],
          formTitle: "Ask for a quote",
          formText: "Describe what you need and attach a file. A confirmation email arrives right away.",
          fields: ["Name", "Email", "What do you need?"],
          upload: "Attach a file",
          send: "Send",
          footer: "Phone · Email · Opening hours",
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
        title: "Zmień rozmiar przykładowej strony z telefonu na komputer",
        description:
          "Jeden kod, trzy ekrany. Przełącz urządzenie i zobacz, jak układ się przestawia, przewiń zawartość ramki albo przejdź od razu do sekcji.",
        note: "Przykładowa, ogólna strona. Prawdziwe strony, które zbudowałem, znajdziesz niżej.",
        devicesLabel: "Rozmiar podglądu",
        devices: { phone: "Telefon", tablet: "Tablet", desktop: "Komputer" },
        viewport: "Szerokość",
        previewLabel: "Podgląd przykładowej strony",
        sectionsLabel: "Przejdź do sekcji",
        sections: [
          { id: "hero", label: "Początek" },
          { id: "offer", label: "Oferta" },
          { id: "catalog", label: "Katalog" },
          { id: "form", label: "Formularz" },
          { id: "footer", label: "Kontakt" },
        ],
        site: {
          url: "twoja-firma.pl",
          brand: "Twoja firma",
          nav: ["Oferta", "Katalog", "Kontakt"],
          cta: "Wycena",
          heroTitle: "Twoja oferta, jasna na jednym ekranie.",
          heroText:
            "Podstrony, które odpowiadają na pytania klientów, katalog, który edytujesz sam, i formularz, który trafia do twojej skrzynki.",
          heroPrimary: "Wyślij zapytanie",
          heroSecondary: "Zobacz katalog",
          offerTitle: "Co robimy",
          offers: [
            { title: "Projekt", text: "Od pomysłu do gotowego planu." },
            { title: "Produkcja", text: "W twoim rozmiarze i kolorze." },
            { title: "Dostawa", text: "Wysyłka albo odbiór." },
          ],
          catalogTitle: "Katalog",
          products: ["Model A", "Model B", "Model C"],
          optionsLabel: "Wykończenie",
          options: ["Mat", "Połysk"],
          formTitle: "Poproś o wycenę",
          formText: "Opisz, czego potrzebujesz, i dołącz plik. Potwierdzenie przyjdzie od razu na e-mail.",
          fields: ["Imię", "E-mail", "Czego potrzebujesz?"],
          upload: "Dołącz plik",
          send: "Wyślij",
          footer: "Telefon · E-mail · Godziny otwarcia",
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
        title: "A dashboard that updates while you watch",
        description:
          "Orders, webhooks and team invites stream into a sample workspace. Every change travels from the interface through the API to the database, as in the dashboards of my own products.",
        note: "All emails, orders and numbers here are generated sample data.",
        workspace: "Sample workspace",
        live: "Live",
        tabsLabel: "Dashboard sections",
        tabs: ["Overview", "Orders", "Team"],
        stats: ["Orders", "Active plans", "Webhooks sent"],
        chart: "Orders per hour",
        feed: "Activity",
        events: {
          order: "Order {id} paid",
          webhook: "Webhook delivered, 200 OK",
          refund: "Order {id} refunded",
          plan: "Workspace moved to the Pro plan",
          invite: "Invite sent to {email}",
        },
        filtersLabel: "Filter orders",
        filters: ["All", "Paid", "Refunded"],
        columns: ["Order", "Customer", "Status", "Total"],
        status: { paid: "Paid", refunded: "Refunded" },
        currency: { prefix: "€", suffix: "", decimal: "." },
        teamTitle: "Members and roles",
        members: [
          { email: "owner@example.com", role: 0 },
          { email: "admin@example.com", role: 1 },
          { email: "member@example.com", role: 2 },
        ],
        roles: ["Owner", "Admin", "Member"],
        invite: "Invite",
        pending: "Invite pending",
        changeRole: "Change role",
        trace: ["UI", "API", "Database"],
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
          "Link-in-bio page maker: accounts with password reset, profile pages at /@username with their own social previews, avatar uploads and Spotify embeds.",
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
        title: "Panel, który aktualizuje się na twoich oczach",
        description:
          "Zamówienia, webhooki i zaproszenia do zespołu spływają do przykładowego panelu. Każda zmiana przechodzi z interfejsu przez API do bazy danych, tak jak w panelach moich produktów.",
        note: "Wszystkie adresy, zamówienia i liczby to wygenerowane dane przykładowe.",
        workspace: "Przykładowy panel",
        live: "Na żywo",
        tabsLabel: "Sekcje panelu",
        tabs: ["Przegląd", "Zamówienia", "Zespół"],
        stats: ["Zamówienia", "Aktywne plany", "Wysłane webhooki"],
        chart: "Zamówienia na godzinę",
        feed: "Aktywność",
        events: {
          order: "Zamówienie {id} opłacone",
          webhook: "Webhook dostarczony, 200 OK",
          refund: "Zwrot za zamówienie {id}",
          plan: "Panel przeszedł na plan Pro",
          invite: "Zaproszenie wysłane do {email}",
        },
        filtersLabel: "Filtruj zamówienia",
        filters: ["Wszystkie", "Opłacone", "Zwrócone"],
        columns: ["Zamówienie", "Klient", "Status", "Kwota"],
        status: { paid: "Opłacone", refunded: "Zwrot" },
        currency: { prefix: "", suffix: " zł", decimal: "," },
        teamTitle: "Członkowie i role",
        members: [
          { email: "owner@example.com", role: 0 },
          { email: "admin@example.com", role: 1 },
          { email: "member@example.com", role: 2 },
        ],
        roles: ["Właściciel", "Admin", "Członek"],
        invite: "Zaproś",
        pending: "Zaproszenie wysłane",
        changeRole: "Zmień rolę",
        trace: ["UI", "API", "Baza danych"],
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
          "Kreator stron typu link in bio: konta z resetem hasła, profile pod adresem /@nazwa z własnym podglądem przy udostępnianiu, przesyłanie awatarów i odtwarzacz Spotify.",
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
        title: "Follow one payment from checkout to delivery",
        description:
          "The flow behind quickshop and quickpay: a checkout on the seller's own Stripe account, a verified webhook, delivery, the platform fee and what a refund undoes. It plays on its own, or pick a step.",
        note: "A simplified flow with sample values. Code lines are shortened for reading.",
        label: "Stripe Connect, direct charges",
        diagramLabel: "Payment flow: buyer, Stripe Checkout, seller's Stripe account, your server, delivery",
        stepsLabel: "Payment steps",
        nodes: [
          { icon: "user", label: "Buyer", sub: "Card, BLIK, Apple Pay" },
          { icon: "card", label: "Checkout", sub: "Hosted or embedded" },
          { icon: "bank", label: "Seller", sub: "Connected account" },
          { icon: "webhook", label: "Server", sub: "Webhook endpoint" },
          { icon: "package", label: "Delivery", sub: "Role, code or item" },
        ],
        steps: [
          {
            title: "Checkout opens",
            text:
              "My server creates a Checkout Session directly on the seller's Stripe account, with the platform fee for their plan already set.",
            hops: [[0, 1]],
            code: [
              "stripe.checkout.sessions.create({",
              "  mode: \"payment\",",
              "  payment_intent_data: { application_fee_amount: fee },",
              "}, { stripeAccount: seller })",
            ],
          },
          {
            title: "Buyer pays",
            text:
              "Card, BLIK, Apple Pay or another method enabled on the account. The money lands on the seller's balance and the fee goes to the platform.",
            hops: [[0, 1], [1, 2]],
            code: ["PaymentIntent on acct_seller", "  status: \"succeeded\"", "  application_fee_amount: fee"],
          },
          {
            title: "Webhook verified",
            text:
              "One endpoint checks the signature against the platform and the Connect secret, then records the order once by its unique payment ID.",
            hops: [[2, 3]],
            code: [
              "event = stripe.webhooks.constructEvent(body, signature, secret)",
              "event.type: \"checkout.session.completed\"",
              "event.account: \"acct_seller\"",
              "order.create({ paymentIntentId })",
            ],
          },
          {
            title: "Delivered",
            text:
              "Only after the webhook does the order go out: a Discord role, a code from a pool or an item handed to the game server.",
            hops: [[3, 4]],
            code: ["if (order.paid && !order.held) deliver(order)", "  grant role, send code or queue the item"],
          },
          {
            title: "Refund or dispute",
            text:
              "A refund or a dispute puts the order on hold, so nothing is delivered for money that went back, and paid roles are removed.",
            hops: [[2, 1], [1, 0], [2, 3], [3, 4]],
            code: ["charge.refunded or charge.dispute.created", "order.held = true", "role removed, delivery skipped"],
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
        title: "Prześledź jedną płatność od checkoutu do dostarczenia",
        description:
          "Schemat, na którym działają quickshop i quickpay: checkout na własnym koncie Stripe sprzedawcy, zweryfikowany webhook, dostarczenie, prowizja platformy i to, co cofa zwrot. Odtwarza się sam, możesz też wybrać krok.",
        note: "Uproszczony schemat z przykładowymi wartościami. Linie kodu są skrócone dla czytelności.",
        label: "Stripe Connect, płatności bezpośrednie",
        diagramLabel:
          "Przepływ płatności: kupujący, Stripe Checkout, konto Stripe sprzedawcy, twój serwer, dostarczenie",
        stepsLabel: "Kroki płatności",
        nodes: [
          { icon: "user", label: "Kupujący", sub: "Karta, BLIK, Apple Pay" },
          { icon: "card", label: "Checkout", sub: "Na stronie Stripe lub osadzony" },
          { icon: "bank", label: "Sprzedawca", sub: "Podłączone konto" },
          { icon: "webhook", label: "Serwer", sub: "Endpoint webhooków" },
          { icon: "package", label: "Dostawa", sub: "Rola, kod lub przedmiot" },
        ],
        steps: [
          {
            title: "Otwarcie checkoutu",
            text:
              "Mój serwer tworzy sesję Checkout bezpośrednio na koncie Stripe sprzedawcy, z od razu ustawioną prowizją platformy dla jego planu.",
            hops: [[0, 1]],
            code: [
              "stripe.checkout.sessions.create({",
              "  mode: \"payment\",",
              "  payment_intent_data: { application_fee_amount: fee },",
              "}, { stripeAccount: seller })",
            ],
          },
          {
            title: "Kupujący płaci",
            text:
              "Karta, BLIK, Apple Pay albo inna metoda włączona na koncie. Pieniądze trafiają na saldo sprzedawcy, a prowizja do platformy.",
            hops: [[0, 1], [1, 2]],
            code: ["PaymentIntent on acct_seller", "  status: \"succeeded\"", "  application_fee_amount: fee"],
          },
          {
            title: "Weryfikacja webhooka",
            text:
              "Jeden endpoint sprawdza podpis kluczem platformy i kluczem Connect, a potem zapisuje zamówienie raz, po unikalnym identyfikatorze płatności.",
            hops: [[2, 3]],
            code: [
              "event = stripe.webhooks.constructEvent(body, signature, secret)",
              "event.type: \"checkout.session.completed\"",
              "event.account: \"acct_seller\"",
              "order.create({ paymentIntentId })",
            ],
          },
          {
            title: "Dostarczenie",
            text:
              "Zamówienie wychodzi dopiero po webhooku: rola na Discordzie, kod z puli albo przedmiot przekazany na serwer gry.",
            hops: [[3, 4]],
            code: ["if (order.paid && !order.held) deliver(order)", "  grant role, send code or queue the item"],
          },
          {
            title: "Zwrot lub spór",
            text:
              "Zwrot albo spór wstrzymuje zamówienie, więc nic nie zostaje dostarczone za pieniądze, które wróciły, a płatne role są odbierane.",
            hops: [[2, 1], [1, 0], [2, 3], [3, 4]],
            code: ["charge.refunded or charge.dispute.created", "order.held = true", "role removed, delivery skipped"],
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
        title: "Shop a sample store, from catalog to paid order",
        description:
          "Filter the catalog, pick options that change the price, apply a code and pay. The same parts run in quickshop stores, with Stripe confirming every order.",
        note: "Sample products and prices. No real payment is made.",
        store: "Sample store",
        stagesLabel: "Order progress",
        stages: ["Catalog", "Product", "Cart", "Checkout", "Order"],
        catalogTitle: "All products",
        filterLabel: "Filter by category",
        categories: ["All", "Home", "Desk", "Bags"],
        sortLabel: "Sort",
        sorts: ["Featured", "Price"],
        products: [
          { name: "Desk lamp", cat: 2, price: 39 },
          { name: "Ceramic mug", cat: 1, price: 14 },
          { name: "Notebook", cat: 2, price: 9 },
          { name: "Tote bag", cat: 3, price: 19 },
          { name: "Vase", cat: 1, price: 29 },
          { name: "Backpack", cat: 3, price: 49 },
        ],
        back: "Back",
        colourLabel: "Colour",
        colours: ["Violet", "Ocean", "Rose"],
        sizeLabel: "Size",
        sizes: ["S", "M", "L"],
        add: "Add to cart",
        cartTitle: "Cart",
        empty: "Your cart is empty. Pick something from the catalog.",
        less: "Remove one",
        more: "Add one",
        code: "SAMPLE10",
        apply: "Apply",
        applied: "Applied",
        subtotal: "Subtotal",
        discount: "Code SAMPLE10",
        total: "Total",
        checkout: "Go to checkout",
        checkoutTitle: "Checkout",
        checkoutText: "Stripe Checkout with the methods enabled on your account.",
        methodLabel: "Payment method",
        methods: ["Card", "BLIK", "Apple Pay"],
        pay: "Pay",
        paying: "Processing",
        doneTitle: "Paid. Order confirmed.",
        doneSteps: [
          "Stripe confirmed the payment with a webhook",
          "The order was saved once, with its payment ID",
          "A confirmation email went to the buyer",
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
        title: "Zrób zakupy w przykładowym sklepie, od katalogu do opłaconego zamówienia",
        description:
          "Przefiltruj katalog, wybierz opcje, które zmieniają cenę, dodaj kod i zapłać. Te same elementy działają w sklepach quickshop, gdzie każde zamówienie potwierdza Stripe.",
        note: "Przykładowe produkty i ceny. Żadna płatność nie jest wykonywana.",
        store: "Przykładowy sklep",
        stagesLabel: "Postęp zamówienia",
        stages: ["Katalog", "Produkt", "Koszyk", "Płatność", "Zamówienie"],
        catalogTitle: "Wszystkie produkty",
        filterLabel: "Filtruj według kategorii",
        categories: ["Wszystko", "Dom", "Biurko", "Torby"],
        sortLabel: "Sortowanie",
        sorts: ["Polecane", "Cena"],
        products: [
          { name: "Lampka biurkowa", cat: 2, price: 149 },
          { name: "Kubek ceramiczny", cat: 1, price: 59 },
          { name: "Notes", cat: 2, price: 35 },
          { name: "Torba", cat: 3, price: 79 },
          { name: "Wazon", cat: 1, price: 119 },
          { name: "Plecak", cat: 3, price: 199 },
        ],
        back: "Wróć",
        colourLabel: "Kolor",
        colours: ["Fiolet", "Ocean", "Róż"],
        sizeLabel: "Rozmiar",
        sizes: ["S", "M", "L"],
        add: "Dodaj do koszyka",
        cartTitle: "Koszyk",
        empty: "Koszyk jest pusty. Wybierz coś z katalogu.",
        less: "Usuń jedną sztukę",
        more: "Dodaj jedną sztukę",
        code: "RABAT10",
        apply: "Zastosuj",
        applied: "Dodany",
        subtotal: "Wartość produktów",
        discount: "Kod RABAT10",
        total: "Do zapłaty",
        checkout: "Przejdź do płatności",
        checkoutTitle: "Płatność",
        checkoutText: "Stripe Checkout z metodami włączonymi na twoim koncie.",
        methodLabel: "Metoda płatności",
        methods: ["Karta", "BLIK", "Apple Pay"],
        pay: "Zapłać",
        paying: "Przetwarzanie",
        doneTitle: "Opłacone. Zamówienie potwierdzone.",
        doneSteps: [
          "Stripe potwierdził płatność webhookiem",
          "Zamówienie zapisało się raz, z identyfikatorem płatności",
          "Kupujący dostał e-mail z potwierdzeniem",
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
        title: "Trace one request through the whole stack",
        description:
          "From a click in the browser to a saved record and the work that happens after the response. Let it play or step through it yourself.",
        note: "A simplified request. Code lines are shortened for reading.",
        label: "Request lifecycle",
        diagramLabel: "Request path: browser, API, cache, database, background job",
        stepsLabel: "Request steps",
        nodes: [
          { icon: "browser", label: "Browser", sub: "React, Next.js" },
          { icon: "api", label: "API", sub: "Route handler" },
          { icon: "cache", label: "Cache", sub: "Tags, time limits" },
          { icon: "database", label: "Database", sub: "PostgreSQL, Prisma" },
          { icon: "job", label: "Job", sub: "Cron, retries" },
        ],
        steps: [
          {
            title: "Click",
            text:
              "The form checks the input in the browser and sends one request. The button shows progress, so nobody clicks twice.",
            hops: [[0, 1]],
            code: ["await fetch(\"/api/orders\", {", "  method: \"POST\",", "  body: JSON.stringify(order),", "})"],
          },
          {
            title: "Validate",
            text:
              "The API checks the session, validates every field and applies a rate limit kept in Postgres, so it holds across serverless instances.",
            hops: [[0, 1]],
            code: [
              "const user = await requireUser(request)",
              "const data = parseOrder(await request.json())",
              "await rateLimit(\"orders\", ip)",
            ],
          },
          {
            title: "Cache",
            text:
              "Data that rarely changes, like exchange rates or theme lists, comes from a cache with a time limit or a tag that is cleared on change.",
            hops: [[1, 2]],
            code: ["const rates = await getRates()", "  cached for 1 hour", "revalidateTag(\"themes\")"],
          },
          {
            title: "Write",
            text: "The write is atomic: a conditional update makes sure two requests cannot claim the same record.",
            hops: [[1, 2], [2, 3]],
            code: [
              "const { count } = await prisma.order.updateMany({",
              "  where: { id, delivered: false },",
              "  data: { delivered: true },",
              "})",
              "if (count === 0) return conflict()",
            ],
          },
          {
            title: "Respond",
            text: "The API answers with JSON and the interface updates in place, without a full page reload.",
            hops: [[1, 0]],
            code: ["return Response.json({ id, status: \"paid\" }, { status: 201 })"],
          },
          {
            title: "After the response",
            text:
              "Slower work runs outside the request: signed webhooks with retries and backoff, emails and scheduled sync jobs.",
            hops: [[3, 4]],
            code: [
              "after(() => sendConfirmation(order))",
              "queueWebhook(order, { retries: true })",
              "cron: retry failed deliveries every 5 minutes",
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
        title: "Prześledź jedno żądanie przez cały stos",
        description:
          "Od kliknięcia w przeglądarce do zapisanego rekordu i pracy, która dzieje się już po odpowiedzi. Puść automatycznie albo przejdź krok po kroku.",
        note: "Uproszczone żądanie. Linie kodu są skrócone dla czytelności.",
        label: "Cykl życia żądania",
        diagramLabel: "Droga żądania: przeglądarka, API, cache, baza danych, zadanie w tle",
        stepsLabel: "Kroki żądania",
        nodes: [
          { icon: "browser", label: "Przeglądarka", sub: "React, Next.js" },
          { icon: "api", label: "API", sub: "Route handler" },
          { icon: "cache", label: "Cache", sub: "Tagi, czas ważności" },
          { icon: "database", label: "Baza", sub: "PostgreSQL, Prisma" },
          { icon: "job", label: "Zadanie", sub: "Cron, ponowienia" },
        ],
        steps: [
          {
            title: "Kliknięcie",
            text:
              "Formularz sprawdza dane w przeglądarce i wysyła jedno żądanie. Przycisk pokazuje postęp, więc nikt nie klika dwa razy.",
            hops: [[0, 1]],
            code: ["await fetch(\"/api/orders\", {", "  method: \"POST\",", "  body: JSON.stringify(order),", "})"],
          },
          {
            title: "Walidacja",
            text:
              "API sprawdza sesję, waliduje każde pole i nakłada limit zapytań trzymany w Postgresie, więc działa między instancjami serverless.",
            hops: [[0, 1]],
            code: [
              "const user = await requireUser(request)",
              "const data = parseOrder(await request.json())",
              "await rateLimit(\"orders\", ip)",
            ],
          },
          {
            title: "Cache",
            text:
              "Dane, które rzadko się zmieniają, jak kursy walut czy listy motywów, idą z cache z czasem ważności albo z tagiem czyszczonym przy zmianie.",
            hops: [[1, 2]],
            code: ["const rates = await getRates()", "  cached for 1 hour", "revalidateTag(\"themes\")"],
          },
          {
            title: "Zapis",
            text:
              "Zapis jest atomowy: warunkowa aktualizacja pilnuje, żeby dwa żądania nie przejęły tego samego rekordu.",
            hops: [[1, 2], [2, 3]],
            code: [
              "const { count } = await prisma.order.updateMany({",
              "  where: { id, delivered: false },",
              "  data: { delivered: true },",
              "})",
              "if (count === 0) return conflict()",
            ],
          },
          {
            title: "Odpowiedź",
            text: "API odpowiada JSON-em, a interfejs aktualizuje się w miejscu, bez przeładowania całej strony.",
            hops: [[1, 0]],
            code: ["return Response.json({ id, status: \"paid\" }, { status: 201 })"],
          },
          {
            title: "Po odpowiedzi",
            text:
              "Wolniejsza praca dzieje się poza żądaniem: podpisane webhooki z ponowieniami, e-maile i cykliczna synchronizacja.",
            hops: [[3, 4]],
            code: [
              "after(() => sendConfirmation(order))",
              "queueWebhook(order, { retries: true })",
              "cron: retry failed deliveries every 5 minutes",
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
          nav: ["Home", "Search", "Saved", "Tools"],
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
          nav: ["Start", "Szukaj", "Zapisane", "Narzędzia"],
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
        title: "Buy a role without leaving Discord",
        description:
          "Run the command, pick a product, pay with Stripe and watch the role appear in the member list. This is the flow of the quickpay bot, replayed with sample data.",
        note: "Sample server, products and prices. No real payment is made.",
        stepsLabel: "Purchase steps",
        steps: ["Command", "Product", "Payment", "Delivered"],
        server: "Sample server",
        channels: ["welcome", "general", "shop"],
        channel: "shop",
        bot: "Shop bot",
        app: "APP",
        user: "you",
        members: ["alex", "sam"],
        online: "Online",
        welcome: "Use /buy to see what is for sale on this server.",
        command: "/buy",
        commandHint: "Show the products for sale",
        used: "used",
        send: "Send",
        placeholder: "Message #shop",
        typing: "Shop bot is typing",
        menuTitle: "Shop",
        menuText: "Pick a product. The payment goes to the server owner's Stripe account.",
        products: [
          { name: "VIP role", detail: "30 days", price: "€5.00", role: "VIP", hue: 268 },
          { name: "Supporter role", detail: "Permanent", price: "€9.00", role: "Supporter", hue: 170 },
          { name: "Access key", detail: "Unique code from a pool", price: "€3.00" },
        ],
        buy: "Buy",
        readyText: "Your checkout for {name} is ready.",
        pay: "Pay with Stripe",
        sheetTitle: "Stripe Checkout",
        sheetPay: "Pay {price}",
        paying: "Processing",
        methodLabel: "Payment method",
        methods: ["Card", "BLIK", "Apple Pay"],
        grantedRole: "Payment confirmed. You now have the {role} role.",
        grantedKey: "Payment confirmed. Your key: {code}",
        receipt: "Receipt",
        invoice: "Invoice",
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
        title: "Kup rolę bez wychodzenia z Discorda",
        description:
          "Uruchom komendę, wybierz produkt, zapłać przez Stripe i zobacz, jak rola pojawia się na liście członków. Tak działa bot quickpay, tu odtworzony na przykładowych danych.",
        note: "Przykładowy serwer, produkty i ceny. Żadna płatność nie jest wykonywana.",
        stepsLabel: "Kroki zakupu",
        steps: ["Komenda", "Produkt", "Płatność", "Dostarczone"],
        server: "Przykładowy serwer",
        channels: ["powitania", "ogólny", "sklep"],
        channel: "sklep",
        bot: "Bot sklepu",
        app: "APP",
        user: "ty",
        members: ["alex", "sam"],
        online: "Dostępni",
        welcome: "Wpisz /buy, żeby zobaczyć, co można kupić na tym serwerze.",
        command: "/buy",
        commandHint: "Pokaż produkty na sprzedaż",
        used: "użył(a)",
        send: "Wyślij",
        placeholder: "Napisz na #sklep",
        typing: "Bot sklepu pisze",
        menuTitle: "Sklep",
        menuText: "Wybierz produkt. Płatność trafia na konto Stripe właściciela serwera.",
        products: [
          { name: "Rola VIP", detail: "30 dni", price: "19,00 zł", role: "VIP", hue: 268 },
          { name: "Rola Wspierający", detail: "Na stałe", price: "35,00 zł", role: "Wspierający", hue: 170 },
          { name: "Klucz dostępu", detail: "Unikalny kod z puli", price: "12,00 zł" },
        ],
        buy: "Kup",
        readyText: "Płatność za {name} jest gotowa.",
        pay: "Zapłać przez Stripe",
        sheetTitle: "Stripe Checkout",
        sheetPay: "Zapłać {price}",
        paying: "Przetwarzanie",
        methodLabel: "Metoda płatności",
        methods: ["Karta", "BLIK", "Apple Pay"],
        grantedRole: "Płatność potwierdzona. Masz teraz rolę {role}.",
        grantedKey: "Płatność potwierdzona. Twój klucz: {code}",
        receipt: "Potwierdzenie",
        invoice: "Faktura",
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
