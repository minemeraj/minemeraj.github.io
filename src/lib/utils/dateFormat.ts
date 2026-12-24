import { format } from "date-fns";
import { de, enUS } from "date-fns/locale";
import type { Locale } from "@/i18n/ui";

const dateFormat = (
  date: Date | string,
  pattern: string = "dd MMM, yyyy",
  locale: Locale = "en",
): string => {
  const dateObj = new Date(date);
  const output = format(dateObj, pattern, {
    locale: locale === "de" ? de : enUS,
  });
  return output;
};

export default dateFormat;
