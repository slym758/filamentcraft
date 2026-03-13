import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions for using filacraft plugins and services.",
};

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms of Service" lastUpdated="March 13, 2026">
      <h2>1. Overview</h2>
      <p>
        These Terms of Service govern your purchase and use of digital products
        (plugins) sold by filacraft. By purchasing or using our plugins, you
        agree to these terms.
      </p>

      <h2>2. License</h2>
      <p>
        Upon purchase, you are granted a non-exclusive, non-transferable license
        to use the plugin in your projects. This license allows you to:
      </p>
      <ul>
        <li>Use the plugin on unlimited personal or commercial projects.</li>
        <li>Modify the plugin source code for your own use.</li>
      </ul>
      <p>You may <strong>not</strong>:</p>
      <ul>
        <li>
          Redistribute, resell, or share the plugin source code with third
          parties.
        </li>
        <li>
          Create derivative products based on our plugins for sale or
          distribution.
        </li>
        <li>Remove or alter any copyright notices included in the plugin.</li>
      </ul>

      <h2>3. Payments</h2>
      <p>
        All payments are processed securely through LemonSqueezy. Prices are
        listed in USD and are subject to applicable taxes. We offer one-time
        purchases with no recurring fees.
      </p>

      <h2>4. Updates & Support</h2>
      <p>
        Your purchase includes lifetime updates for the major version you
        purchased. We provide support via email at slym758@gmail.com. While
        we strive to respond promptly, response times may vary.
      </p>

      <h2>5. Refunds</h2>
      <p>
        All sales are final. As our products are digital goods delivered
        instantly, we do not offer refunds. If you experience a technical issue,
        please contact our support team and we will work to resolve it.
      </p>

      <h2>6. Disclaimer</h2>
      <p>
        Our plugins are provided &quot;as is&quot; without warranty of any kind.
        We do not guarantee that the plugins will be error-free or
        uninterrupted. We are not liable for any damages arising from the use of
        our plugins.
      </p>

      <h2>7. Changes to Terms</h2>
      <p>
        We reserve the right to modify these terms at any time. Changes will be
        posted on this page with an updated date. Continued use of our plugins
        after changes constitutes acceptance of the new terms.
      </p>

      <h2>8. Contact</h2>
      <p>
        For any questions about these terms, please contact us at{" "}
        <a
          href="mailto:slym758@gmail.com"
          className="text-primary hover:underline"
        >
          slym758@gmail.com
        </a>
        .
      </p>
    </PolicyLayout>
  );
}
