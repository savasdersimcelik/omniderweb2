import {
  GitBranchIcon,
  LifeBuoyIcon,
  MessageSquareIcon,
  SparklesIcon,
  ZapIcon,
} from "lucide-react";

export type AiModelPreviewId = "assist" | "standard" | "flow" | "advanced";

type WidgetProps = {
  variant: AiModelPreviewId;
};

/** Closed-state preview — already readable before hover. */
export function AiModelClosedWidget({ variant }: WidgetProps) {
  switch (variant) {
    case "assist":
      return (
        <div className="amw amw--closed amw--assist" aria-hidden="true">
          <div className="amw__top">
            <span className="amw__icon">
              <LifeBuoyIcon />
            </span>
            <span className="amw__live">
              <span className="amw__pulse" />
              Online
            </span>
          </div>
          <div className="amw__thread amw__thread--compact">
            <div className="amw__msg amw__msg--user">Merhaba, yardım?</div>
            <div className="amw__msg amw__msg--ai">
              <SparklesIcon />
              <span>Tabii — hemen bakıyorum.</span>
            </div>
          </div>
          <div className="amw__stack">
            <span className="amw__chip">Auto-reply</span>
            <span className="amw__chip amw__chip--soft">0.4s</span>
          </div>
        </div>
      );
    case "standard":
      return (
        <div className="amw amw--closed amw--standard" aria-hidden="true">
          <div className="amw__top">
            <span className="amw__icon">
              <MessageSquareIcon />
            </span>
            <span className="amw__tag">Sales & FAQ</span>
          </div>
          <div className="amw__thread amw__thread--compact">
            <div className="amw__msg amw__msg--user">Fiyat nedir?</div>
            <div className="amw__msg amw__msg--ai">
              <SparklesIcon />
              <span>2 varyant · stokta</span>
            </div>
          </div>
          <div className="amw__quick">
            <span>Satın al</span>
            <span>SSS</span>
          </div>
        </div>
      );
    case "flow":
      return (
        <div className="amw amw--closed amw--flow" aria-hidden="true">
          <div className="amw__top">
            <span className="amw__icon">
              <ZapIcon />
            </span>
            <span className="amw__tag">3 adım</span>
          </div>
          <ol className="amw__pipeline amw__pipeline--compact">
            <li>
              <strong>1</strong>
              <span>Intent</span>
            </li>
            <li>
              <strong>2</strong>
              <span>Lookup</span>
            </li>
            <li>
              <strong>3</strong>
              <span>Reply</span>
            </li>
          </ol>
        </div>
      );
    case "advanced":
      return (
        <div className="amw amw--closed amw--advanced" aria-hidden="true">
          <div className="amw__top">
            <span className="amw__icon">
              <GitBranchIcon />
            </span>
            <span className="amw__tag">Multi-step</span>
          </div>
          <div className="amw__branch amw__branch--compact">
            <div className="amw__node">Query</div>
            <div className="amw__fork">
              <span>Policy</span>
              <span>CRM</span>
              <span>Stock</span>
            </div>
          </div>
          <div className="amw__meter">
            <span style={{ width: "86%" }} />
          </div>
        </div>
      );
  }
}

/** Expanded-state preview — denser detail on hover/focus. */
export function AiModelOpenedWidget({ variant }: WidgetProps) {
  switch (variant) {
    case "assist":
      return (
        <div className="amw amw--opened amw--assist" aria-hidden="true">
          <div className="amw__thread">
            <div className="amw__msg amw__msg--user">Siparişim nerede?</div>
            <div className="amw__msg amw__msg--ai">
              <SparklesIcon />
              <span>Kargonuz yolda — yarın teslim.</span>
            </div>
          </div>
          <div className="amw__footer">
            <span className="amw__pill">Assist</span>
            <span className="amw__meta">0.4s · auto</span>
          </div>
        </div>
      );
    case "standard":
      return (
        <div className="amw amw--opened amw--standard" aria-hidden="true">
          <div className="amw__thread">
            <div className="amw__msg amw__msg--user">Fiyat / stok?</div>
            <div className="amw__msg amw__msg--ai">
              <SparklesIcon />
              <span>2 varyant · stokta · %10 indirim</span>
            </div>
            <div className="amw__quick">
              <span>Satın al</span>
              <span>SSS</span>
            </div>
          </div>
          <div className="amw__footer">
            <span className="amw__pill">Standard</span>
            <span className="amw__meta">Sales & FAQ</span>
          </div>
        </div>
      );
    case "flow":
      return (
        <div className="amw amw--opened amw--flow" aria-hidden="true">
          <ol className="amw__pipeline">
            <li>
              <strong>1</strong>
              <span>Intent</span>
            </li>
            <li>
              <strong>2</strong>
              <span>Lookup</span>
            </li>
            <li>
              <strong>3</strong>
              <span>Reply / handoff</span>
            </li>
          </ol>
          <div className="amw__footer">
            <span className="amw__pill">Flow</span>
            <span className="amw__meta">Live support</span>
          </div>
        </div>
      );
    case "advanced":
      return (
        <div className="amw amw--opened amw--advanced" aria-hidden="true">
          <div className="amw__branch">
            <div className="amw__node">Query</div>
            <div className="amw__fork">
              <span>Policy</span>
              <span>CRM</span>
              <span>Stock</span>
            </div>
            <div className="amw__node amw__node--accent">Confident reply</div>
          </div>
          <div className="amw__footer">
            <span className="amw__pill">Advanced</span>
            <span className="amw__meta">Multi-step</span>
          </div>
        </div>
      );
  }
}
