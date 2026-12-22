import { renderOgImage } from "../../opengraph-image";

export const dynamic = "force-static";

export function GET() {
  return renderOgImage({
    role: "Programista frontend i backend",
    line: "Strony, aplikacje webowe i płatności Stripe, od projektu do wdrożenia.",
  });
}
