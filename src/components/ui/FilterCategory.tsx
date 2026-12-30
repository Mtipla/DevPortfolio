
type FilterCategoryProps = {
  technologies: string[]
  selectedTechnology: string
  onFilterChange: (technology: string) => void
}


export default function FilterCategory({
  technologies,
  selectedTechnology,
  onFilterChange,
}: FilterCategoryProps) {

  const filters = ['Todos', ...technologies]

  return (
    <div className="mb-4 flex flex-wrap gap-2">
      {filters.map((technology) => (
        <button
          key={technology}
          type="button"
          onClick={() => onFilterChange(technology)}
          aria-pressed={selectedTechnology === technology}
          className={`rounded-lg border border-line px-3 py-1 text-sm transition-colors ${
            selectedTechnology === technology
              ? 'bg-primary text-background'
              : 'text-primary hover:bg-primary hover:text-background'
          }`}
        >
          {technology}
        </button>
      ))}
    </div>
  )
}
