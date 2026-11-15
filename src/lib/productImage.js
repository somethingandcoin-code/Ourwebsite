/**
 * Prefer Studio cloud URLs when present on a product object.
 * Website can also fetch https://<studio>/api/generations or
 * query Supabase table public.studio_generations (anon read).
 */
export function productImage(product) {
  return (
    product?.studioImageWebp ||
    product?.studioImageJpeg ||
    product?.studio_image_webp ||
    product?.studio_image_jpeg ||
    product?.webp ||
    product?.jpeg ||
    product?.image ||
    null
  );
}

export function productGallery(product) {
  const primary = productImage(product);
  const gallery = Array.isArray(product?.gallery) ? product.gallery : [];
  if (!primary) return gallery;
  return [primary, ...gallery.filter((u) => u !== primary)];
}
