import ProductCard from "./ProductCard";
function ProductGrid() {
  return (
    <main>
      <h2>Nasze Produkty</h2>
    <section className="product-grid">
      <ProductCard />
      <ProductCard />
      <ProductCard />
    </section>
    </main>
  );
}
export default ProductGrid;