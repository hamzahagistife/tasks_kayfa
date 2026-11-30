// Read once when the app loads, so rendering stays pure.
const CURRENT_YEAR = new Date().getFullYear()

function Footer({ siteName }) {
  return (
    <footer id="footer" className="border-t border-velvet-line bg-velvet">
      <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-6 text-sm text-dim sm:flex-row sm:justify-between sm:px-6 lg:px-8">
        <span className="font-display text-xl font-extrabold text-marquee">{siteName}</span>
        <span>
          &copy; {CURRENT_YEAR} {siteName}. Movie data is local sample data.
        </span>
      </div>
    </footer>
  )
}

export default Footer
