import type { Metadata } from "next";
import { PolicyLayout } from "@/components/policy-layout";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how filacraft collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="March 13, 2026">
      <h2>1. Information We Collect</h2>
      <p>
        When you purchase a plugin from filacraft, we collect the following
        information:
      </p>
      <ul>
        <li>
          <strong>Email address</strong> — used for order confirmation, license
          delivery, and support communication.
        </li>
        <li>
          <strong>Name</strong> — as provided during checkout.
        </li>
      </ul>
      <p>
        We do <strong>not</strong> collect or store payment card details. All
        payment processing is handled securely by our payment provider,
        LemonSqueezy.
      </p>

      <h2>2. How We Use Your Information</h2>
      <p>We use the information collected to:</p>
      <ul>
        <li>Deliver your purchased plugins and license keys.</li>
        <li>Provide customer support and respond to inquiries.</li>
        <li>
          Send important updates about your purchased plugins (e.g., security
          patches, major updates).
        </li>
      </ul>
      <p>
        We will never sell, rent, or share your personal information with third
        parties for marketing purposes.
      </p>

      <h2>3. Third-Party Services</h2>
      <p>We use the following third-party services:</p>
      <ul>
        <li>
          <strong>LemonSqueezy</strong> — for payment processing and order
          management. LemonSqueezy processes your payment information in
          accordance with their own privacy policy.
        </li>
        <li>
          <strong>Vercel</strong> — for website hosting. Vercel may collect
          standard web server logs including IP addresses.
        </li>
      </ul>

      <h2>4. Cookies</h2>
      <p>
        Our website uses minimal cookies necessary for the functioning of the
        site. We do not use tracking cookies or third-party analytics cookies. If
        we implement analytics in the future, we will update this policy
        accordingly.
      </p>

      <h2>5. Data Retention</h2>
      <p>
        We retain your personal information for as long as necessary to provide
        you with our services and as required by applicable laws. If you wish to
        have your data deleted, please contact us.
      </p>

      <h2>6. Your Rights</h2>
      <p>You have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you.</li>
        <li>Request correction of inaccurate data.</li>
        <li>Request deletion of your data.</li>
        <li>Withdraw consent for data processing.</li>
      </ul>

      <h2>7. Contact</h2>
      <p>
        If you have questions about this privacy policy or your personal data,
        please contact us at{" "}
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
