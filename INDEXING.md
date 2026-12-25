# kotelek.dev: SEO i indeksowanie

Stan techniczny, zgłoszenie strony do Google i Bing oraz kontrola po wdrożeniu. Kroki w panelach (DNS, Vercel, Search Console, Bing) wykonuje się ręcznie, w kolejności sekcji.

## 1. Stan techniczny

| Element | Stan |
|---|---|
| Domena kanoniczna | `https://www.kotelek.dev` |
| Przekierowanie bez www | `kotelek.dev` na `www.kotelek.dev`, status 308 |
| Przekierowania adresów | `/en` i `/en/...` na wersję bez `/en`, `/services/ios-apps` na `/services/mobile-apps`, `/pl/uslugi/aplikacje-ios` na `/pl/uslugi/aplikacje-mobilne`, status 308 |
| Sitemap | `https://www.kotelek.dev/sitemap.xml`, 44 adresy EN i PL z `xhtml:link`, bez `lastmod` |
| robots.txt | `https://www.kotelek.dev/robots.txt`, zablokowane tylko `/api/`, wskazuje sitemap |
| Język strony | `<html lang>` renderowany po stronie serwera |
| Canonical i hreflang | na każdej stronie z sitemapy: `en`, `pl`, `x-default` |
| JSON-LD, wszystkie strony | `Person`, `WebSite` |
| JSON-LD, projekty | `WebApplication` lub `CreativeWork`, `BreadcrumbList` |
| JSON-LD, usługi | `Service`, `FAQPage`, `BreadcrumbList` |
| JSON-LD, listy projektów | `CollectionPage` |
| Nieistniejące adresy | status 404 |

## 2. Poprawki przed zgłoszeniem

- [x] 1. `lib/seo.js`: pole `email` w `Person` bez prefiksu `mailto:`.
- [x] 2. `app/robots.js`: usunięte pole `host`.
- [x] 3. `app/sitemap.js`: usunięte `lastModified` z datą builda oraz `changeFrequency` i `priority`. Dane projektów i usług nie mają dat, więc sitemap nie podaje `lastmod`.
- [x] 4. `app/[lang]/layout.js`: meta tagi weryfikacji Google i Bing ze zmiennych `GOOGLE_SITE_VERIFICATION` i `BING_SITE_VERIFICATION`. Puste zmienne nie tworzą tagów. Obie są w `.env.example`.
- [x] 5. `app/[lang]/page.js`: tytuł strony głównej używa tej samej frazy co H1. EN: "Frontend & Backend Developer". PL: "Programista frontend i backend".

Poprawki są na branchu `seo/indexing`. Zanim zgłosisz adresy, wdróż je na produkcję i wykonaj test z sekcji 6.

## 3. Google Search Console

### Właściwość i weryfikacja

Zalecana właściwość typu Domena, bo obejmuje www, wersję bez www, http i https:

1. Wejdź na `https://search.google.com/search-console` i wybierz **Dodaj usługę**.
2. Wybierz **Domena** i wpisz `kotelek.dev`.
3. Skopiuj rekord TXT w postaci `google-site-verification=...`.
4. Dodaj w DNS rekord typu `TXT` o nazwie `@` z tą wartością.
5. Wróć do Search Console i kliknij **Zweryfikuj**. Jeśli się nie uda, poczekaj na propagację DNS i spróbuj ponownie.
6. Zostaw rekord w DNS na stałe. Google sprawdza go okresowo.

Alternatywa, właściwość typu Prefiks adresu URL:

1. Dodaj `https://www.kotelek.dev` i wybierz metodę **Tag HTML**.
2. Skopiuj samą wartość atrybutu `content`, bez całego tagu.
3. Ustaw ją w Vercel jako `GOOGLE_SITE_VERIFICATION` dla środowiska Production.
4. Wdróż stronę ponownie. Strony są generowane podczas builda, więc sama zmiana zmiennej nie wystarczy.
5. Kliknij **Zweryfikuj**.

### Mapa witryny

1. Otwórz **Mapy witryn**.
2. Prześlij `https://www.kotelek.dev/sitemap.xml`.
3. Oczekiwany wynik: status "Sukces" i 44 wykryte adresy.

Nie używaj pingowania sitemapy. Google wycofał ten mechanizm.

### Zgłaszanie adresów

1. Wklej adres z sekcji 5 w pasek **Inspekcja adresu URL**.
2. Kliknij **Poproś o zindeksowanie**.
3. Zachowaj kolejność od P1 do P4. Obowiązuje dzienny limit, zwykle około 10 adresów. Gdy Search Console zgłosi jego przekroczenie, kontynuuj następnego dnia.

