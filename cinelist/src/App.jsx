import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import TopThree from './components/TopThree.jsx'
import GenreSection from './components/GenreSection.jsx'
import Footer from './components/Footer.jsx'
import { genres, movies } from './data/movies.js'
import { groupByGenre, getTopMovies } from './utils/movies.js'

const SITE_NAME = 'CineList'

function App() {
  const sections = groupByGenre(genres, movies)
  const topMovies = getTopMovies(movies, 3)

  return (
    <div className="flex min-h-screen flex-col">
      <Header siteName={SITE_NAME} />

      <main className="flex-1">
        <Hero totalMovies={movies.length} totalGenres={sections.length} />
        <TopThree movies={topMovies} />

        <div id="genres" className="mx-auto max-w-7xl scroll-mt-20 px-4 sm:px-6 lg:px-8">
          {sections.map((section) => (
            <GenreSection key={section.genre} genre={section.genre} movies={section.movies} />
          ))}
        </div>
      </main>

      <Footer siteName={SITE_NAME} />
    </div>
  )
}

export default App
