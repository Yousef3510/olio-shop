"use client";

import { Product } from "@/types/product";
import { useState } from "react";
type Props = {
    product: Product;
};

export default function AddToCartButton({ product }: Props) {
    const [added, setAdded] = useState(false);
    const addToCart = () => {
        const cart = localStorage.getItem("cart");

        const items = cart ? JSON.parse(cart) : [];

        const existingItem = items.find(
            (item: any) => item.id === product.id
        );

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            items.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
            });
        }

        localStorage.setItem(
            "cart",
            JSON.stringify(items)
        );

        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1500);

        console.log(items);
    };

    return (
        <button
            onClick={addToCart}
            className="mt-4 border px-4 py-2 rounded cursor-pointer hover:bg-gray-400 transition"
        >
            {added ? "✓ Toegevoegd" : "Toevoegen aan winkelwagen"}
        </button>
    );
}