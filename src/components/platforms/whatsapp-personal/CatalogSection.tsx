import { HeadphonesIcon, PackageIcon, ReceiptTextIcon, RefreshCwIcon } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Container } from "@/components/layout/Container";

type OrderLine = { name: string; price: string; qty: string };

export async function CatalogSection() {
  const t = await getTranslations("PlatformWhatsAppPersonal.catalog");
  const lines = t.raw("widget.orderLines") as OrderLine[];

  return (
    <section id="catalog" className="wap-showcase border-t border-line" aria-labelledby="wap-catalog-title">
      <Container className="section">
        <header className="section-intro mx-auto flex max-w-3xl flex-col items-center text-center">
          <p className="wa-section-label"><PackageIcon aria-hidden="true" />{t("eyebrow")}</p>
          <h2 id="wap-catalog-title" className="heading-section mt-3 text-balance">{t("title")}</h2>
          <p className="text-body mt-3 text-pretty">{t("subtitle")}</p>
        </header>

        <div className="wap-showcase__panel">
          <article className="wap-showcase__product">
            <h3>{t("items.product.title")}</h3>
            <p>{t("items.product.body")}</p>
            <div className="wap-showcase__specimen">
              <div className="wap-showcase__media" aria-hidden="true">
                <HeadphonesIcon strokeWidth={1.2} />
              </div>
              <div className="wap-showcase__caption">
                <div>
                  <h4>{t("widget.productName")}</h4>
                  <span className="wap-showcase__stock">{t("widget.stock")}</span>
                </div>
                <strong>{t("widget.price")}</strong>
              </div>
            </div>
          </article>

          <article className="wap-showcase__order">
            <h3>{t("items.order.title")}</h3>
            <p>{t("items.order.body")}</p>
            <div className="wap-showcase__receipt">
              <header>
                <ReceiptTextIcon size={22} aria-hidden="true" />
                <h4>{t("widget.orderTitle")}</h4>
                <span>{t("widget.orderRef")}</span>
              </header>
              <ul>
                {lines.map(({ name, price, qty }) => (
                  <li key={name}>
                    <div>{name}<small>{qty}</small></div>
                    <span>{price}</span>
                  </li>
                ))}
              </ul>
              <footer><span>{t("widget.orderTotalLabel")}</span><strong>{t("widget.orderTotal")}</strong></footer>
            </div>
          </article>

          <aside className="wap-showcase__sync">
            <RefreshCwIcon size={18} aria-hidden="true" />
            <div>
              <h3>{t("items.sync.title")}</h3>
              <p>{t("items.sync.body")} {t("note")}</p>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}
