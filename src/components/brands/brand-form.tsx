"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Save, Trash2, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { createBrandAction, updateBrandAction, deleteBrandAction } from "@/app/actions/brands";
import { uploadAssetAction } from "@/app/actions/assets";
import { FileUpload } from "@/components/ui/file-upload";

interface BrandFormProps {
  initialData?: Record<string, unknown> & {
    id: string;
    name: string;
    industry?: string;
    primary_color?: string;
    secondary_color?: string;
    accent_color?: string;
    description?: string;
    website?: string;
    default_logo?: { file_url?: string };
  };
}

export function BrandForm({ initialData }: BrandFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  
  // Color state
  const [primaryColor, setPrimaryColor] = useState(initialData?.primary_color || "#1a1a2e");
  const [secondaryColor, setSecondaryColor] = useState(initialData?.secondary_color || "#16213e");
  const [accentColor, setAccentColor] = useState(initialData?.accent_color || "#e94560");
  
  // Logo state
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const isEditing = !!initialData;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const brandData = {
      name: formData.get("name") as string,
      industry: formData.get("industry") as string,
      description: formData.get("description") as string,
      website: formData.get("website") as string,
      primary_color: primaryColor,
      secondary_color: secondaryColor,
      accent_color: accentColor,
    };

    try {
      let brandId = initialData?.id;

      // 1. Save Brand Data
      if (isEditing && brandId) {
        const { error } = await updateBrandAction(brandId, brandData);
        if (error) throw new Error(error);
      } else {
        const { data, error } = await createBrandAction(brandData);
        if (error || !data) throw new Error(error || "Failed to create");
        brandId = data.id;
      }

      // 2. Upload Logo if selected
      if (logoFile && brandId) {
        const uploadData = new FormData();
        uploadData.append("file", logoFile);
        uploadData.append("brandId", brandId);
        uploadData.append("type", "logo");
        uploadData.append("setAsDefault", "true");
        
        const { error: uploadError } = await uploadAssetAction(uploadData);
        if (uploadError) {
          toast.error("Brand saved, but failed to upload logo: " + uploadError);
        }
      }

      toast.success(`Brand successfully ${isEditing ? "updated" : "created"}`);
      router.push("/brands");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "An error occurred";
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDelete() {
    if (!isEditing || !confirm("Are you sure you want to delete this brand?")) return;
    
    setIsDeleting(true);
    try {
      const { error } = await deleteBrandAction(initialData.id);
      if (error) throw new Error(error);
      
      toast.success("Brand deleted");
      router.push("/brands");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Failed to delete brand";
      toast.error(message);
      setIsDeleting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      <div className="flex items-center justify-between">
        <Button variant="ghost" type="button" onClick={() => router.push("/brands")} leftIcon={<ArrowLeft className="w-4 h-4" />}>
          Back to Brands
        </Button>
        <div className="flex gap-2">
          {isEditing && (
            <Button type="button" variant="danger" onClick={handleDelete} isLoading={isDeleting} leftIcon={<Trash2 className="w-4 h-4" />}>
              Delete
            </Button>
          )}
          <Button type="submit" isLoading={isLoading} leftIcon={<Save className="w-4 h-4" />}>
            {isEditing ? "Save Changes" : "Create Brand"}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Details */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Brand Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input
                name="name"
                label="Brand Name *"
                placeholder="Acme Corp"
                defaultValue={initialData?.name}
                required
              />
              <Input
                name="industry"
                label="Industry"
                placeholder="e.g. Real Estate, E-commerce, Tech"
                defaultValue={initialData?.industry}
              />
              <Textarea
                name="description"
                label="Brand Description"
                placeholder="What does your brand do? This helps the AI generate more relevant designs."
                defaultValue={initialData?.description}
                rows={4}
              />
              <Input
                name="website"
                label="Website URL"
                type="url"
                placeholder="https://example.com"
                defaultValue={initialData?.website}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Brand Colors</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium">Primary Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-10 h-10 rounded border-0 p-0 cursor-pointer"
                  />
                  <Input 
                    value={primaryColor} 
                    onChange={(e) => setPrimaryColor(e.target.value)} 
                    className="font-mono"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium">Secondary Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={(e) => setSecondaryColor(e.target.value)}
                    className="w-10 h-10 rounded border-0 p-0 cursor-pointer"
                  />
                  <Input 
                    value={secondaryColor} 
                    onChange={(e) => setSecondaryColor(e.target.value)} 
                    className="font-mono"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium">Accent Color</label>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-10 h-10 rounded border-0 p-0 cursor-pointer"
                  />
                  <Input 
                    value={accentColor} 
                    onChange={(e) => setAccentColor(e.target.value)} 
                    className="font-mono"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Assets */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Default Logo</CardTitle>
            </CardHeader>
            <CardContent>
              <FileUpload
                accept="image/png,image/jpeg,image/svg+xml"
                label="Upload Logo (PNG, SVG, JPG)"
                hint="Transparent PNG or SVG recommended. Max 5MB."
                preview={initialData?.default_logo?.file_url}
                onFileSelect={(file) => setLogoFile(file)}
                onFileClear={() => setLogoFile(null)}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
