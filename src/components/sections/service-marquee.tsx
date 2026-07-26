"use client";

import { ServiceCard } from "@/components/shared/cards";
import { HorizontalCardMarquee } from "@/components/sections/horizontal-card-marquee";
import type { Service } from "@/data/services";

type ServiceMarqueeProps = {
  services: Service[];
};

export function ServiceMarquee({ services }: ServiceMarqueeProps) {
  return (
    <HorizontalCardMarquee
      items={services}
      getKey={(service) => service.slug}
      prevLabel="Previous services"
      nextLabel="Next services"
      renderCard={(service) => (
        <ServiceCard
          title={service.title}
          description={service.shortDescription}
          href={`/services/${service.slug}`}
          icon={service.icon}
        />
      )}
    />
  );
}
