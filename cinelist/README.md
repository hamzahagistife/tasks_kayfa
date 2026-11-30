# CineList: Movie Listing Page (Static)

First version of the CineList home page: browse movies by genre, see seat availability at a glance, and spot the best-rated movies. No backend; all data is local.

## Tech

- React + Vite (JavaScript)
- Tailwind CSS v4 (`@tailwindcss/vite` plugin)
- Fonts bundled locally with Fontsource (no external requests, so the console stays clean offline)

## Run

```bash
npm install
npm run dev      # start the dev server
npm run lint     # lint (0 errors, 0 warnings)
npm run build    # production build
```

## Project structure

```
src/
  data/movies.js           # genres list + 11 movies (id, title, genre, year, rating, seats, poster)
  utils/movies.js          # groupByGenre, getSeatsStatus, getTopMovies, ...
  components/
    Header.jsx             # site name + nav links
    Hero.jsx               # title, subtitle with total movie count, call-to-action
    TopThree.jsx           # Top 3 by rating (sorted copy, original array unchanged)
    GenreSection.jsx       # one section per genre, empty state when no movies
    MovieGrid.jsx          # responsive grid: 1 col mobile, up to 4 on desktop
    MovieCard.jsx          # poster, title, year, genre, rating, seats label
    SeatsLabel.jsx         # red "Sold out" / amber "Only N seats left" / green "Available"
    TopRatedBadge.jsx      # shown for rating >= 8.5
    EmptyState.jsx         # message for a genre with no movies
    Footer.jsx             # site name + current year
  App.jsx
public/posters/            # local SVG posters
```

## How requirements are met

| # | Requirement | Where |
|---|---|---|
| 1 | Vite + React + Tailwind | `vite.config.js`, `src/index.css` |
| 2 | 11 movies, 4 genres with movies (+1 empty) | `src/data/movies.js` |
| 3 | Header, Hero, sections, Footer | `src/App.jsx` |
| 4 | Sections generated from data | `groupByGenre()` builds sections from the `genres` list and from any genre found on a movie. Add a genre to the data and a section appears, no component changes |
| 5 | Card content | `MovieCard.jsx` |
| 6 | Seats label colours/text | `getSeatsStatus()` + `SeatsLabel.jsx` |
| 7 | "Top rated" badge (>= 8.5) | `isTopRated()` + `TopRatedBadge.jsx` |
| 8 | Sold out → grayscale poster | `MovieCard.jsx` (`grayscale` class) |
| 9 | Empty genre → message | `EmptyState.jsx` (see "Documentary") |
| 10 | Responsive grid | `MovieGrid.jsx` (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4`) |
| Nice to have | Top 3 section, total in Hero | `getTopMovies()` uses `[...movies].sort()`; `Hero.jsx` |

## Try it

- Add a new genre: add `'Horror'` to `genres` in `src/data/movies.js` → a "Horror" section with an empty state appears.
- Add a movie with `genre: 'Horror'` → the section shows its card.
