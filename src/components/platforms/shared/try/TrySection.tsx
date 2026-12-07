"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import {
  BotIcon,
  HeadsetIcon,
  QrCodeIcon,
  SendIcon,
  StarIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { contactDetails } from "@/config/contact";
import { cn } from "@/lib/utils";
import "./try-theme.css";

export type TryNamespace =
  | "PlatformWhatsAppBusiness"
  | "PlatformWhatsAppPersonal"
  | "PlatformInstagram"
  | "PlatformMessenger"
  | "PlatformLine"
  | "PlatformTelegram"
  | "PlatformEmail"
  | "PlatformGmail"
  | "PlatformOutlook"
  | "PlatformGoogleBusiness";

type Channel = {
  key: string;
  url: string;
  image: string;
};

type TryConfig = {
  sectionId: string;
  titleId: string;
  prompts: readonly string[];
  defaultPrompt: string;
  channelsLabelKey?: "regionsLabel" | "linesLabel";
  channelSubKey?: "phone" | "handle";
  channels?: readonly Channel[];
  account?: {
    url: string;
    image: string;
    hrefMode: "mailto" | "text" | "line" | "plain";
    ctaIcon: "send" | "star";
    openInNewTab: boolean;
  };
  channelHrefMode?: "text" | "telegram";
};

const WA_REGIONS: readonly Channel[] = [
  {
    key: "turkey",
    url: "https://wa.me/905464199417",
    image: "/images/home/qr/whatsapp.svg",
  },
  {
    key: "europe",
    url: "https://wa.me/447529760393",
    image: "/images/home/qr/whatsapp-europe.svg",
  },
  {
    key: "usa",
    url: "https://wa.me/18457203266",
    image: "/images/home/qr/whatsapp-usa.svg",
  },
];

const CONFIG: Record<TryNamespace, TryConfig> = {
  PlatformWhatsAppBusiness: {
    sectionId: "try-whatsapp",
    titleId: "wa-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    channels: WA_REGIONS,
    channelsLabelKey: "regionsLabel",
    channelSubKey: "phone",
    channelHrefMode: "text",
  },
  PlatformWhatsAppPersonal: {
    sectionId: "try-whatsapp-personal",
    titleId: "wap-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    channels: WA_REGIONS,
    channelsLabelKey: "regionsLabel",
    channelSubKey: "phone",
    channelHrefMode: "text",
  },
  PlatformTelegram: {
    sectionId: "try-telegram",
    titleId: "tg-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    channels: [
      {
        key: "bot",
        url: "https://t.me/omnider_bot",
        image: "/images/platforms/qr/telegram-bot.svg",
      },
      {
        key: "personal",
        url: "https://t.me/omnidertech",
        image: "/images/platforms/qr/telegram-personal.svg",
      },
    ],
    channelsLabelKey: "linesLabel",
    channelSubKey: "handle",
    channelHrefMode: "telegram",
  },
  PlatformInstagram: {
    sectionId: "try-instagram",
    titleId: "ig-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    account: {
      url: "https://ig.me/m/omnider.tech",
      image: "/images/platforms/qr/instagram.svg",
      hrefMode: "text",
      ctaIcon: "send",
      openInNewTab: true,
    },
  },
  PlatformMessenger: {
    sectionId: "try-messenger",
    titleId: "ms-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    account: {
      url: "https://m.me/1076656148865069",
      image: "/images/platforms/qr/messenger.svg",
      hrefMode: "text",
      ctaIcon: "send",
      openInNewTab: true,
    },
  },
  PlatformLine: {
    sectionId: "try-line",
    titleId: "ln-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    account: {
      url: "https://line.me/R/oaMessage/@653nqviy/",
      image: "/images/platforms/qr/line.svg",
      hrefMode: "line",
      ctaIcon: "send",
      openInNewTab: true,
    },
  },
  PlatformGoogleBusiness: {
    sectionId: "try-google-business",
    titleId: "gb-try-title",
    prompts: ["service", "response", "recommend"],
    defaultPrompt: "service",
    account: {
      url: "https://g.page/r/CfxMp9nlXP7IECE/review",
      image: "/images/platforms/qr/google-business.svg",
      hrefMode: "plain",
      ctaIcon: "star",
      openInNewTab: true,
    },
  },
  PlatformEmail: {
    sectionId: "try-email",
    titleId: "em-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    account: {
      url: "",
      image: "/images/platforms/qr/email.svg",
      hrefMode: "mailto",
      ctaIcon: "send",
      openInNewTab: false,
    },
  },
  PlatformGmail: {
    sectionId: "try-email",
    titleId: "gm-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    account: {
      url: "",
      image: "/images/platforms/qr/email.svg",
      hrefMode: "mailto",
      ctaIcon: "send",
      openInNewTab: false,
    },
  },
  PlatformOutlook: {
    sectionId: "try-email",
    titleId: "ol-try-title",
    prompts: ["price", "booking", "order"],
    defaultPrompt: "price",
    account: {
      url: "",
      image: "/images/platforms/qr/email.svg",
      hrefMode: "mailto",
      ctaIcon: "send",
      openInNewTab: false,
    },
  },
};

type TrySectionProps = {
  namespace: TryNamespace;
};

