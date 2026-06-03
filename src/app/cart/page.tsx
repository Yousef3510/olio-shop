"use client";

import { useEffect, useState } from "react";

export default function CartPage() {
    const clearCart = () => {
        localStorage.removeItem("cart");
        setItems([]);
    };

    const [items, setItems] = useState<any[]>([]);

    useEffect(() => {
        const cart = localStorage.getItem("cart");

        if (cart) {
            setItems(JSON.parse(cart));
        }
    }, []);

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    const removeItem = (id: number) => {
        const updatedItems = items.filter(
            item => item.id !== id
        );

        setItems(updatedItems);

        localStorage.setItem(
            "cart",
            JSON.stringify(updatedItems)
        );
    };

    return (
        <main className="p-6">
            <h1 className="text-3xl font-bold mb-6">
                Winkelwagen
            </h1>

            <button
                className="mt-4 mb-4 border px-4 py-2 rounded cursor-pointer transition-all duration-300 hover:scale-105"
                onClick={clearCart}
            >
                Winkelwagen legen
            </button>

            {items.map((item) => (
                <div
                    key={item.id}
                    className="border p-4 mb-4">
                    <h2>{item.name}</h2>

                    <p>
                        Aantal: {item.quantity}
                    </p>

                    <p>
                        € {item.price}
                    </p>

                    <button
                        onClick={() => removeItem(item.id)}
                        className="border px-3 py-1 rounded mt-2 cursor-pointer"
                    >
                        Verwijderen
                    </button>
                </div>
            ))}

            <div className="mt-6 text-2xl font-bold">
                Totaal: € {total.toFixed(2)}
            </div>
        </main>
    );
}