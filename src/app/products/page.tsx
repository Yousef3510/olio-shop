import { products } from "@/data/product"  ;
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default function ProductsPage() {
    return (
        <main className="p-6">
            <h1 className="text-3xl font-bold mb-6">
                Onze Producten
            </h1>

                <div className="grid gap-4">

                    {products.map((product) => (

                        // eslint-disable-next-line react/jsx-key
                        <Link href={`/products/${product.id}`} passHref>
                             <ProductCard
                                key={product.id}
                                product={product}
                            />
                        </Link>
                        ))}
                </div>
        </main>
    );
}