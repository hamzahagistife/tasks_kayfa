import MovieGrid from './MovieGrid.jsx'

function TopThree({ movies }) {
  return (
    <section id="top-3" className="scroll-mt-20 border-y border-velvet-line bg-velvet/50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-4xl font-extrabold text-marquee">Top 3 this week</h2>
        <p className="mt-1 mb-6 text-dim">The highest rated movies across every genre.</p>
        <MovieGrid movies={movies} />
      </div>
    </section>
  )
}

export default TopThree
