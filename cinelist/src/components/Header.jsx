const NAV_LINKS = [
  { label: 'Top 3', href: '#top-3' },
  { label: 'Genres', href: '#genres' },
  { label: 'About', href: '#footer' },
]

function Header({ siteName }) {
  return (
    <header className="sticky top-0 z-20 border-b border-velvet-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#" className="font-display text-3xl font-extrabold tracking-wide text-marquee">
          {siteName}
        </a>
        <nav aria-label="Main">
          <ul className="flex gap-1 sm:gap-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-dim hover:bg-velvet hover:text-screen"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Header
