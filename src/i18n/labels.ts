import { humanize, slugify } from "@/lib/utils/textConverter";
import { ui, type Locale } from "./ui";

export const categoryLabel = (locale: Locale, value: string): string => {
  const labels = ui[locale].categoryLabels as Record<string, string>;
  const key = slugify(value);
  return labels[key] ?? humanize(value);
};

export const tagLabel = (locale: Locale, value: string): string => {
  const labels = ui[locale].tagLabels as Record<string, string>;
  const key = slugify(value);
  return labels[key] ?? humanize(value);
};
