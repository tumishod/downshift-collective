import type { Metadata } from "next";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Downshift Collective.",
};

export default function PrivacyPage() {
  return (
    <section className="section-padding pt-36">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          eyebrow="Legal"
          title="Privacy Policy"
          description="This placeholder policy explains how Downshift Collective handles visitor information and contact submissions."
          align="left"
        />

        <div className="mt-10 space-y-8 text-surface-300">
          <div>
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
              Information We Collect
            </h2>
            <p className="mt-3 leading-relaxed text-surface-400">
              We may collect contact details you provide through inquiry forms,
              including your name, email address, phone number, and project
              information.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
              How We Use Information
            </h2>
            <p className="mt-3 leading-relaxed text-surface-400">
              Submitted information is used to respond to inquiries, prepare
              proposals, communicate project updates, and improve our services.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
              Third-Party Services
            </h2>
            <p className="mt-3 leading-relaxed text-surface-400">
              This site may rely on third-party tools for hosting, analytics,
              and media delivery. Their privacy practices may also apply.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
