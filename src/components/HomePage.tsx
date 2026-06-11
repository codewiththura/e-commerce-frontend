import { Container } from "./Container";
import { products as mockProducts } from "./../data/products";
import { useEffect, useState } from "react";
import { ProductGird } from "./ProductGrid";
import { CategoryFilter } from "./CategoryFilter";
import type { Product } from "../types";
import { Spinner } from "./Spinner";

export const HomePage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState("All");

  //   useEffect(() => {
  //     fetch("http://localhost:5000/api/products")
  //       .then((res) => res.json())
  //       .then((data) => {
  //         setProducts(data);
  //         setLoading(false);
  //       })
  //       .catch((err) => {
  //         setError(err.message);
  //         setLoading(false);
  //       });
  //   }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProducts(mockProducts);
      setLoading(false);
      setError(null);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  const uniqueCategories = Array.from(new Set(products.map((p) => p.category)));

  const categories = ["All", ...uniqueCategories];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  if (loading) {
    return (
      <Container>
        <Spinner />
      </Container>
    );
  }

  if (error) {
    return (
      <Container>
        <p>Something wents wrong!</p>
      </Container>
    );
  }

  return (
    <Container>
      <h1 className="text-2xl font-medium text-neutral-900 mb-2 mt-4">
        Simple Goods, Thoughtfully Made
      </h1>
      <p className="text-neutral-500 mb-6">
        Neutral tones, everyday essentials
      </p>
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />
      <ProductGird products={filteredProducts} />
    </Container>
  );
};
