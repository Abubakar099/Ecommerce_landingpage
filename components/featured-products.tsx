import ProductDisplay from './product_display';

export async function FeaturedProducts() {
  const response = await fetch('https://dummyjson.com/products', {
    next: { revalidate: 3600 }
  });

  const data = await response.json();
  const products = data.products;
  // console.log('Fetched products:', products);

  return (
    <section className="w-full py-20 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col gap-4">
           <h2 className="text-3xl sm:text-4xl font-bold">Our Best Sellers</h2>
        </div>

        {/* Pass the data to the Client Component */}
        <ProductDisplay allProducts={products} />
      </div>
    </section>
  );
}