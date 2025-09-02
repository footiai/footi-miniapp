'use client';

import React from 'react';
import { Trophy, Target, TrendingUp, TrendingDown, Clock } from 'lucide-react';

// Paleta de cores premium
const colors = {
    accent: '#F99417',
    accentDark: '#D87F0A',
    light: '#F5F5F5',
    base: '#131413',
    cardBackground: '#1A1B1A',
    cardBorder: '#2A2933',
    cardBorderHover: '#44424E',
    green: '#99FC7C',
    yellow: '#E3FA9C',
    red: '#E34447',
};

interface PremiumBetFilterProps {
    selectedFilter: string;
    onFilterChange: (filter: string) => void;
}

const PremiumBetFilter: React.FC<PremiumBetFilterProps> = ({ selectedFilter, onFilterChange }) => {
    const filters = [
        { key: 'All', label: 'Todas', color: colors.light },
        { key: 'Green', label: 'Vencedoras', color: colors.green },
        { key: 'Red', label: 'Perdidas', color: colors.red },
        { key: 'Orange', label: 'Push', color: colors.yellow },
        { key: 'Black', label: 'Aguardando', color: '#9CA3AF' }
    ];

    return (
        <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3" style={{ color: colors.light, opacity: 0.8 }}>
                Filtrar por Status
            </h3>
            <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                    <button
                        key={filter.key}
                        onClick={() => onFilterChange(filter.key)}
                        className="px-4 py-2 rounded-full text-sm font-semibold backdrop-blur-sm border transition-all duration-300"
                        style={{
                            background: selectedFilter === filter.key 
                                ? `linear-gradient(135deg, ${colors.cardBorder} 0%, ${colors.cardBackground} 100%)`
                                : `linear-gradient(135deg, ${colors.cardBorder} 0%, ${colors.cardBackground} 100%)`,
                            borderColor: selectedFilter === filter.key ? colors.accent : colors.cardBorder,
                            color: selectedFilter === filter.key ? colors.accent : filter.color,
                            transform: selectedFilter === filter.key ? 'scale(1.05)' : 'scale(1)',
                            opacity: selectedFilter === filter.key ? 1 : 0.7,
                            boxShadow: selectedFilter === filter.key ? `0 0 15px ${colors.accent}30` : 'none'
                        }}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default PremiumBetFilter;
