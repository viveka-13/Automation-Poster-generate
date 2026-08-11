import { BrandService } from "@/lib/services/brand.service";
import { CreatePosterForm } from "@/components/posters/create-poster-form";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Create Poster",
};

export default async function CreatePosterPage() {
  const brands = await BrandService.getBrands();

  if (brands.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center max-w-md mx-auto">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)] mb-2">
          Almost ready!
        </h1>
        <p className="text-[var(--color-text-secondary)] mb-8">
          To generate a poster, you first need to create a Brand. This helps the AI understand your colors, fonts, and automatically applies your logo.
        </p>
        <Link href="/brands/new">
          <Button size="lg">Create your first brand</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
          Create AI Poster
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-1">
          Describe what you need, and our AI Creative Director will design it using your brand identity.
        </p>
      </div>

      <CreatePosterForm brands={brands} />
    </div>
  );
}
