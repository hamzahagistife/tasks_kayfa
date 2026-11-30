export const TOP_RATED_MIN = 8.5
export const LOW_SEATS_MAX = 4

/**
 * Builds one section per genre.
 * Order comes from the `genres` list; any genre found only on a movie is added at the end.
 * Genres with no movies are kept (with an empty array) so they can show an empty state.
 */
export function groupByGenre(genres, movies) {
  const allGenres = [...genres]
  movies.forEach((movie) => {
    if (!allGenres.includes(movie.genre)) allGenres.push(movie.genre)
  })

  return allGenres.map((genre) => ({
    genre,
    movies: movies.filter((movie) => movie.genre === genre),
  }))
}

/** Returns the label text and colour tone for a movie's seat count. */
export function getSeatsStatus(seats) {
  if (seats <= 0) return { tone: 'red', text: 'Sold out' }
  if (seats <= LOW_SEATS_MAX) {
    return { tone: 'amber', text: `Only ${seats} ${seats === 1 ? 'seat' : 'seats'} left` }
  }
  return { tone: 'green', text: 'Available' }
}

export function isTopRated(movie) {
  return movie.rating >= TOP_RATED_MIN
}

export function isSoldOut(movie) {
  return movie.seats <= 0
}

/** Highest-rated movies first. Copies the array so the original data is never changed. */
export function getTopMovies(movies, count = 3) {
  return [...movies].sort((a, b) => b.rating - a.rating).slice(0, count)
}

export function toSlug(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}
