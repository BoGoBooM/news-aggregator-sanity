type NewsFiltersProps = {
  search: string,
  onSearchChange: (value: string) => void,
  selectedSource: string,
  onSourceChange: (value: string) => void,
  sources: string[],
  sortOrder: 'newest' | 'oldest',
  onSortOrderChange: (value: 'newest' | 'oldest') => void
}

export function NewsFilters({
  search,
  onSearchChange,
  selectedSource,
  onSourceChange,
  sources,
  sortOrder,
  onSortOrderChange
}: NewsFiltersProps) {
  return (
    <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
      <input
        type='text'
        placeholder='Search in title...'
        className='w-full max-w-sm rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm outline-none focus:border-slate-500'
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div className='flex w-full flex-col gap-3 md:w-auto md:flex-row'>
        <div className='flex flex-1 flex-col gap-1'>
          <label
            htmlFor='source'
            className='text-xs font-medium text-slate-300'
          >
            Source
          </label>

          <select
            id='source'
            className='w-full rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-slate-600'
            value={selectedSource}
            onChange={(e) => onSourceChange(e.target.value)}
          >
            <option value='all' className='bg-slate-900 text-slate-100'>
              All sources
            </option>

            {sources.map((source) => (
              <option
                key={source}
                value={source}
                className='bg-slate-900 text-slate-100'
              >
                {source}
              </option>
            ))}
          </select>
        </div>

        <div className='flex flex-1 flex-col gap-1'>
          <label
            htmlFor='sort-order'
            className='text-xs font-medium text-slate-300'
          >
            Sort by date
          </label>

          <select
            id='sort-order'
            className='w-full rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-100 outline-none focus:border-slate-600'
            value={sortOrder}
            onChange={(e) =>
              onSortOrderChange(e.target.value as 'newest' | 'oldest')
            }
          >
            <option value='newest' className='bg-slate-900 text-slate-100'>
              Newest first
            </option>

            <option value='oldest' className='bg-slate-900 text-slate-100'>
              Oldest first
            </option>
          </select>
        </div>
      </div>
    </div>
  )
}
