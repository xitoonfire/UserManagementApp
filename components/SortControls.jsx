const SortControls = ({ sortBy, sortDirection, onSortChange }) => {
  const handleSort = (field) => {
    if (sortBy === field) {
      onSortChange({
        field,
        direction: sortDirection === 'asc' ? 'desc' : 'asc'
      });
    } else {
      onSortChange({
        field,
        direction: 'asc'
      });
    }
  };

  const getSortIcon = (field) => {
    if (sortBy !== field) {
      return (
        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
        </svg>
      );
    }
    
    return sortDirection === 'asc' ? (
      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    ) : (
      <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    );
  };

  return (
    <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-sm">
      <span className="text-sm text-gray-500 mr-2">Sort by:</span>
      
      <button
        onClick={() => handleSort('name')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm transition-colors ${
          sortBy === 'name' 
            ? 'bg-blue-50 text-blue-700' 
            : 'hover:bg-gray-100 text-gray-700'
        }`}
      >
        <span>Name</span>
        {getSortIcon('name')}
      </button>

      <button
        onClick={() => handleSort('email')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm transition-colors ${
          sortBy === 'email' 
            ? 'bg-blue-50 text-blue-700' 
            : 'hover:bg-gray-100 text-gray-700'
        }`}
      >
        <span>Email</span>
        {getSortIcon('email')}
      </button>

      <button
        onClick={() => handleSort('company')}
        className={`flex items-center space-x-1 px-3 py-1 rounded-md text-sm transition-colors ${
          sortBy === 'company' 
            ? 'bg-blue-50 text-blue-700' 
            : 'hover:bg-gray-100 text-gray-700'
        }`}
      >
        <span>Company</span>
        {getSortIcon('company')}
      </button>
    </div>
  );
};

export default SortControls;