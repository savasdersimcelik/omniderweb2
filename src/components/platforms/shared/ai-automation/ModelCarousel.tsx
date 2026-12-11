import {
  BookOpenIcon,
  MessageCircleIcon,
  RouteIcon,
  ShoppingBagIcon,
  SparklesIcon,
  WorkflowIcon,
} from "lucide-react";
import { ModelArt, type AiModelId } from "./ModelArt";

const ICONS = {
  assist: MessageCircleIcon,
  standard: ShoppingBagIcon,
  flow: WorkflowIcon,
  advanced: RouteIcon,
  expert: BookOpenIcon,
  ultra: SparklesIcon,
} as const;

export type ModelCard = {
  id: AiModelId;
  name: string;
  tag: string;
  quote: string;
  body: string;
};

type ModelCarouselProps = {
  guide: string;
  models: ModelCard[];
};

export function ModelCarousel({ guide, models }: ModelCarouselProps) {
  return (
    <div className="automation-carousel">
      <h3 className="automation-guide">{guide}</h3>
      <ul className="automation-grid">
        {models.map((model) => {
          const Icon = ICONS[model.id];
          return (
            <li key={model.id}>
              <article className="automation-model" data-model={model.id}>
                <div className="automation-model__mesh" aria-hidden="true" />
                <header className="automation-model__header">
                  <div className="automation-model__heading">
                    <Icon aria-hidden="true" />
                    <h4>{model.name}</h4>
                  </div>
                  <p>{model.body}</p>
                </header>

                <div className="automation-model__preview">
                  <div className="automation-model__frame">
                    <div className="automation-model__sheet">
                      <p className="automation-model__caption">
                        <Icon aria-hidden="true" />
                        {model.tag}
                      </p>
                      <p className="automation-model__quote">{model.quote}</p>
                      <div className="automation-model__art">
                        <ModelArt id={model.id} />
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
