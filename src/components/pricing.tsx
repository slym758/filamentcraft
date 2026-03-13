import { Card, CardContent } from "@/components/ui/card";
import { Check, Zap } from "lucide-react";

const included = [
  "One-time purchase, no subscriptions",
  "Lifetime updates for the major version",
  "Use on unlimited projects",
  "Full source code access",
  "Email support",
];

export function Pricing() {
  return (
    <section id="pricing" className="px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple Pricing
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            No subscriptions, no recurring fees. Pay once and use forever.
          </p>
        </div>

        <Card className="mt-12 border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardContent className="pt-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <h3 className="text-lg font-semibold">
                  What&apos;s included with every plugin
                </h3>
                <ul className="mt-6 space-y-3">
                  {included.map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col items-center justify-center rounded-xl border border-border/50 bg-primary/5 p-8 text-center">
                <Zap className="mb-4 h-10 w-10 text-primary" />
                <h4 className="text-lg font-semibold">Pricing Announced Soon</h4>
                <p className="mt-2 text-sm text-muted-foreground">
                  Our plugins are currently in development. Pricing details will
                  be announced when the plugins are ready for release.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
