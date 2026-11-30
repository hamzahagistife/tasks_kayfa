import SeatsLabel from './SeatsLabel.jsx'
import TopRatedBadge from './TopRatedBadge.jsx'
import { isSoldOut, isTopRated } from '../utils/movies.js'

function MovieCard({ movie }) {
  const soldOut = isSoldOut(movie)

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-velvet-line bg-velvet">
      <div className="relative">
        <img
          src={movie.poster}
          alt={`Poster for ${movie.title}`}
          loading="lazy"
          className={`aspect-[2/3] w-full object-cover ${soldOut ? 'grayscale' : ''}`}
        />
        {isTopRated(movie) && <TopRatedBadge />}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <h3 className="text-lg leading-snug font-semibold text-screen">{movie.title}</h3>
          <p className="mt-1 text-sm text-dim">
            {movie.year}, {movie.genre}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-screen" aria-label={`Rating ${movie.rating} out of 10`}>
            <span className="text-marquee" aria-hidden="true">
              ★
            </span>{' '}
            {movie.rating.toFixed(1)}
          </span>
          <SeatsLabel seats={movie.seats} />
        </div>
      </div>
    </article>
  )
}

export default MovieCard
