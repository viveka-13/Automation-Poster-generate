"use server";

import { revalidatePath } from "next/cache";
import { BrandService } from "@/lib/services/brand.service";
import { CreateBrandInput, UpdateBrandInput, createBrandSchema, updateBrandSchema } from "@/lib/validations";

export async function createBrandAction(input: CreateBrandInput) {
  try {
    const validatedData = createBrandSchema.parse(input);
    const brand = await BrandService.createBrand(validatedData);
    
    revalidatePath("/brands");
    return { data: brand, error: null };
  } catch (error: unknown) {
    console.error("Error creating brand:", error);
    const message = error instanceof Error ? error.message : "Failed to create brand";
    return { data: null, error: message };
  }
}

export async function updateBrandAction(id: string, input: UpdateBrandInput) {
  try {
    const validatedData = updateBrandSchema.parse(input);
    const brand = await BrandService.updateBrand(id, validatedData);
    
    revalidatePath("/brands");
    revalidatePath(`/brands/${id}`);
    return { data: brand, error: null };
  } catch (error: unknown) {
    console.error("Error updating brand:", error);
    const message = error instanceof Error ? error.message : "Failed to update brand";
    return { data: null, error: message };
  }
}

export async function deleteBrandAction(id: string) {
  try {
    await BrandService.deleteBrand(id);
    revalidatePath("/brands");
    return { error: null };
  } catch (error: unknown) {
    console.error("Error deleting brand:", error);
    const message = error instanceof Error ? error.message : "Failed to delete brand";
    return { error: message };
  }
}
