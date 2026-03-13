import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Refund Policy",
  description:
    "Refund policy for filacraft digital products and plugins.",
};

export default function RefundPage() {
  return (
    <PolicyLayout title="Refund Policy" lastUpdated="March 13, 2026">
      <h2>Digital Products</h2>
      <p>
        All products sold by filacraft are digital goods delivered instantly
        upon purchase. Due to the nature of digital products, <strong>all
        sales are final</strong> and we do not offer refunds.
      </p>

      <h2>Technical Issues</h2>
      <p>
        If you experience a technical issue that prevents the plugin from
        functioning as described, please contact our support team. We are
        committed to resolving any technical problems and will work with you
        to find a solution.
      </p>

      <h2>Payment Processing</h2>
      <p>
        All payments are securely processed through LemonSqueezy, our
        third-party payment provider. LemonSqueezy handles all payment
        transactions, billing, and related inquiries in accordance with their
        own terms and policies.
      </p>

      <h2>Contact</h2>
      <p>
        If you have any questions about this policy or need assistance with a
        purchase, please contact us at{" "}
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
