import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="p-4 border-b">
            <div className="flex gap-6">
                <Link href="/">Home</Link>
                <Link href="/products">Producten</Link>
                <Link href="/cart">Winkelwagen</Link>
                <Link href="/contact">Contact</Link>
            </div>
        </nav>)
}