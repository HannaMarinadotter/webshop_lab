import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../types";

function ProductPage() {
  const { id } = useParams();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);

      try {
        const res = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        const data: Product = await res.json();

        setProduct(data);

        setTitle(data.title);
        setPrice(data.price.toString());
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleDelete = async () => {
    try {
      await fetch(`https://fakestoreapi.com/products/${id}`, {
        method: "DELETE",
      });

      alert("Product deleted");
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async () => {
    try {
      const res = await fetch(
        `https://fakestoreapi.com/products/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            price,
          }),
        }
      );

      const updatedProduct = await res.json();

      setProduct(updatedProduct);

      setIsEditing(false);
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!product) {
    return <p>No product found</p>;
  }

  return (
    <div>
      {isEditing ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <button onClick={handleUpdate}>Save</button>
        </>
      ) : (
        <>
          <h1>{product.title}</h1>

          <img src={product.image} alt={product.title} width="200" />

          <p>{product.description}</p>

          <p>{product.price} $</p>
        </>
      )}

      <button onClick={() => setIsEditing(!isEditing)}>
        Edit Product
      </button>

      <button onClick={handleDelete}>Delete Product</button>
    </div>
  );
}

export default ProductPage;
