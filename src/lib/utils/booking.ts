import config from "@/config/config.json";
import type { Locale } from "@/i18n/ui";
import { withBase } from "@/lib/utils/url";

/** First-party booking redirect with source and language for aggregate analytics. */
export const bookingUrl = (source: string, locale: Locale = "en"): string =>
  withBase(
    `${config.params.booking_url}?src=${encodeURIComponent(source)}&lang=${locale}`,
  );