### Raport Indeksowanie stron

Sprawdzaj go co 1 do 2 tygodni. Prawidłowe statusy, które nie wymagają działania:

- "Strona zawiera przekierowanie" dla `kotelek.dev` bez www, `/en/...`, `/services/ios-apps` i `/pl/uslugi/aplikacje-ios`.
- "Nie znaleziono (404)" lub wykluczenie przez `noindex` dla adresów, które nie istnieją.

Dane strukturalne można sprawdzić na `https://search.google.com/test/rich-results`, na przykład dla `https://www.kotelek.dev/pl/projekty/quickshop`.

## 4. Bing Webmaster Tools

Weryfikacja, jedna z dwóch metod:

- **Import z GSC**: wejdź na `https://www.bing.com/webmasters`, wybierz **Import** i zaznacz `kotelek.dev`. Wymaga zweryfikowanej właściwości w Search Console.
- **Meta tag**: dodaj `https://www.kotelek.dev`, skopiuj wartość `content` z tagu `msvalidate.01`, ustaw ją w Vercel jako `BING_SITE_VERIFICATION`, wdróż stronę ponownie i kliknij **Verify**.

Po weryfikacji:

1. **Sitemaps**: prześlij `https://www.kotelek.dev/sitemap.xml`. Po imporcie sprawdź, czy mapa już tam jest.
2. **URL Submission**: wklej adresy z sekcji 5, po jednym w linii, w granicach limitu pokazanego w panelu.
3. Opcjonalnie **IndexNow**: wymaga klucza w pliku tekstowym na stronie i wysyłania zmienionych adresów. Obecnie nie jest wdrożony.

## 5. Adresy do zgłoszenia

Dwa adresy spoza listy, `/privacy` i `/pl/prywatnosc`, wyszukiwarki znajdą w sitemapie.

### P1: strony główne i listy

```
https://www.kotelek.dev/
https://www.kotelek.dev/pl
https://www.kotelek.dev/projects
https://www.kotelek.dev/pl/projekty
https://www.kotelek.dev/services
https://www.kotelek.dev/pl/uslugi
```

### P2: produkty

```
https://www.kotelek.dev/projects/quickshop
https://www.kotelek.dev/pl/projekty/quickshop
https://www.kotelek.dev/projects/quickpay
https://www.kotelek.dev/pl/projekty/quickpay
https://www.kotelek.dev/projects/mbio
https://www.kotelek.dev/pl/projekty/mbio
```

### P3: usługi i kontakt

```
https://www.kotelek.dev/services/websites
https://www.kotelek.dev/services/web-applications
https://www.kotelek.dev/services/stripe-payments
https://www.kotelek.dev/services/ecommerce
https://www.kotelek.dev/services/frontend-backend
https://www.kotelek.dev/services/mobile-apps
https://www.kotelek.dev/services/discord-bots
https://www.kotelek.dev/pl/uslugi/strony-internetowe
https://www.kotelek.dev/pl/uslugi/aplikacje-webowe
https://www.kotelek.dev/pl/uslugi/platnosci-stripe
https://www.kotelek.dev/pl/uslugi/sklepy-internetowe
https://www.kotelek.dev/pl/uslugi/frontend-i-backend
https://www.kotelek.dev/pl/uslugi/aplikacje-mobilne
https://www.kotelek.dev/pl/uslugi/boty-discord
https://www.kotelek.dev/contact
https://www.kotelek.dev/pl/kontakt
```

### P4: pozostałe projekty

```
https://www.kotelek.dev/projects/solidlayer
https://www.kotelek.dev/pl/projekty/solidlayer
https://www.kotelek.dev/projects/kampery
https://www.kotelek.dev/pl/projekty/kampery
https://www.kotelek.dev/projects/kakobuy
https://www.kotelek.dev/pl/projekty/kakobuy
https://www.kotelek.dev/projects/oopbuy
https://www.kotelek.dev/pl/projekty/oopbuy
https://www.kotelek.dev/projects/acbuy
https://www.kotelek.dev/pl/projekty/acbuy
https://www.kotelek.dev/projects/kakobuy-app
https://www.kotelek.dev/pl/projekty/kakobuy-app
https://www.kotelek.dev/projects/oopbuy-app
https://www.kotelek.dev/pl/projekty/oopbuy-app
```

## 6. Test po wdrożeniu

Lokalnie, po `npm run build` i `npm start`, ustaw `BASE=http://localhost:3000`.

