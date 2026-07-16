import type { Metadata } from "next";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Downshift Collective.",
};

export default function TermsPage() {
  return (
    <section className="section-padding pt-36">
      <div className="mx-auto max-w-4xl">
        <SectionTitle
          eyebrow="Legal"
          title="Terms of Service"
          description="This placeholder page outlines the general terms for using the Downshift Collective website and making service inquiries."
          align="left"
        />

        <div className="mt-10 space-y-8 text-surface-300">
          <div>
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
              Website Use
            </h2>
            <p className="mt-3 leading-relaxed text-surface-400">
              Content on this website is provided for general information about
              our automotive and marketing services and may change without
              notice.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
              Service Inquiries
            </h2>
            <p className="mt-3 leading-relaxed text-surface-400">
              Submitting an inquiry does not create a binding agreement.
              Project timelines, pricing, and deliverables are finalized
              separately in a written proposal or contract.
            </p>
          </div>

          <div>
            <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-bold text-white">
              Intellectual Property
            </h2>
            <p className="mt-3 leading-relaxed text-surface-400">
              Branding, visual assets, written content, and design elements on
              this site remain the property of Downshift Collective or their
              respective owners unless otherwise stated.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
