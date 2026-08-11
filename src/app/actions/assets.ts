"use server";

import { revalidatePath } from "next/cache";
import { AssetService } from "@/lib/services/asset.service";

export async function uploadAssetAction(formData: FormData) {
  try {
    const file = formData.get("file") as File;
    const brandId = formData.get("brandId") as string;
    const type = formData.get("type") as "logo" | "watermark" | "image" | "icon";
    const setAsDefault = formData.get("setAsDefault") === "true";

    if (!file || !brandId || !type) {
      return { data: null, error: "Missing required fields" };
    }

    const asset = await AssetService.uploadAsset(brandId, file, type, setAsDefault);
    
    revalidatePath("/brands");
    revalidatePath(`/brands/${brandId}`);
    return { data: asset, error: null };
  } catch (error: unknown) {
    console.error("Error uploading asset:", error);
    const message = error instanceof Error ? error.message : "Failed to upload asset";
    return { data: null, error: message };
  }
}

export async function deleteAssetAction(assetId: string, brandId: string) {
  try {
    await AssetService.deleteAsset(assetId);
    
    revalidatePath("/brands");
    revalidatePath(`/brands/${brandId}`);
    return { error: null };
  } catch (error: unknown) {
    console.error("Error deleting asset:", error);
    const message = error instanceof Error ? error.message : "Failed to delete asset";
    return { error: message };
  }
}
