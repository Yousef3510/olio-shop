import { products } from "@/data/product" ;
import AddToCartButton from "@/components/AddToCartButton";
export default async function ProductDetail({
                                                params,
                                            }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;

    const product = products.find(
        (p) => p.id === Number(id)
    );

    if (!product) {
        return <h1>Product niet gevonden</h1>;
    }

    return (
        <main className="p-6">

            <h1 className="text-3xl font-bold">
                {product.name}
            </h1>

            <p className="mt-4">
                {product.description}
            </p>

            <p className="mt-4 text-xl font-bold">
                € {product.price}
            </p>

            <p>
                <AddToCartButton product={product} />
            </p>
        </main>
    );
}