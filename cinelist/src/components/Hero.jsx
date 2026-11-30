const BULB_COUNT = 14

function BulbRow() {
  return (
    <div className="flex justify-between px-2" aria-hidden="true">
      {Array.from({ length: BULB_COUNT }, (_, i) => (
        <span
          key={i}
          className="bulb size-2.5 rounded-full bg-marquee shadow-[0_0_10px_var(--color-marquee)]"
          style={{ animationDelay: `${(i % 2) * 0.8}s` }}
        />
      ))}
    </div>
  )
}

function Hero({ totalMovies, totalGenres }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:px-6 sm:pt-16 lg:px-8">
      <div className="max-w-3xl rounded-2xl border-2 border-marquee/60 bg-velvet px-6 py-6 sm:px-10 sm:py-8">
        <BulbRow />
        <h1 className="my-6 font-display text-5xl leading-[0.95] font-extrabold text-screen sm:text-7xl">
          Find tonight&rsquo;s movie before the seats run out
        </h1>
        <BulbRow />
      </div>

      <p className="mt-6 max-w-xl text-lg leading-relaxed text-dim">
        {totalMovies} movies now showing across {totalGenres} genres. Check the seats, spot the top
        rated picks and choose your next night out.
      </p>

      <a
        href="#genres"
        className="mt-6 inline-block rounded-lg bg-marquee px-6 py-3 font-semibold text-ink hover:bg-screen"
      >
        Browse movies
      </a>
    </section>
  )
}

export default Hero
