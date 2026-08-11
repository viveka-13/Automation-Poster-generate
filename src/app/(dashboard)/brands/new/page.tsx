import { BrandForm } from "@/components/brands/brand-form";

export const metadata = {
  title: "Create Brand",
};

export default function NewBrandPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
          Create New Brand
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-1">
          Set up a new brand identity to use in your posters.
        </p>
      </div>

      <BrandForm />
    </div>
  );
}
