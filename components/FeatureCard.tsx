import { LucideIcon } from "lucide-react";

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="group flex h-full gap-4 rounded-xl border bg-card p-5 text-left transition-colors duration-200 hover:border-primary/20 sm:block sm:p-6">
      <div className="flex size-10 shrink-0 sm:mb-4 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
        <Icon className="size-5 text-primary" aria-hidden />
      </div>
      <div>
        <h3 className="mb-1.5 text-base font-semibold">{title}</h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard;
