import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page Not Found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="text-center">
        <p className="font-[family-name:var(--font-outfit)] text-8xl font-bold text-brand-500/20">
          404
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-outfit)] text-3xl font-bold text-white">
          Page Not Found
        </h1>
        <p className="mt-2 text-surface-400">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-8">
          <Button href="/">Back to Home</Button>
        </div>
      </div>
    </section>
  );
}
