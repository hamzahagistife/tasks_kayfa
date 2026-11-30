function EmptyState({ genre }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-velvet-line px-6 py-12 text-center">
      <p className="font-semibold text-screen">No {genre.toLowerCase()} movies are showing right now.</p>
      <p className="mt-1 text-sm text-dim">Check back soon, or browse another genre above.</p>
    </div>
  )
}

export default EmptyState
