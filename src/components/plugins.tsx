import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Palette, Sparkles } from "lucide-react";

const plugins = [
  {
    name: "FilaCraft",
    description:
      "A comprehensive Filament panel customization toolkit. Theme presets, color palettes, Google Fonts, density controls, table & card styles, error pages, and more — all configurable per user.",
    features: [
      "5 Theme Presets",
      "14+ Color Palettes",
      "Google Fonts",
      "Density Controls",
      "Table & Card Styles",
      "Custom Error Pages",
      "Per-user Settings",
      "Filament v4 & v5",
    ],
    badge: "Coming Soon",
    icon: Palette,
  },
  {
    name: "More Plugins",
    description:
      "We're working on new plugins to help you build better Filament applications. Stay tuned for announcements.",
    features: [
      "New plugins in development",
      "Follow us on GitHub for updates",
    ],
    badge: "Coming Soon",
    icon: Sparkles,
  },
];

export function Plugins() {
  return (
    <section id="plugins" className="px-4 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Our Plugins
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Carefully crafted plugins that extend your Filament admin panel with
            powerful features. All plugins are currently in development.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {plugins.map((plugin) => (
            <Card
              key={plugin.name}
              className="relative flex flex-col overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm transition-colors hover:border-primary/30"
            >
              <Badge
                variant="secondary"
                className="absolute right-4 top-4"
              >
                {plugin.badge}
              </Badge>
              <CardHeader>
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <plugin.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-bold">{plugin.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {plugin.description}
                </p>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="grid grid-cols-2 gap-2">
                  {plugin.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-muted-foreground"
                    >
                      <svg
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="flex items-center justify-end border-t border-border/50 pt-6">
                <Button variant="secondary" disabled>
                  Coming Soon
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
