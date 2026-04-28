import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowUpRight01Icon } from "@hugeicons/core-free-icons";
export default function CategorySection() {
    return (
        <section className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
                <p className="text-lg tracking-widest text-black border border-neutral-400 rounded-full w-fit px-4 py-2">Collections</p>
                <h4 className="text-3xl font-semibold">Explore our Range of premium t-shirts designed for comfort, style, and everyday wear.</h4>
                <button className="px-5 py-3 bg-indigo-950 text-white rounded-full flex items-center gap-2">Explore More <HugeiconsIcon icon={ArrowUpRight01Icon} /></button>
            </div>
            <div className="rounded-3xl overflow-hidden h-72 bg-[url('https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center" />
        </section>
    )
}