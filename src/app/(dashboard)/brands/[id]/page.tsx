import { notFound } from "next/navigation";
import { BrandService } from "@/lib/services/brand.service";
import { BrandForm } from "@/components/brands/brand-form";

export const metadata = {
  title: "Edit Brand",
};

interface EditBrandPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditBrandPage({ params }: EditBrandPageProps) {
  const { id } = await params;
  
  let brand;
  try {
    brand = await BrandService.getBrandById(id);
  } catch (error) {
    notFound();
  }
  
  if (!brand) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
          Edit Brand
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-1">
          Update your brand identity settings.
        </p>
      </div>

      <BrandForm initialData={brand} />
    </div>
  );
}
