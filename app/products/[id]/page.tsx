import { notFound } from "next/navigation";
import products from "../../mock-data/products.json";

type Product = {
    id: number;
    name: string;
    price: number;
    image: string;
    description: string;
};

type Props = {
    params: { id: string } | Promise<{ id: string }>;
};

export default async function ProductPage({ params }: Props) {
    const { id: paramId } = await params;
    const id = Number(paramId);
    const product = products.find((p: Product) => p.id === id);

    if (!product) return notFound(); // 404 page

    return (
        <div className="product-page">
            <div className="product-image">
    <img src={product.image} alt={product.name} />
  </div>
  <div className="product-info">
    <h1>{product.name}</h1>
    <p>{product.description}</p>
    <b><u><h3 className="price">Price: ₹{product.price.toLocaleString("en-IN")}</h3></u></b>
    <a href="/products" className="back-link">
      Back to Products
    </a>
  </div>

</div>

    );
}
