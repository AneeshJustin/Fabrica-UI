export default function StatsSection() {
    return (
        <section>
            <h3 className="text-center text-xl mb-6">A few more facts about us in numbers</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div><div className="text-3xl font-semibold">1,000+</div><p className="text-sm text-neutral-500">T-shirts sold in last month</p></div>
                <div><div className="text-3xl font-semibold">500+</div><p className="text-sm text-neutral-500">Style Community</p></div>
                <div><div className="text-3xl font-semibold">20+</div><p className="text-sm text-neutral-500">Designs Launched</p></div>
                <div><div className="text-3xl font-semibold">100%</div><p className="text-sm text-neutral-500">Comfort Focus</p></div>
            </div>
            <hr className="border-gray-300 my-8" />
        </section>
    )
}