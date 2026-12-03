
import ProductDetailsPage from "../../../components/ProductDetailsPage";
import { products } from "../../../data/products";

export function generateStaticParams() {
  return products.map((product) => ({
    id: String(product.id),
  }));
}

export default async function Page({ params }) {
  const routeParams = await params;

  return (
    <ProductDetailsPage
      productId={routeParams.id}
    />
  );
}
