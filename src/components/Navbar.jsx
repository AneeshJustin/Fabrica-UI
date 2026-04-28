import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
export default function Navbar() {
    return (
        <nav className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold">Fabrica</h1>
            <div className="hidden md:flex gap-6 text-sm text-neutral-600">
                <span>About Us</span><span>Products</span><span>Events</span><span>Blog</span><span>Contacts</span>
            </div>
            <button className="px-4 py-2 bg-indigo-950 text-white rounded-full text-sm flex items-center gap-2">Book now <HugeiconsIcon icon={ArrowUpRight01Icon} /></button>
        </nav>
    )
}