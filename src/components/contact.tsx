import { Card, CardContent } from "@/components/ui/card";
import { Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Have questions? We&apos;re here to help.
          </p>
        </div>

        <Card className="mt-12 border-border/50 bg-card/50 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Mail className="h-7 w-7" />
            </div>
            <h3 className="text-lg font-semibold">Email Us</h3>
            <a
              href="mailto:slym758@gmail.com"
              className="mt-2 text-lg text-primary transition-colors hover:text-primary/80"
            >
              slym758@gmail.com
            </a>
            <p className="mt-4 max-w-md text-sm text-muted-foreground">
              Whether you have a question about a plugin, need help with
              installation, or want to discuss a custom solution — drop us a
              line. We typically respond within 24 hours.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
