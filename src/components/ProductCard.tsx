import Link from "next/link";
import { Product } from "@/types/product";
import Image from "next/image";

type Props = {
    product: Product;
};

export default function ProductCard({ product }: Props) {
    return (
        <Link href={`/products/${product.id}`}>
            <div className="border p-4 rounded hover:shadow-md">
                <h2 className="text-xl font-semibold">
                    {product.name}
                </h2>

                <p>{product.description}</p>

                <p className="font-bold mt-2">
                    € {product.price}
                </p>
            </div>
        </Link>
    );
}