```bash
BASE=https://www.kotelek.dev

curl -s $BASE/robots.txt
curl -s $BASE/sitemap.xml | grep -c '<loc>'
curl -s $BASE/sitemap.xml | grep -c '<lastmod>'

for p in / /pl; do
  curl -s $BASE$p | grep -oE '<html[^>]*lang="[^"]*"|<link rel="(canonical|alternate)"[^>]*>|<title>[^<]*</title>'
done

curl -s $BASE/pl/projekty/quickshop | grep -oE '"@type":"(WebApplication|BreadcrumbList)"' | sort -u
curl -s $BASE/ | grep -oE '"email":"[^"]*"' | sort -u
curl -s $BASE/ | grep -oE '<meta name="(google-site-verification|msvalidate.01)"[^>]*>'

for p in /projects/nie-ma /pl/nie-ma; do
  curl -s -o /dev/null -w "$p %{http_code}\n" $BASE$p
done

curl -sI https://kotelek.dev/ | grep -iE '^(HTTP|location)'
```

Oczekiwane wyniki:

- robots.txt bez linii `Host`, z linią `Sitemap`.
- 44 wpisy `<loc>` i 0 wpisów `<lastmod>`.
- `/` ma `lang="en"`, `/pl` ma `lang="pl"`. Obie strony mają jeden canonical i trzy linki hreflang.
- Projekt quickshop ma `WebApplication` i `BreadcrumbList`.
- Email w JSON-LD to `contact@kotelek.dev`, bez `mailto:`.
- Meta tagi weryfikacji widać tylko wtedy, gdy zmienne były ustawione podczas builda.
- Oba nieistniejące adresy zwracają 404.
- `kotelek.dev` zwraca 308 i `location: https://www.kotelek.dev/`.

## 7. Kontrola

Po 1 do 2 tygodniach:

1. Wpisz `site:kotelek.dev` w Google i Bing. Wynik jest przybliżony, dokładny stan pokazują raporty w panelach.
2. Porównaj liczbę zindeksowanych adresów w raporcie **Indeksowanie stron** z 44 adresami w sitemapie.

Po 4 tygodniach bez wyników:

1. W Search Console sprawdź powody w raporcie **Indeksowanie stron**, status sitemapy i **Inspekcję adresu URL** dla adresów P1.
2. W Bing sprawdź **Site Explorer** i **URL Inspection**.
3. Popraw znaleziony problem i dopiero wtedy zgłoś adres ponownie.

## 8. Zmiany na stronie

- Zmiana sluga projektu lub usługi wymaga stałego przekierowania ze starego adresu, dla EN i PL. Dodaj je w `redirects()` w `next.config.mjs` z `permanent: true`. Next.js zwraca wtedy 308, które Google traktuje tak samo jak 301.
- Nowy projekt dodajesz do `lib/projects.js`, a jego case study EN i PL do `lib/case-studies.js`. Sitemap i hreflang aktualizują się same przy następnym wdrożeniu.
- Po dodaniu strony zgłoś nowe adresy EN i PL w Search Console i Bing. Oczekiwana liczba adresów w sitemapie wzrośnie.

## 9. Dodatkowo

### Podglądy linków

Serwisy trzymają stare podglądy w pamięci podręcznej. Po wdrożeniu odśwież `https://www.kotelek.dev`, `https://www.kotelek.dev/pl` i `https://www.kotelek.dev/pl/projekty`:

- LinkedIn: `https://www.linkedin.com/post-inspector/`
- Facebook: `https://developers.facebook.com/tools/debug/`, przycisk **Scrape Again**

### Linki do strony

- Profile GitHub, YouTube, Discord, LinkedIn, X i Instagram.
- Profil mbio oraz stopki quickshop, quickpay i mbio.
- Strony i aplikacje klientów, tylko za ich zgodą.

### Vercel Analytics

W projekcie w Vercel, w zakładce **Analytics**, sprawdź, czy Web Analytics jest włączone.

### Poczta z formularza

1. Wyślij testowe wiadomości z `/contact` i `/pl/kontakt`. Sprawdź, czy dochodzą obie wiadomości: do właściciela i potwierdzenie do nadawcy.
2. Sprawdź SPF i DKIM domeny `kotelek.dev` u dostawcy poczty.
3. Jeśli brakuje DMARC, dodaj rekord `TXT` o nazwie `_dmarc` i wartości `v=DMARC1; p=none; rua=mailto:contact@kotelek.dev`.

### HSTS preload

Nie zgłaszaj domeny na `hstspreload.org` bez przemyślenia. Zmianę trudno cofnąć i obejmuje wszystkie subdomeny.
