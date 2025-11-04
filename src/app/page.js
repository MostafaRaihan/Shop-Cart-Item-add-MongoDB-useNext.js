import ProductCard from "./component/ProductCard";

const Shop = async () => {
  const res = await fetch(`http://localhost:3000/api/products`,{ next: {tags: ['products']} });
  const data = await res.json()

  return (
    <div style={{ padding: "2rem" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
        {data?.data.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Shop;
