"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import {
  BotIcon,
  CheckCheckIcon,
  ClockIcon,
  FolderIcon,
  HeartIcon,
  LockIcon,
  MailIcon,
  MapPinIcon,
  MessageSquareIcon,
  QrCodeIcon,
  SendIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StarIcon,
  TagIcon,
  UsersIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import type { PlatformPageSlug } from "@/config/platform-pages";

type WidgetProps = {
  slug: PlatformPageSlug;
  iconSrc: string | null;
  platformName: string;
};

type FrameProps = {
  iconSrc: string | null;
  platformName: string;
  badge: string;
  status: string;
  footerLeft: string;
  footerRight: string;
  children: ReactNode;
};

function WidgetFrame({
  iconSrc,
  platformName,
  badge,
  status,
  footerLeft,
  footerRight,
  children,
}: FrameProps) {
  return (
    <div className="platform-widget">
      <div className="platform-widget__glow" aria-hidden />
      <div className="platform-widget__header">
        <div className="platform-widget__brand">
          {iconSrc ? (
            <Image
              src={iconSrc}
              alt=""
              width={20}
              height={20}
              className="platform-widget__icon"
              unoptimized
            />
          ) : null}
          <span className="platform-widget__name">{platformName}</span>
          <span className="platform-widget__badge">{badge}</span>
        </div>
        <span className="platform-widget__status">
          <span className="platform-widget__dot" aria-hidden />
          {status}
        </span>
      </div>

      <div className="platform-widget__body">{children}</div>

      <div className="platform-widget__footer">
        <span>{footerLeft}</span>
        <span>{footerRight}</span>
      </div>
    </div>
  );
}

function WhatsAppBusinessBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.whatsapp-business");
  const [selectedBtn, setSelectedBtn] = useState(0);
  const buttons = [t("btn1"), t("btn2"), t("btn3")];

  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-chat__entity">
          <ShieldCheckIcon size={14} className="text-emerald-600" aria-hidden />
          {t("bizName")}
        </span>
        <span className="pw-pill pw-pill--green">API v21</span>
      </div>
      <div className="pw-bubble pw-bubble--in">{t("msgIn")}</div>
      <div className="pw-bubble pw-bubble--out">
        <p>{t("msgBot")}</p>
        <div className="pw-btn-group">
          {buttons.map((label, i) => (
            <button
              key={label}
              type="button"
              onClick={() => setSelectedBtn(i)}
              className={`pw-quick-btn${selectedBtn === i ? " is-active" : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
        <span className="pw-tick">
          16:31 <CheckCheckIcon size={13} aria-hidden />
        </span>
      </div>
    </div>
  );
}

function WhatsAppPersonalBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.whatsapp-personal");
  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-chat__entity">
          <QrCodeIcon size={14} className="text-emerald-600" aria-hidden />
          {t("lineLabel")}
        </span>
        <span className="pw-pill pw-pill--slate">
          <UsersIcon size={12} aria-hidden />
          {t("agentsLabel")}
        </span>
      </div>
      <div className="pw-bubble pw-bubble--in">{t("msgIn")}</div>
      <div className="pw-internal-note">
        <LockIcon size={12} aria-hidden />
        <span>{t("note")}</span>
      </div>
      <div className="pw-bubble pw-bubble--out">
        <p>{t("msgOut")}</p>
        <span className="pw-tick">
          14:02 <CheckCheckIcon size={13} aria-hidden />
        </span>
      </div>
    </div>
  );
}

function InstagramBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.instagram");
  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-pill pw-pill--pink">{t("adTag")}</span>
        <span className="pw-pill pw-pill--slate">
          <HeartIcon size={11} aria-hidden /> {t("storyReply")}
        </span>
      </div>
      <div className="pw-ig-comment">
        <span className="pw-ig-comment__user">{t("commentUser")}</span>
        <span className="pw-ig-comment__text">{t("commentText")}</span>
      </div>
      <div className="pw-bubble pw-bubble--out pw-bubble--ig">
        <div className="pw-ai-tag">
          <SparklesIcon size={12} aria-hidden />
          Auto-DM
        </div>
        <p>{t("autoDm")}</p>
      </div>
    </div>
  );
}

function MessengerBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.messenger");
  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-chat__entity">{t("pageName")}</span>
        <span className="pw-pill pw-pill--blue">{t("adTag")}</span>
      </div>
      <div className="pw-bubble pw-bubble--in">{t("msgIn")}</div>
      <div className="pw-bubble pw-bubble--out pw-bubble--blue">
        <p>{t("botReply")}</p>
      </div>
      <div className="pw-handoff">
        <BotIcon size={13} aria-hidden />
        <span>{t("handoff")}</span>
      </div>
    </div>
  );
}

function TelegramBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.telegram");
  const cmds = [t("cmd1"), t("cmd2"), t("cmd3")];
  const [activeCmd, setActiveCmd] = useState(1);

  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <div className="pw-cmd-row">
          {cmds.map((cmd, idx) => (
            <button
              key={cmd}
              type="button"
              onClick={() => setActiveCmd(idx)}
              className={`pw-cmd-pill${activeCmd === idx ? " is-active" : ""}`}
            >
              {cmd}
            </button>
          ))}
        </div>
        <span className="pw-pill pw-pill--slate">{t("groupBadge")}</span>
      </div>
      <div className="pw-bubble pw-bubble--in pw-mono">{t("msgIn")}</div>
      <div className="pw-bubble pw-bubble--out pw-bubble--sky">
        <p>{t("botReply")}</p>
      </div>
    </div>
  );
}

function LineBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.line");
  const [activeMenu, setActiveMenu] = useState(0);
  const menus = [t("menu1"), t("menu2"), t("menu3"), t("menu4")];

  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-chat__entity">{t("accountName")}</span>
        <span className="pw-pill pw-pill--green">LINE OA</span>
      </div>
      <div className="pw-bubble pw-bubble--in">{t("msgIn")}</div>
      <div className="pw-bubble pw-bubble--out">{t("botReply")}</div>
      <div className="pw-rich-menu">
        {menus.map((item, i) => (
          <button
            key={item}
            type="button"
            onClick={() => setActiveMenu(i)}
            className={`pw-rich-menu__cell${activeMenu === i ? " is-active" : ""}`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

function WebchatBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.webchat");
  return (
    <div className="pw-browser">
      <div className="pw-browser__bar">
        <span className="pw-browser__dots" aria-hidden>
          <i />
          <i />
          <i />
        </span>
        <span className="pw-browser__url">{t("siteTitle")}</span>
      </div>
      <div className="pw-chat">
        <div className="pw-bubble pw-bubble--in">{t("msgIn")}</div>
        <div className="pw-bubble pw-bubble--out pw-bubble--indigo">
          <p>{t("botReply")}</p>
          <span className="pw-cta-chip">
            <SendIcon size={11} aria-hidden />
            {t("ctaBtn")}
          </span>
        </div>
      </div>
    </div>
  );
}

function EmailBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.email");
  return (
    <div className="pw-email">
      <div className="pw-email__head">
        <span className="pw-email__subject">
          <MailIcon size={14} aria-hidden />
          {t("subject")}
        </span>
        <span className="pw-pill pw-pill--amber">
          <ClockIcon size={11} aria-hidden />
          SLA
        </span>
      </div>
      <div className="pw-email__from">{t("from")}</div>
      <p className="pw-email__snippet">{t("snippet")}</p>
      <div className="pw-ai-draft">
        <SparklesIcon size={13} aria-hidden />
        <span>{t("aiDraft")}</span>
      </div>
    </div>
  );
}

function GmailBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.gmail");
  return (
    <div className="pw-email">
      <div className="pw-email__head">
        <span className="pw-email__subject">{t("mailbox")}</span>
        <span className="pw-pill pw-pill--red">OAuth 2.0</span>
      </div>
      <div className="pw-route-list">
        <div className="pw-route-item">
          <TagIcon size={13} className="text-rose-600" aria-hidden />
          <span>{t("label1")}</span>
        </div>
        <div className="pw-route-item">
          <TagIcon size={13} className="text-indigo-600" aria-hidden />
          <span>{t("label2")}</span>
        </div>
      </div>
      <div className="pw-email__subject-line">{t("subject")}</div>
      <p className="pw-email__snippet">{t("preview")}</p>
    </div>
  );
}

function OutlookBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.outlook");
  return (
    <div className="pw-email">
      <div className="pw-email__head">
        <span className="pw-email__subject">{t("mailbox")}</span>
        <span className="pw-pill pw-pill--blue">Graph API</span>
      </div>
      <div className="pw-route-list">
        <div className="pw-route-item">
          <FolderIcon size={13} className="text-sky-600" aria-hidden />
          <span>{t("rule1")}</span>
        </div>
        <div className="pw-route-item">
          <FolderIcon size={13} className="text-indigo-600" aria-hidden />
          <span>{t("rule2")}</span>
        </div>
      </div>
      <p className="pw-email__snippet">{t("preview")}</p>
    </div>
  );
}

function GoogleBusinessBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.google-business");
  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-chat__entity">
          <MapPinIcon size={14} className="text-blue-600" aria-hidden />
          {t("placeName")}
        </span>
        <span className="pw-stars" aria-hidden>
          <StarIcon size={12} fill="currentColor" />
          4.9
        </span>
      </div>
      <div className="pw-ig-comment">
        <span className="pw-ig-comment__user">{t("reviewUser")}</span>
        <span className="pw-ig-comment__text">{t("reviewText")}</span>
      </div>
      <div className="pw-bubble pw-bubble--out pw-bubble--blue">
        <div className="pw-ai-tag">
          <SparklesIcon size={12} aria-hidden />
          AI Reply
        </div>
        <p>{t("aiReply")}</p>
      </div>
    </div>
  );
}

function SmsBody() {
  const t = useTranslations("PlatformsIndexPage.widgets.sms");
  return (
    <div className="pw-chat">
      <div className="pw-chat__topbar">
        <span className="pw-chat__entity">
          <MessageSquareIcon size={14} className="text-emerald-600" aria-hidden />
          {t("senderId")}
        </span>
        <span className="pw-pill pw-pill--green">OTP & 2-Way</span>
      </div>
      <div className="pw-bubble pw-bubble--out pw-bubble--emerald">
        <p>{t("msgOut")}</p>
      </div>
      <div className="pw-bubble pw-bubble--in">{t("msgIn")}</div>
      <div className="pw-bubble pw-bubble--out pw-bubble--emerald">
        <p>{t("autoConfirm")}</p>
      </div>
    </div>
  );
}

const bodyBySlug: Record<PlatformPageSlug, () => ReactNode> = {
  "whatsapp-business": () => <WhatsAppBusinessBody />,
  "whatsapp-personal": () => <WhatsAppPersonalBody />,
  instagram: () => <InstagramBody />,
  messenger: () => <MessengerBody />,
  telegram: () => <TelegramBody />,
  line: () => <LineBody />,
  webchat: () => <WebchatBody />,
  email: () => <EmailBody />,
  gmail: () => <GmailBody />,
  outlook: () => <OutlookBody />,
  "google-business": () => <GoogleBusinessBody />,
  sms: () => <SmsBody />,
};

export function PlatformShowcaseWidget({
  slug,
  iconSrc,
  platformName,
}: WidgetProps) {
  const t = useTranslations(`PlatformsIndexPage.widgets.${slug}`);
  const renderBody = bodyBySlug[slug];

  return (
    <WidgetFrame
      iconSrc={iconSrc}
      platformName={platformName}
      badge={t("badge")}
      status={t("status")}
      footerLeft={t("footerLeft")}
      footerRight={t("footerRight")}
    >
      {renderBody()}
    </WidgetFrame>
  );
}
