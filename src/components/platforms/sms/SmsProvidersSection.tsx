"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  CheckCircle2Icon,
  GlobeIcon,
  KeyRoundIcon,
  RadioIcon,
  ShieldCheckIcon,
  WalletIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";
import "./sms-providers-theme.css";

type RegionFilter = "all" | "turkey" | "global";

type ProviderDef = {
  id: string;
  name: string;
  icon: string;
  region: "turkey" | "global";
  twoWay: boolean;
  balanceCheck: boolean;
  headerSync: boolean;
  dlr: boolean;
};

const PROVIDERS: readonly ProviderDef[] = [
  {
    id: "netgsm",
    name: "Netgsm",
    icon: "/icons/providers/netgsm.png",
    region: "turkey",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "iletimerkezi",
    name: "İleti Merkezi",
    icon: "/icons/providers/iletimerkezi.png",
    region: "turkey",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "verimor",
    name: "Verimor",
    icon: "/icons/providers/verimor.png",
    region: "turkey",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "vatansms",
    name: "VatanSMS",
    icon: "/icons/providers/vatansms.png",
    region: "turkey",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "mobildev",
    name: "Mobildev",
    icon: "/icons/providers/mobildev.png",
    region: "turkey",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "postacell",
    name: "PostaCell",
    icon: "/icons/providers/postacell.png",
    region: "turkey",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "twilio",
    name: "Twilio",
    icon: "/icons/providers/twilio.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "infobip",
    name: "Infobip",
    icon: "/icons/providers/infobip.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "vonage",
    name: "Vonage",
    icon: "/icons/providers/vonage.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "bird",
    name: "Bird",
    icon: "/icons/providers/bird.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "plivo",
    name: "Plivo",
    icon: "/icons/providers/plivo.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "sinch",
    name: "Sinch",
    icon: "/icons/providers/sinch.png",
    region: "global",
    twoWay: true,
    balanceCheck: false,
    headerSync: true,
    dlr: true,
  },
  {
    id: "telnyx",
    name: "Telnyx",
    icon: "/icons/providers/telnyx.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "clicksend",
    name: "ClickSend",
    icon: "/icons/providers/clicksend.png",
    region: "global",
    twoWay: true,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
  {
    id: "smsala",
    name: "SMSala",
    icon: "/icons/providers/smsala.png",
    region: "global",
    twoWay: false,
    balanceCheck: true,
    headerSync: true,
    dlr: true,
  },
] as const;

const REGIONS = ["all", "turkey", "global"] as const;

/**
 * Interactive 15-provider SMS hub showcasing Turkey and global carrier integrations.
 */
export function SmsProvidersSection() {
  const t = useTranslations("PlatformSms.providers");
  const [region, setRegion] = useState<RegionFilter>("all");
  const [selectedId, setSelectedId] = useState<string>("netgsm");

  const visibleProviders =
    region === "all"
      ? PROVIDERS
      : PROVIDERS.filter((item) => item.region === region);

  const activeProvider =
    visibleProviders.find((item) => item.id === selectedId) ??
    visibleProviders[0];

  return (
    <section
      id="sms-providers"
      className="sms-prov border-t border-line"
      aria-labelledby="sms-providers-title"
    >
      <Container className="section">
        <header className="section-intro sms-prov__intro">
          <div>
            <p className="wa-section-label">
              <RadioIcon aria-hidden="true" />
              {t("eyebrow")}
            </p>
            <h2
              id="sms-providers-title"
              className="heading-section mt-3 text-balance"
            >
              {t("title")}
            </h2>
          </div>
          <p className="text-body text-pretty">{t("subtitle")}</p>
        </header>

        <div className="sms-prov__marquee-wrap" aria-hidden="true">
          <div className="sms-prov__marquee-track">
            {[...PROVIDERS, ...PROVIDERS].map((provider, idx) => (
              <span key={`${provider.id}-${idx}`} className="sms-prov__pill">
                <Image
                  src={provider.icon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded object-contain"
                  unoptimized
                />
                <span>{provider.name}</span>
              </span>
            ))}
          </div>
        </div>

        <div className="sms-prov__board">
          <div className="sms-prov__topbar">
            <div
              className="sms-prov__filters"
              role="tablist"
              aria-label={t("filterLabel")}
            >
              {REGIONS.map((key) => {
                const active = region === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={cn("sms-prov__filter", active && "is-on")}
                    onClick={() => {
                      setRegion(key);
                      if (key === "turkey") setSelectedId("netgsm");
                      if (key === "global") setSelectedId("twilio");
                    }}
                  >
                    {t(`filters.${key}`)}
                  </button>
                );
              })}
            </div>
            <p className="sms-prov__hint">{t("selectHint")}</p>
          </div>

          <div className="sms-prov__grid">
            <div
              className="sms-prov__cards"
              role="listbox"
              aria-label={t("gridLabel")}
            >
              {visibleProviders.map((provider) => {
                const selected = activeProvider.id === provider.id;
                return (
                  <button
                    key={provider.id}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className={cn("sms-prov__card", selected && "is-on")}
                    onClick={() => setSelectedId(provider.id)}
                  >
                    <span className="sms-prov__logo-box">
                      <Image
                        src={provider.icon}
                        alt=""
                        width={28}
                        height={28}
                        className="h-7 w-7 object-contain"
                        unoptimized
                      />
                    </span>
                    <span className="min-w-0 text-left">
                      <strong className="sms-prov__card-name">
                        {provider.name}
                      </strong>
                      <span className="sms-prov__card-region">
                        {t(`regions.${provider.region}`)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <aside
              className="sms-prov__inspector"
              aria-live="polite"
              aria-label={t("inspectorLabel")}
            >
              <div className="sms-prov__inspector-head">
                <div className="sms-prov__inspector-brand">
                  <span className="sms-prov__inspector-logo">
                    <Image
                      src={activeProvider.icon}
                      alt=""
                      width={32}
                      height={32}
                      className="h-8 w-8 object-contain"
                      unoptimized
                    />
                  </span>
                  <div>
                    <p className="sms-prov__inspector-kicker">
                      {t(`regions.${activeProvider.region}`)}
                    </p>
                    <h3 className="sms-prov__inspector-title">
                      {activeProvider.name}
                    </h3>
                  </div>
                </div>
                <span className="sms-prov__status-pill">
                  <CheckCircle2Icon size={13} aria-hidden="true" />
                  {t("readyBadge")}
                </span>
              </div>

              <div className="sms-prov__fields">
                <div className="sms-prov__field">
                  <span>
                    <KeyRoundIcon size={14} aria-hidden="true" />
                    {t("fields.authLabel")}
                  </span>
                  <strong>{t(`items.${activeProvider.id}.auth`)}</strong>
                </div>
                <div className="sms-prov__field">
                  <span>
                    <GlobeIcon size={14} aria-hidden="true" />
                    {t("fields.senderLabel")}
                  </span>
                  <strong>{t(`items.${activeProvider.id}.sender`)}</strong>
                </div>
                <div className="sms-prov__field">
                  <span>
                    <ShieldCheckIcon size={14} aria-hidden="true" />
                    {t("fields.webhookLabel")}
                  </span>
                  <strong>{t(`items.${activeProvider.id}.webhook`)}</strong>
                </div>
              </div>

              <div className="sms-prov__caps">
                <p className="sms-prov__caps-label">{t("capabilitiesLabel")}</p>
                <div className="sms-prov__caps-grid">
                  <span className="sms-prov__cap is-ok">
                    <WalletIcon size={13} aria-hidden="true" />
                    {activeProvider.balanceCheck
                      ? t("caps.balanceOn")
                      : t("caps.balanceOff")}
                  </span>
                  <span className="sms-prov__cap is-ok">
                    <CheckCircle2Icon size={13} aria-hidden="true" />
                    {activeProvider.headerSync
                      ? t("caps.headersOn")
                      : t("caps.headersOff")}
                  </span>
                  <span className="sms-prov__cap is-ok">
                    <ArrowUpRightIcon size={13} aria-hidden="true" />
                    {activeProvider.dlr ? t("caps.dlrOn") : t("caps.dlrOff")}
                  </span>
                  <span
                    className={cn(
                      "sms-prov__cap",
                      activeProvider.twoWay ? "is-ok" : "is-muted",
                    )}
                  >
                    <RadioIcon size={13} aria-hidden="true" />
                    {activeProvider.twoWay
                      ? t("caps.twoWayOn")
                      : t("caps.twoWayOff")}
                  </span>
                </div>
              </div>

              <p className="sms-prov__inspector-note">
                {t(`items.${activeProvider.id}.note`)}
              </p>
            </aside>
          </div>
        </div>
      </Container>
    </section>
  );
}
