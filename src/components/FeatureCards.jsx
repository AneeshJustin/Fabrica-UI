

export default function FeatureCards() {
    return (
        <section className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl bg-slate-900 text-white p-9 min-h-64 pt-10 text-2xl leading-tight">Modern Everyday Designs Clean,
                <span className="text-[#27497a]"> minimal styles made to match your daily vibe</span> ——  simple, stylish, and versatile.</div>
            <div className="rounded-3xl overflow-hidden min-h-64 bg-[url('https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=800&auto=format&fit=crop')] bg-cover bg-center flex items-center justify-center p-4 text-white"><div className="bg-white/10 backdrop-blur-lg rounded-3xl p-2">Private & Group Lessons</div>
            </div>
            <div className="rounded-3xl bg-gray-200 p-6 min-h-64">
                <div className="text-5xl font-semibold">1000+</div>
                <p className="text-black mt-2">Happy Customers</p>
                <p className="text-neutral-500 mt-2">Loved by the people who value comfort ,style and quality</p>
                <div className="mt-8 space-y-3 text-sm">
                    <div className="flex justify-between"><span>Minimal</span><span>95%</span></div>
                    <div className="flex justify-between"><span>Casual</span><span>78%</span></div>
                    <div className="flex justify-between"><span>Streetwear</span><span>70%</span></div>
                </div>
            </div>
        </section>
    )
}