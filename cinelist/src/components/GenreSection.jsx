import MovieGrid from './MovieGrid.jsx'
import EmptyState from './EmptyState.jsx'
import { toSlug } from '../utils/movies.js'

function GenreSection({ genre, movies }) {
  const headingId = `genre-${toSlug(genre)}`
  const countText = `${movies.length} ${movies.length === 1 ? 'movie' : 'movies'}`

  return (
    <section aria-labelledby={headingId} className="border-b border-velvet-line py-10 last:border-b-0">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h2 id={headingId} className="font-display text-4xl font-extrabold text-screen">
          {genre}
        </h2>
        <span className="text-sm text-dim">{countText}</span>
      </div>

      {movies.length > 0 ? <MovieGrid movies={movies} /> : <EmptyState genre={genre} />}
    </section>
  )
}

export default GenreSection
