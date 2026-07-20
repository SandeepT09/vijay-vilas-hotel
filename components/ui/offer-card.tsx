import { cn } from "@/lib/utils";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type OfferCardProps = {
  badge?: React.ReactNode;
  title: string;
  description?: string;
  price?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
};

export function OfferCard({
  badge,
  title,
  description,
  price,
  action,
  className,
}: OfferCardProps) {
  return (
    <Card className={cn("hover-lift hover-soft-glow", className)}>
      <CardHeader>
        {badge}
        <CardTitle className="mt-2">{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      {(price || action) && (
        <CardFooter className="justify-between gap-3">
          {price}
          {action}
        </CardFooter>
      )}
    </Card>
  );
}
