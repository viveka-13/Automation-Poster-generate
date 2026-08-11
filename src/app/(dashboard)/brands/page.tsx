import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandService } from "@/lib/services/brand.service";
import { BrandCard } from "@/components/brands/brand-card";

export const metadata = {
  title: "My Brands",
};

export default async function BrandsPage() {
  const brands = await BrandService.getBrands();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
            My Brands
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-1">
            Manage your brand identities for AI poster generation.
          </p>
        </div>
        <Link href="/brands/new">
          <Button leftIcon={<PlusCircle className="w-4 h-4" />}>
            New Brand
          </Button>
        </Link>
      </div>

      {brands.length === 0 ? (
        <div className="text-center py-20 bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl">
          <div className="w-16 h-16 rounded-full bg-[var(--color-bg-muted)] flex items-center justify-center mx-auto mb-4">
            <PlusCircle className="w-8 h-8 text-[var(--color-text-muted)]" />
          </div>
          <h3 className="text-lg font-medium text-[var(--color-text)] mb-2">No brands yet</h3>
          <p className="text-[var(--color-text-secondary)] mb-6 max-w-sm mx-auto">
            Create your first brand to easily apply logos and colors to your generated posters.
          </p>
          <Link href="/brands/new">
            <Button>Create your first brand</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {brands.map((brand) => (
            <BrandCard key={brand.id} brand={brand} />
          ))}
        </div>
      )}
    </div>
  );
}
