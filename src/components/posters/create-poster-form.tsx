"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Sparkles, Image as ImageIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { FileUpload } from "@/components/ui/file-upload";
import { generatePosterAction } from "@/app/actions/posters";
import { Avatar } from "@/components/ui/avatar";

interface Brand {
  id: string;
  name: string;
  default_logo?: {
    file_url?: string;
  };
}

interface CreatePosterFormProps {
  brands: Brand[];
}

export function CreatePosterForm({ brands }: CreatePosterFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedBrandId, setSelectedBrandId] = useState(brands[0]?.id || "");
  const [overrideLogo, setOverrideLogo] = useState<File | null>(null);
  const [setAsDefault, setSetAsDefault] = useState(false);

  const selectedBrand = brands.find((b) => b.id === selectedBrandId);
  const hasDefaultLogo = !!selectedBrand?.default_logo?.file_url;
  
  // Rule 3: If no logo exists at all (no default and no upload), clearly warn.
  const isLogoMissing = !hasDefaultLogo && !overrideLogo;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    
    if (isLogoMissing) {
      toast.error("Please upload a logo or select a brand that has a default logo.");
      return;
    }

    setIsLoading(true);
    const formData = new FormData(event.currentTarget);
    
    // Append the state variables that might not be standard inputs
    formData.append("brandId", selectedBrandId);
    formData.append("setAsDefault", setAsDefault.toString());
    
    if (overrideLogo) {
      formData.append("logoFile", overrideLogo);
    }

    try {
      const { data, error } = await generatePosterAction(formData);
      
      if (error) {
        toast.error(error);
      } else if (data) {
        toast.success("AI is now designing your poster!");
        // Redirect to dashboard until history/job view page is built
        router.push("/dashboard");
      }
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Failed to start generation");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-6">
          {/* Content Request */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-[var(--color-text)]">
              What kind of poster do you need? *
            </label>
            <Textarea
              name="content"
              placeholder="e.g. A promotional poster for our Summer Sale offering 50% off all shoes. Make it energetic and target young adults. Must include the text 'Walk on Sunshine'."
              rows={5}
              required
              className="text-base"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-[var(--color-border-subtle)]">
            {/* Brand Selection */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-[var(--color-text)]">
                Brand Identity *
              </label>
              
              <Select
                value={selectedBrandId}
                onChange={(e) => setSelectedBrandId(e.target.value)}
                options={brands.map(b => ({ value: b.id, label: b.name }))}
              />

              <div className="p-4 bg-[var(--color-bg-subtle)] rounded-lg border border-[var(--color-border-subtle)]">
                <p className="text-xs font-semibold text-[var(--color-text-secondary)] mb-3 uppercase tracking-wider">
                  Logo Priority System
                </p>
                
                {hasDefaultLogo && !overrideLogo && (
                  <div className="flex items-center gap-3 text-sm text-[var(--color-text)]">
                    <Avatar src={selectedBrand?.default_logo?.file_url} fallback="B" size="md" />
                    <span>Using the default logo for <strong>{selectedBrand?.name}</strong></span>
                  </div>
                )}
                
                {!hasDefaultLogo && !overrideLogo && (
                  <div className="text-sm text-[var(--color-error)] font-medium">
                    ⚠️ No default logo exists for this brand. You must upload one below.
                  </div>
                )}
                
                {overrideLogo && (
                  <div className="text-sm text-[var(--color-primary)] font-medium">
                    ✨ Using a custom logo for this poster.
                  </div>
                )}
              </div>
            </div>

            {/* Poster Specs */}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--color-text)]">
                  Platform / Format *
                </label>
                <Select
                  name="platform"
                  options={[
                    { value: 'instagram_portrait', label: 'Instagram Portrait (1080x1350)' },
                    { value: 'instagram_square', label: 'Instagram Square (1080x1080)' },
                    { value: 'instagram_story', label: 'Instagram Story (1080x1920)' },
                    { value: 'facebook_post', label: 'Facebook Post (1200x630)' },
                    { value: 'twitter_post', label: 'X/Twitter Post (1200x675)' },
                    { value: 'linkedin_post', label: 'LinkedIn Post (1200x627)' },
                    { value: 'print_a4', label: 'Print A4 (2480x3508)' },
                  ]}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-[var(--color-text)]">
                  Variations *
                </label>
                <Select
                  name="numVariations"
                  options={[
                    { value: '1', label: '1 Design' },
                    { value: '2', label: '2 Variations' },
                    { value: '3', label: '3 Variations' },
                  ]}
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            <h3 className="font-semibold text-[var(--color-text)] flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-[var(--color-primary)]" />
              Custom Logo (Optional)
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Upload a specific logo for this poster. If provided, it overrides the brand&apos;s default logo.
            </p>
            
            <FileUpload
              accept="image/png,image/svg+xml"
              label="Upload Custom Logo"
              hint="Overrides the default brand logo for this poster only."
              onFileSelect={(f) => setOverrideLogo(f)}
              onFileClear={() => setOverrideLogo(null)}
            />

            {overrideLogo && (
              <label className="flex items-center gap-2 mt-4 cursor-pointer text-sm font-medium text-[var(--color-text)] bg-[var(--color-bg-subtle)] p-3 rounded-lg border border-[var(--color-border-subtle)]">
                <input 
                  type="checkbox" 
                  className="rounded border-[var(--color-border)] text-[var(--color-primary)] focus:ring-[var(--color-primary)] h-4 w-4"
                  checked={setAsDefault}
                  onChange={(e) => setSetAsDefault(e.target.checked)}
                />
                Set this as the permanent default logo for {selectedBrand?.name}
              </label>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end pt-4">
        <Button 
          type="submit" 
          size="lg" 
          isLoading={isLoading} 
          leftIcon={<Sparkles className="w-5 h-5" />}
          className="w-full sm:w-auto px-8"
        >
          Generate Poster Specs
        </Button>
      </div>
    </form>
  );
}
