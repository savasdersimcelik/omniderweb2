export const API_SDKS = [
  {
    id: "node",
    href: "https://www.npmjs.com/package/omnider",
    icon: "/icons/sdks/nodejs.svg",
  },
  {
    id: "laravel",
    href: "https://packagist.org/packages/omnider/laravel",
    icon: "/icons/sdks/laravel.svg",
  },
  {
    id: "php",
    href: "https://packagist.org/packages/omnider/php",
    icon: "/icons/sdks/php.svg",
  },
  {
    id: "flutter",
    href: "https://pub.dev/packages/omnider",
    icon: "/icons/sdks/flutter.svg",
  },
] as const;

export type ApiSdkId = (typeof API_SDKS)[number]["id"];
