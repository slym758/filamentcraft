import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I install the plugin?",
    answer:
      "Installation is simple. Require the package via Composer, then run the provided Artisan install command. The plugin will be automatically registered in your Filament panel. Detailed step-by-step instructions are included in the documentation.",
  },
  {
    question: "Do I get lifetime updates?",
    answer:
      "Yes! Your purchase includes lifetime updates for the major version you purchased. You'll receive all bug fixes, improvements, and new features within that major version at no additional cost.",
  },
  {
    question: "Which Filament version is supported?",
    answer:
      "Our plugins support Filament v4 and v5. We keep our plugins up to date with the latest Filament releases to ensure compatibility.",
  },
  {
    question: "Can I use the plugin on multiple projects?",
    answer:
      "Yes! A single license allows you to use the plugin on unlimited projects. There are no per-project or per-domain restrictions.",
  },
  {
    question: "How does the payment work?",
    answer:
      "Payments are securely processed through LemonSqueezy. You can pay with credit/debit card. After purchase, you'll receive immediate access to the plugin source code and documentation.",
  },
  {
    question: "When will the plugins be available?",
    answer:
      "Our plugins are currently in active development. Follow us on GitHub or reach out via email to stay updated on release dates.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="px-4 py-24">
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Everything you need to know about our plugins and licensing.
          </p>
        </div>

        <Accordion type="single" collapsible className="mt-12">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-base">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
