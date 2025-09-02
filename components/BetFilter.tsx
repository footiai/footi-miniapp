interface BetFilterProps {
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}

export default function BetFilter({ selectedFilter, onFilterChange }: BetFilterProps) {
  const filters = [
    { 
      key: 'All', 
      label: 'TODAS', 
      icon: '🎯',
      bgColor: 'bg-gradient-to-r from-purple-500/20 to-indigo-500/20',
      borderColor: 'border-purple-500/30',
      textColor: 'text-purple-300',
      activeColor: 'from-purple-500/40 to-indigo-500/40'
    },
    { 
      key: 'Green', 
      label: 'WINS', 
      icon: '🎉',
      bgColor: 'bg-gradient-to-r from-green-500/20 to-emerald-500/20',
      borderColor: 'border-green-500/30',
      textColor: 'text-green-300',
      activeColor: 'from-green-500/40 to-emerald-500/40'
    },
    { 
      key: 'Red', 
      label: 'LOSS', 
      icon: '💔',
      bgColor: 'bg-gradient-to-r from-red-500/20 to-rose-500/20',
      borderColor: 'border-red-500/30',
      textColor: 'text-red-300',
      activeColor: 'from-red-500/40 to-rose-500/40'
    },
    { 
      key: 'Orange', 
      label: 'PUSH', 
      icon: '🤝',
      bgColor: 'bg-gradient-to-r from-orange-500/20 to-amber-500/20',
      borderColor: 'border-orange-500/30',
      textColor: 'text-orange-300',
      activeColor: 'from-orange-500/40 to-amber-500/40'
    },
    { 
      key: 'Black', 
      label: 'PENDING', 
      icon: '⏳',
      bgColor: 'bg-gradient-to-r from-gray-500/20 to-slate-500/20',
      borderColor: 'border-gray-500/30',
      textColor: 'text-gray-300',
      activeColor: 'from-gray-500/40 to-slate-500/40'
    }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center">
        🔍 <span className="ml-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">FILTROS</span>
      </h3>
      <div className="flex flex-wrap gap-3">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`
              px-4 py-3 rounded-xl text-sm font-bold backdrop-blur-sm border transition-all duration-300 transform
              ${selectedFilter === filter.key 
                ? `bg-gradient-to-r ${filter.activeColor} ${filter.borderColor} scale-105 shadow-lg text-white` 
                : `${filter.bgColor} ${filter.borderColor} ${filter.textColor} hover:scale-105 hover:shadow-lg opacity-80 hover:opacity-100`
              }
            `}
          >
            <span className="flex items-center">
              {filter.icon} <span className="ml-2">{filter.label}</span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
