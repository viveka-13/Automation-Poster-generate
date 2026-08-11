import { createClient } from '@/lib/supabase/server';
import { v4 as uuidv4 } from 'uuid';

export class AssetService {
  /**
   * Upload an asset to Supabase Storage and create a record in brand_assets
   */
  static async uploadAsset(
    brandId: string, 
    file: File, 
    type: 'logo' | 'watermark' | 'image' | 'icon',
    setAsDefault: boolean = false
  ) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    // 1. Verify brand belongs to user
    const { data: brand, error: brandError } = await supabase
      .from('brands')
      .select('id')
      .eq('id', brandId)
      .eq('user_id', user.id)
      .single();

    if (brandError || !brand) throw new Error('Brand not found or unauthorized');

    // 2. Upload to storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${brandId}/${type}_${uuidv4()}.${fileExt}`;
    const bucketName = 'brand-assets';

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from(bucketName)
      .upload(fileName, file, {
        cacheControl: '3600',
        upsert: false,
      });

    if (uploadError) throw uploadError;

    // 3. Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from(bucketName)
      .getPublicUrl(fileName);

    // 4. Create asset record
    const { data: assetData, error: assetError } = await supabase
      .from('brand_assets')
      .insert({
        brand_id: brandId,
        user_id: user.id,
        type,
        file_url: publicUrl,
        file_name: file.name,
        file_size: file.size,
        mime_type: file.type,
        is_default: setAsDefault
      })
      .select()
      .single();

    if (assetError) {
      // Rollback storage upload if DB insert fails
      await supabase.storage.from(bucketName).remove([fileName]);
      throw assetError;
    }

    // 5. Update brand if set as default
    if (setAsDefault) {
      const updateField = type === 'logo' ? 'default_logo_asset_id' : 
                          type === 'watermark' ? 'watermark_asset_id' : null;
      
      if (updateField) {
        // Unset previous defaults
        await supabase
          .from('brand_assets')
          .update({ is_default: false })
          .eq('brand_id', brandId)
          .eq('type', type)
          .neq('id', assetData.id);

        // Set on brand table
        await supabase
          .from('brands')
          .update({ [updateField]: assetData.id })
          .eq('id', brandId);
      }
    }

    return assetData;
  }

  /**
   * Delete an asset from storage and DB
   */
  static async deleteAsset(assetId: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) throw new Error('Unauthorized');

    // 1. Get asset details
    const { data: asset, error: fetchError } = await supabase
      .from('brand_assets')
      .select('*')
      .eq('id', assetId)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !asset) throw new Error('Asset not found or unauthorized');

    // 2. Extract filename from URL (assuming format: .../public/brand-assets/[filename])
    const urlParts = asset.file_url.split('/brand-assets/');
    if (urlParts.length > 1) {
      const filePath = urlParts[1];
      // 3. Delete from storage
      await supabase.storage.from('brand-assets').remove([filePath]);
    }

    // 4. Delete from DB
    const { error: deleteError } = await supabase
      .from('brand_assets')
      .delete()
      .eq('id', assetId);

    if (deleteError) throw deleteError;

    return true;
  }
}
