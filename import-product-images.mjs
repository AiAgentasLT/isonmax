import { createClient } from '@supabase/supabase-js';
import { CATALOG } from './src/data/catalog.ts';
import * as fs from 'fs';

// Load environment variables from .env file
const envFile = fs.readFileSync('.env', 'utf-8');
const envVars = {};
envFile.split('\n').forEach(line => {
  const match = line.match(/^([^=]+)=(.*)$/);
  if (match) {
    envVars[match[1].trim()] = match[2].trim();
  }
});

const supabaseUrl = envVars.VITE_SUPABASE_URL;
const supabaseKey = envVars.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase credentials');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function importProductImages() {
  console.log('Starting product images import...\n');

  let successCount = 0;
  let errorCount = 0;
  let skipCount = 0;

  // Flatten all products from all categories
  const allProducts = CATALOG.flatMap(category => category.products);

  console.log(`Found ${allProducts.length} products in catalog\n`);

  for (const product of allProducts) {
    const slug = product.slug;
    const images = product.images || [];

    if (images.length === 0) {
      skipCount++;
      continue;
    }

    console.log(`Processing: ${product.nameLt} (${slug})`);
    console.log(`  Images found: ${images.length}`);

    // Find product in database by slug
    const { data: dbProduct, error: findError } = await supabase
      .from('products')
      .select('id')
      .eq('slug', slug)
      .maybeSingle();

    if (findError || !dbProduct) {
      console.log(`  ❌ Product not found in database: ${slug}`);
      errorCount++;
      continue;
    }

    const productId = dbProduct.id;

    // Delete existing images for this product
    await supabase
      .from('product_images')
      .delete()
      .eq('product_id', productId);

    // Insert new images
    const imageRecords = images.map((url, index) => ({
      product_id: productId,
      url: url,
      order: index
    }));

    const { error: insertError } = await supabase
      .from('product_images')
      .insert(imageRecords);

    if (insertError) {
      console.log(`  ❌ Error inserting images: ${insertError.message}`);
      errorCount++;
    } else {
      console.log(`  ✅ Inserted ${images.length} images`);
      successCount++;
    }

    console.log('');
  }

  console.log('\n=================================');
  console.log('Import Summary:');
  console.log(`  ✅ Success: ${successCount}`);
  console.log(`  ❌ Errors: ${errorCount}`);
  console.log(`  ⏭️  Skipped (no images): ${skipCount}`);
  console.log('=================================');
}

importProductImages().catch(console.error);
