import { Card, CardContent } from "@/components/ui/card";
import { Download, BookOpen, RefreshCw, Headphones } from "lucide-react";

const features = [
  {
    icon: Download,
    title: "Easy Installation",
    description:
      "Install via Composer and run a single Artisan command. Get up and running in under a minute.",
  },
  {
    icon: BookOpen,
    title: "Well Documented",
    description:
      "Comprehensive documentation with clear examples, guides, and API references for every feature.",
  },
  {
    icon: RefreshCw,
    title: "Regular Updates",
    description:
      "Continuously improved with new features, bug fixes, and compatibility updates for the latest Filament versions.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "Get help when you need it. Responsive support via email and GitHub for all customers.",
  },
];

export function Features() {
  return (
    <section id="features" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why filacraft?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            We build plugins that developers actually enjoy using. Quality code,
            great DX, and thoughtful design.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group border-border/50 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/30 hover:bg-card"
            >
              <CardContent className="pt-6">
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mb-2 font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