export function TrySection({ namespace }: TrySectionProps) {
  const t = useTranslations(`${namespace}.try`);
  const config = CONFIG[namespace];
  const [prompt, setPrompt] = useState(config.defaultPrompt);
  const [channelKey, setChannelKey] = useState(
    config.channels?.[0]?.key ?? "",
  );

  const activeChannel =
    config.channels?.find((item) => item.key === channelKey) ??
    config.channels?.[0];

  const prefill = t(`prompts.${prompt}.message`);
  const email = contactDetails.email;

  const href = useMemo(() => {
    if (config.account) {
      const { hrefMode, url } = config.account;
      if (hrefMode === "mailto") {
        const params = new URLSearchParams({
          subject: t(`prompts.${prompt}.subject`),
          body: prefill,
        });
        return `mailto:${email}?${params.toString()}`;
      }
      if (hrefMode === "plain") return url;
      if (hrefMode === "line") {
        return `${url}?${encodeURIComponent(prefill)}`;
      }
      const next = new URL(url);
      next.searchParams.set("text", prefill);
      return next.toString();
    }

    if (!activeChannel) return "#";

    if (config.channelHrefMode === "telegram") {
      const next = new URL(activeChannel.url);
      if (activeChannel.key === "bot") {
        next.searchParams.set("start", prompt);
      }
      return next.toString();
    }

    const next = new URL(activeChannel.url);
    next.searchParams.set("text", prefill);
    return next.toString();
  }, [
    activeChannel,
    config.account,
    config.channelHrefMode,
    email,
    prefill,
    prompt,
    t,
  ]);

  const qrImage = activeChannel?.image ?? config.account?.image ?? "";
  const qrCaption = activeChannel
    ? t(`lines.${activeChannel.key}.${config.channelSubKey}`)
    : config.account?.hrefMode === "mailto"
      ? email
      : t("account.handle");

  const panelTitle = activeChannel
    ? t(`lines.${activeChannel.key}.title`)
    : t("account.title");
  const panelLang = activeChannel
    ? t(`lines.${activeChannel.key}.lang`)
    : t("account.lang");
  const imageAlt = activeChannel
    ? t(`lines.${activeChannel.key}.imageAlt`)
    : t("account.imageAlt");
  const ctaTitle = activeChannel
    ? t(`lines.${activeChannel.key}.ctaTitle`)
    : t("account.ctaTitle");

  const CtaIcon =
    config.account?.ctaIcon === "star" ? StarIcon : SendIcon;
  const openInNewTab = activeChannel
    ? true
    : Boolean(config.account?.openInNewTab);

  return (
    <section
      id={config.sectionId}
      className="closing-cta try-section"
      aria-labelledby={config.titleId}
    >
      <div className="closing-cta__orbit" aria-hidden />
      <Container className="section closing-cta__inner">
        <div className="wa-biz-try">
          <div className="section-intro wa-biz-try__copy">
            <p className="closing-cta__eyebrow">
              <QrCodeIcon className="size-3.5" aria-hidden />
              {t("eyebrow")}
            </p>
            <h2 id={config.titleId} className="wa-biz-try__title">
              {t("title")}
            </h2>
            <p className="wa-biz-try__body">{t("body")}</p>

            <div className="wa-biz-try__prompts">
              <p className="wa-biz-try__prompts-label">{t("promptsLabel")}</p>
              <div
                className="wa-biz-try__prompt-list"
                role="tablist"
                aria-label={t("promptsLabel")}
              >
                {config.prompts.map((id) => (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={prompt === id}
                    className={cn(
                      "wa-biz-try__prompt",
                      prompt === id && "is-on",
                    )}
                    onClick={() => setPrompt(id)}
                  >
                    {t(`prompts.${id}.tab`)}
                  </button>
                ))}
              </div>
            </div>

            <div className="wa-biz-try__trust">
              <div className="wa-biz-try__trust-item">
                <BotIcon aria-hidden />
                <span>{t("trust.ai")}</span>
              </div>
              <div className="wa-biz-try__trust-item">
                <HeadsetIcon aria-hidden />
                <span>{t("trust.handoff")}</span>
              </div>
            </div>
          </div>

          <div className="wa-biz-try__console">
            {config.channels && config.channelsLabelKey ? (
              <div
                className="wa-biz-try__regions"
                role="tablist"
                aria-label={t(config.channelsLabelKey)}
              >
                {config.channels.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={channelKey === item.key}
                    className={cn(
                      "wa-biz-try__region",
                      channelKey === item.key && "is-on",
                    )}
                    onClick={() => setChannelKey(item.key)}
                  >
                    <span>{t(`lines.${item.key}.title`)}</span>
                    <span>
                      {t(`lines.${item.key}.${config.channelSubKey}`)}
                    </span>
                  </button>
                ))}
              </div>
            ) : null}

            <article className="wa-biz-try__card">
              <div className="wa-biz-try__qr">
                <Image
                  src={qrImage}
                  alt={imageAlt}
                  width={174}
                  height={174}
                  className="h-auto w-full"
                  unoptimized
                />
                <span>{qrCaption}</span>
              </div>

              <div className="wa-biz-try__panel">
                <div className="wa-biz-try__panel-head">
                  <div>
                    <h3>{panelTitle}</h3>
                    <p>{panelLang}</p>
                  </div>
                  <span className="wa-biz-try__online">{t("online")}</span>
                </div>

                <div className="wa-biz-try__prefill">
                  <span>{t("prefillLabel")}</span>
                  <p>{`“${prefill}”`}</p>
                </div>

                <a
                  href={href}
                  {...(openInNewTab
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  title={ctaTitle}
                  className="wa-biz-try__cta"
                >
                  <CtaIcon className="h-4 w-4" />
                  {t("cta")}
                </a>
              </div>
            </article>
          </div>
        </div>
      </Container>
    </section>
  );
}
