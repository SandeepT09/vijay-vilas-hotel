import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";

type FeatureCardProps = {
  icon?: LucideIcon;
  title: string;
  description?: string;
  className?: string;
  children?: React.ReactNode;
};

export function FeatureCard({
  icon,
  title,
  description,
  className,
  children,
}: FeatureCardProps) {
  return (
    <Card
      className={cn(
        "hover-lift group border-border/80 bg-card/90",
        className
      )}
    >
      <CardHeader>
        {icon ? (
          <div className="mb-2 flex size-11 items-center justify-center rounded-2xl bg-gold/10 text-gold-accent transition-colors group-hover:bg-gold/15">
            <Icon icon={icon} size="lg" />
          </div>
        ) : null}
        <CardTitle>{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      {children ? <CardContent>{children}</CardContent> : null}
    </Card>
  );
}
