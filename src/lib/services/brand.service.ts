import { createClient } from '@/lib/supabase/server';
import { CreateBrandInput, UpdateBrandInput } from '@/lib/validations';

export class BrandService {
  /**
   * Get all brands for the current user
   */
  static async getBrands() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    const { data, error } = await supabase
      .from('brands')
      .select(`
        *,
        default_logo:brand_assets!fk_default_logo(*)
      `)
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  /**
   * Get a single brand by ID
   */
  static async getBrandById(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    const { data, error } = await supabase
      .from('brands')
      .select(`
        *,
        default_logo:brand_assets!fk_default_logo(*),
        assets:brand_assets!brand_id(*)
      `)
      .eq('id', id)
      .eq('user_id', user.id)
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Create a new brand
   */
  static async createBrand(input: CreateBrandInput) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    const { data, error } = await supabase
      .from('brands')
      .insert({
        ...input,
        user_id: user.id,
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Update an existing brand
   */
  static async updateBrand(id: string, input: UpdateBrandInput) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    const { data, error } = await supabase
      .from('brands')
      .update(input)
      .eq('id', id)
      .eq('user_id', user.id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  /**
   * Delete a brand
   */
  static async deleteBrand(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
      .from('brands')
      .delete()
      .eq('id', id)
      .eq('user_id', user.id);

    if (error) throw error;
    return true;
  }
}
