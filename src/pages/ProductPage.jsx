


import { useParams, Link } from "react-router-dom";
import products from "../data/products";

function ProductPage() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found</h2>;
  }

  return (
    <div className="container">
      <h1>{product.title}</h1>

      <p>Category: {product.category}</p>

      <p>Price: Rs. {product.price}</p>

      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default ProductPage;
