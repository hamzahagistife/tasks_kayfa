// Local data for CineList. There is no backend yet.
//
// `genres` decides which sections appear and in what order.
// Add a genre here and a new section appears on the page automatically.
// A genre with no movies shows an empty-state message.
// A genre used by a movie but missing from this list is still shown (added at the end).
export const genres = ['Action', 'Drama', 'Sci-Fi', 'Comedy', 'Documentary']

export const movies = [
  { id: 1, title: 'Iron Harbor', genre: 'Action', year: 2024, rating: 8.7, seats: 12, poster: '/posters/iron-harbor.svg' },
  { id: 2, title: 'Last Exit East', genre: 'Action', year: 2023, rating: 7.4, seats: 3, poster: '/posters/last-exit-east.svg' },
  { id: 3, title: 'Red Line Run', genre: 'Action', year: 2025, rating: 6.9, seats: 0, poster: '/posters/red-line-run.svg' },
  { id: 4, title: 'The Quiet Orchard', genre: 'Drama', year: 2022, rating: 8.9, seats: 0, poster: '/posters/the-quiet-orchard.svg' },
  { id: 5, title: 'Letters to Amal', genre: 'Drama', year: 2024, rating: 7.8, seats: 1, poster: '/posters/letters-to-amal.svg' },
  { id: 6, title: 'Saltwater Days', genre: 'Drama', year: 2021, rating: 8.1, seats: 20, poster: '/posters/saltwater-days.svg' },
  { id: 7, title: 'Orbit of Glass', genre: 'Sci-Fi', year: 2025, rating: 9.1, seats: 4, poster: '/posters/orbit-of-glass.svg' },
  { id: 8, title: 'Signal 47', genre: 'Sci-Fi', year: 2023, rating: 7.2, seats: 8, poster: '/posters/signal-47.svg' },
  { id: 9, title: 'The Long Dark Above', genre: 'Sci-Fi', year: 2024, rating: 8.5, seats: 6, poster: '/posters/the-long-dark-above.svg' },
  { id: 10, title: 'Uncle Sami Moves In', genre: 'Comedy', year: 2025, rating: 6.8, seats: 15, poster: '/posters/uncle-sami-moves-in.svg' },
  { id: 11, title: 'Wrong Wedding', genre: 'Comedy', year: 2022, rating: 7.6, seats: 2, poster: '/posters/wrong-wedding.svg' },
]
