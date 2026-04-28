export default function HeroSection() {
    return (
        <section className="relative rounded-3xl overflow-hidden h-96 bg-[url('https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center">
            <div className="absolute inset-0 bg-black/25" />
            <div className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-8">
                <h2 className="text-5xl font-light max-w-2xl">Express Your True Style Today. All In One Place</h2>
                <p className="mt-4 max-w-xl text-sm text-white/80">Find trendy and quality clothes designed to build a confident look every day.</p>
                <button className="bg-white/10 backdrop-blur-lg border border-white/20 shadow-lg text-white px-5 py-2 rounded-full mt-6">Discover more</button>
            </div>
        </section>
    )
}