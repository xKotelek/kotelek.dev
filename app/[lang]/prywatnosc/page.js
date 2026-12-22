import Link from "next/link";
import { PrivacySettingsButton } from "@/components/CookieConsent";
import { onlyIn } from "@/lib/i18n";
import { pageMetadata, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Polityka prywatności",
  description:
    "Jak kotelek.dev przetwarza dane: co wysyła formularz kontaktowy, opcjonalna analityka Vercel bez plików cookie po wyrażeniu zgody i hosting w Vercel.",
  path: "/pl/prywatnosc",
  lang: "pl",
});

export const generateStaticParams = onlyIn("pl");

const email = (
  <a href={`mailto:${SITE.email}`} className="link-underline text-fg">
    {SITE.email}
  </a>
);

const SECTIONS = [
  {
    id: "administrator",
    title: "Kto odpowiada za dane",
    body: [
      <p key="1">
        Stronę kotelek.dev prowadzę ja, xKotelek, programista frontend i backend. Jestem administratorem danych
        osobowych opisanych na tej stronie. We wszystkich sprawach dotyczących twoich danych napisz na {email}.
      </p>,
    ],
  },
  {
    id: "formularz",
    title: "Formularz kontaktowy i e-mail",
    body: [
      <p key="1">
        Gdy wysyłasz wiadomość przez{" "}
        <Link href="/pl/kontakt" className="link-underline text-fg">
          formularz kontaktowy
        </Link>
        , twoje imię, adres e-mail, temat i treść trafiają na serwer strony, który przesyła je do mnie e-mailem. W tej
        wiadomości są też data i godzina wysłania oraz twój adres IP. Na podany adres przychodzi e-mail z
        potwierdzeniem. Obie wiadomości wysyła dostawca poczty skonfigurowany dla tej strony.
      </p>,
      <p key="2">
        Żeby odsiać spam, formularz ma ukryte pole, którego ludzie nie wypełniają, i zapisuje moment otwarcia
        formularza. Serwer liczy też, ile wiadomości wysłano z danego adresu IP w ciągu 10 minut. Ten licznik jest
        przechowywany tylko w pamięci serwera, a nie w bazie danych.
      </p>,
      <p key="3">
        Używam tych danych wyłącznie po to, żeby przeczytać twoją wiadomość i na nią odpowiedzieć. Podstawą prawną
        jest podjęcie działań na twoje żądanie przed ewentualnym zawarciem umowy (art. 6 ust. 1 lit. b RODO) oraz mój
        prawnie uzasadniony interes, czyli odpowiadanie na wiadomości i ochrona przed spamem (art. 6 ust. 1 lit. f
        RODO). Wiadomości zostają w mojej skrzynce, dopóki są potrzebne do naszej rozmowy lub projektu, który z niej
        wyniknie, a w każdej chwili możesz poprosić o ich usunięcie. To samo dotyczy wiadomości wysłanych do mnie
        bezpośrednio e-mailem.
      </p>,
    ],
  },
  {
    id: "statystyki",
    title: "Statystyki odwiedzin",
    body: [
      <p key="1">
        Strona może korzystać z Vercel Web Analytics, żeby liczyć odsłony podstron. Narzędzie ładuje się dopiero
        wtedy, gdy wyrazisz na to zgodę w banerze. Jeśli odmówisz albo zignorujesz baner, nie ładuje się wcale.
        Vercel Web Analytics nie używa plików cookie.
      </p>,
      <p key="2">
        Twój wybór zapisuję w pamięci lokalnej przeglądarki (localStorage, klucz xk-consent), żeby baner nie
        wracał na każdej podstronie. Sama strona nie zapisuje plików cookie. Decyzję zmienisz w każdej chwili
        przyciskiem „Ustawienia prywatności” w stopce albo tym poniżej. Podstawą prawną jest twoja zgoda (art.
        6 ust. 1 lit. a RODO), a jej wycofanie nie wpływa na to, co zostało policzone wcześniej.
      </p>,
      <PrivacySettingsButton key="3" lang="pl" className="btn btn-secondary btn-sm mt-1 w-fit" />,
    ],
  },
  {
    id: "hosting",
    title: "Hosting",
    body: [
      <p key="1">
        Strona działa na serwerach Vercel. Gdy otwierasz podstronę, przeglądarka łączy się z serwerami Vercel, które
        jak każdy serwer WWW przetwarzają dane techniczne, takie jak adres IP i informacje o przeglądarce, żeby
        dostarczyć stronę i chronić usługę. Podstawą prawną jest mój prawnie uzasadniony interes w utrzymaniu
        działającej i bezpiecznej strony (art. 6 ust. 1 lit. f RODO).
      </p>,
    ],
  },
  {
    id: "zewnetrzne-uslugi",
    title: "Czcionki i inne serwisy",
    body: [
      <p key="1">
        Czcionki są serwowane bezpośrednio z kotelek.dev, więc przeglądarka nie łączy się z Google Fonts. Linki do
        GitHuba, Discorda, YouTube i stron projektów prowadzą do serwisów z własnymi zasadami prywatności. Nic z nich
        nie ładuje się, dopóki nie klikniesz.
      </p>,
    ],
  },
  {
    id: "prawa",
    title: "Twoje prawa",
    body: [
      <p key="1">
        Zgodnie z RODO możesz zażądać dostępu do swoich danych, ich sprostowania lub usunięcia, ograniczenia
        przetwarzania oraz kopii przekazanych mi danych, a także wnieść sprzeciw wobec przetwarzania opartego
        na prawnie uzasadnionym interesie. Napisz na {email}. Możesz też złożyć skargę do organu nadzorczego
        zajmującego się ochroną danych osobowych, na przykład w kraju, w którym mieszkasz.
      </p>,
    ],
  },
  {
    id: "zmiany",
    title: "Zmiany",
    body: [
      <p key="1">
        Jeśli strona zacznie przetwarzać dane inaczej, zaktualizuję ten opis. Ostatnia aktualizacja: 22 grudnia 2026.
      </p>,
    ],
  },
];

export default function PrivacyPagePl() {
  return (
    <>
      <section className="relative isolate overflow-hidden pb-12 pt-32 sm:pb-16 sm:pt-44">
        <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden="true" className="bg-glow-top pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]" />
        <div className="page-container">
          <p className="eyebrow enter" style={{ "--d": "50ms" }}>
            <span className="eyebrow-line" aria-hidden="true" />
            Prywatność
          </p>
          <h1 className="text-title mt-5 max-w-3xl pb-2">
            <span className="line-mask">
              <span className="text-gradient" style={{ "--d": "100ms" }}>
                Polityka prywatności
              </span>
            </span>
          </h1>
          <p className="text-lead enter mt-5 max-w-2xl" style={{ "--d": "160ms" }}>
            Co dzieje się z twoimi danymi na kotelek.dev. W skrócie: formularz kontaktowy wysyła mi e-mail, statystyki
            działają tylko za twoją zgodą, a strona nie zapisuje plików cookie.
          </p>
        </div>
      </section>

      <div className="page-container pb-24 sm:pb-32">
        <div className="enter max-w-3xl" style={{ "--d": "225ms" }}>
          {SECTIONS.map((section) => (
            <section
              key={section.id}
              aria-labelledby={section.id}
              className="flex flex-col gap-4 border-t border-line py-8 first:border-t-0 first:pt-0"
            >
              <h2 id={section.id} className="text-[22px] font-semibold tracking-[-0.025em] sm:text-2xl">
                {section.title}
              </h2>
              <div className="flex flex-col gap-4 text-[16px] leading-[1.75] text-muted">{section.body}</div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
