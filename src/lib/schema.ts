import config from "@/config/config.json";
import social from "@/config/social.json";
import { localeMeta, ui, type Locale } from "@/i18n/ui";
import { absoluteUrl, localePath } from "@/lib/utils/url";

export type JsonLd = Record<string, unknown>;

export interface FaqItem {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

const homeUrl = absoluteUrl("/");
const websiteId = `${homeUrl}#website`;
const personId = `${homeUrl}#person`;
const organizationId = `${homeUrl}#organization`;

export const siteIdentity = {
  homeUrl,
  websiteId,
  personId,
  organizationId,
  name: config.site.title,
  author: config.metadata.meta_author,
  github:
    social.main.find((link) => link.name.toLowerCase() === "github")?.link ?? "",
};

export function personSchema(locale: Locale = "en"): JsonLd {
  const t = ui[locale];
  return {
    "@type": "Person",
    "@id": personId,
    name: siteIdentity.author,
    url: absoluteUrl(localePath("/about", locale)),
    image: absoluteUrl(
      locale === "de"
        ? config.metadata.author_avatar_de
        : config.metadata.author_avatar,
    ),
    sameAs: [siteIdentity.github].filter(Boolean),
    jobTitle: t.site.authorJobTitle,
    description: t.site.authorBio,
    knowsAbout: [...t.schema.knowsAbout],
    worksFor: { "@id": organizationId },
  };
}

export function organizationSchema(locale: Locale = "en"): JsonLd {
  return {
    "@type": "Organization",
    "@id": organizationId,
    name: siteIdentity.name,
    url: homeUrl,
    description: ui[locale].site.orgDescription,
    founder: { "@id": personId },
    sameAs: [siteIdentity.github].filter(Boolean),
  };
}

export function webSiteSchema(locale: Locale = "en"): JsonLd {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: homeUrl,
    name: siteIdentity.name,
    description: ui[locale].site.description,
    inLanguage: localeMeta[locale].htmlLang,
    publisher: { "@id": organizationId },
    author: { "@id": personId },
  };
}

export function webPageSchema(options: {
  type?: "WebPage" | "CollectionPage" | "ProfilePage" | "ContactPage" | "AboutPage";
  name: string;
  description: string;
  path: string;
  dateModified?: string | Date;
  image?: string;
  locale?: Locale;
}): JsonLd {
  const url = absoluteUrl(options.path);
  return {
    "@type": options.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: options.name,
    description: options.description,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    inLanguage: localeMeta[options.locale ?? "en"].htmlLang,
    dateModified: options.dateModified
      ? new Date(options.dateModified).toISOString()
      : undefined,
    primaryImageOfPage: options.image
      ? { "@type": "ImageObject", url: absoluteUrl(options.image) }
      : undefined,
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
  const last = items[items.length - 1];
  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(last?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: FaqItem[], path?: string): JsonLd {
  const url = path ? absoluteUrl(path) : homeUrl;
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function blogPostingSchema(
  post: {
    id: string;
    data: {
      title: string;
      description?: string;
      image?: string;
      date?: Date;
      updated?: Date;
      author?: string;
      categories?: string[];
      tags?: string[];
    };
    body?: string;
  },
  path: string,
  locale: Locale = "en",
): JsonLd {
  const { data } = post;
  const url = absoluteUrl(path);
  return {
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: data.title,
    description: data.description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    image: data.image ? absoluteUrl(data.image) : absoluteUrl(config.metadata.meta_image),
    datePublished: data.date ? new Date(data.date).toISOString() : undefined,
    dateModified: data.updated
      ? new Date(data.updated).toISOString()
      : data.date
        ? new Date(data.date).toISOString()
        : undefined,
    author: { "@id": personId },
    publisher: { "@id": organizationId },
    isPartOf: { "@id": websiteId },
    articleSection: data.categories?.[0],
    keywords: data.tags?.join(", "),
    inLanguage: localeMeta[locale].htmlLang,
    wordCount: post.body
      ? post.body.split(/\s+/).filter(Boolean).length
      : undefined,
  };
}

export function courseListSchema(
  courses: Array<{
    title: string;
    description: string;
    level: string;
    topics: string[];
  }>,
  path: string,
  locale: Locale = "en",
): JsonLd {
  const pageUrl = absoluteUrl(path);
  return {
    "@type": "ItemList",
    "@id": `${pageUrl}#courses`,
    name: ui[locale].schema.coursesName,
    itemListElement: courses.map((course, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Course",
        "@id": `${pageUrl}#${index + 1}`,
        name: course.title,
        description: course.description,
        url: `${pageUrl}#${index + 1}`,
        provider: { "@id": organizationId },
        educationalLevel: course.level,
        inLanguage: localeMeta[locale].htmlLang,
        about: course.topics.map((topic) => ({ "@type": "Thing", name: topic })),
      },
    })),
  };
}

export function serviceListSchema(
  services: Array<{
    title: string;
    description: string;
    tagline: string;
  }>,
  path: string,
  locale: Locale = "en",
): JsonLd {
  const pageUrl = absoluteUrl(path);
  return {
    "@type": "ItemList",
    "@id": `${pageUrl}#services`,
    name: ui[locale].schema.servicesName,
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        "@id": `${pageUrl}#service-${index + 1}`,
        name: service.title,
        description: service.description,
        serviceType: service.tagline,
        provider: { "@id": organizationId },
        areaServed: ui[locale].schema.areaServed,
        availableLanguage: [...ui[locale].schema.availableLanguage],
        url: `${pageUrl}#service-${index + 1}`,
      },
    })),
  };
}

export function professionalServiceSchema(
  path: string,
  locale: Locale = "en",
): JsonLd {
  return {
    "@type": "ProfessionalService",
    "@id": `${absoluteUrl(localePath("/services", locale))}#professional-service`,
    name: siteIdentity.name,
    description: ui[locale].site.professionalDescription,
    url: absoluteUrl(path),
    founder: { "@id": personId },
    parentOrganization: { "@id": organizationId },
    areaServed: ui[locale].schema.areaServed,
    availableLanguage: [...ui[locale].schema.availableLanguage],
    knowsAbout: [...ui[locale].schema.knowsAbout],
  };
}
