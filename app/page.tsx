'use client';

import { useState, useMemo, useEffect } from 'react';
import { mockBets, Bet, SavedBet } from '@/data/mockBets';
import PremiumBetCard from '@/components/PremiumBetCard';
import PremiumBetFilter from '@/components/PremiumBetFilter';
import { Trophy, TrendingUp, Star, Bookmark, BarChart2 } from 'lucide-react';

// Paleta de cores premium
const colors = {
    accent: '#F99417',
    accentDark: '#D87F0A',
    light: '#F5F5F5',
    base: '#131413',
    cardBackground: '#1A1B1A',
    cardBorder: '#2A2933',
    green: '#99FC7C',
    yellow: '#E3FA9C',
    red: '#E34447',
};

// Hook para animação de contagem
const useCountUp = (endValue: number, duration: number = 1.5, startOnMount: boolean = true): number => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!startOnMount) {
            setCount(0);
            return;
        }

        let startTime: number;
        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = timestamp - startTime;
            const percentage = Math.min(progress / (duration * 1000), 1);
            
            const easedProgress = 1 - Math.pow(1 - percentage, 3);
            const newCount = endValue * easedProgress;

            setCount(newCount);

            if (progress < (duration * 1000)) {
                requestAnimationFrame(animate);
            } else {
                setCount(endValue);
            }
        };

        requestAnimationFrame(animate);
    }, [endValue, duration, startOnMount]);

    return count;
};

export default function Home() {
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [savedBets, setSavedBets] = useState<SavedBet[]>([]);

  const filteredBets = useMemo(() => {
    if (selectedFilter === 'All') {
      return mockBets;
    }
    return mockBets.filter(bet => bet.result === selectedFilter);
  }, [selectedFilter]);

  const stats = useMemo(() => {
    const total = mockBets.length;
    const green = mockBets.filter(bet => bet.result === 'Green').length;
    const red = mockBets.filter(bet => bet.result === 'Red').length;
    const orange = mockBets.filter(bet => bet.result === 'Orange').length;
    const black = mockBets.filter(bet => bet.result === 'Black').length;
    
    const winRate = total > 0 ? ((green / total) * 100).toFixed(1) : '0';
    
    return { total, green, red, orange, black, winRate };
  }, []);

  const animatedWinRate = useCountUp(parseFloat(stats.winRate));
  const animatedTotal = useCountUp(stats.total);

  const handleToggleSavedBet = (betToToggle: SavedBet) => {
    setSavedBets(prevBets => {
      const existingBetIndex = prevBets.findIndex(b => b.id === betToToggle.id);
      
      if (existingBetIndex > -1) {
        return prevBets.filter((_, index) => index !== existingBetIndex);
      } else {
        return [...prevBets, betToToggle];
      }
    });
  };

  return (
    <div className="min-h-screen p-4" style={{ backgroundColor: colors.base, fontFamily: "'Inter', sans-serif" }}>
      <div className="w-full max-w-md mx-auto space-y-4">
        {/* Header com tons de cinza */}
        <div className="relative overflow-hidden rounded-2xl border" style={{ 
          background: `linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 50%, #2a2a2a 100%)`,
          borderColor: '#3a3a3a'
        }}>
          <div className="relative z-10 p-6 text-center">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl" style={{ 
                background: `linear-gradient(135deg, #4a4a4a 0%, #2a2a2a 100%)`
              }}>
                <Trophy size={24} style={{ color: colors.light }} />
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: colors.light }}>
                  BET7K
                </h1>
                <p className="text-xs font-medium" style={{ color: '#888888' }}>
                  PREMIUM TIPS
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mt-6">
              <div className="text-center p-3 rounded-lg" style={{ background: 'linear-gradient(135deg, #333333 0%, #1f1f1f 100%)' }}>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <BarChart2 size={14} style={{ color: '#888888' }} />
                  <span className="text-xs font-medium" style={{ color: '#888888' }}>
                    Win Rate
                  </span>
                </div>
                <p className="text-xl font-bold" style={{ color: colors.light }}>
                  59.0%
                </p>
              </div>
              
              <div className="text-center p-3 rounded-lg" style={{ background: 'linear-gradient(135deg, #333333 0%, #1f1f1f 100%)' }}>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star size={14} style={{ color: '#888888' }} />
                  <span className="text-xs font-medium" style={{ color: '#888888' }}>
                    Total Tips
                  </span>
                </div>
                <p className="text-xl font-bold" style={{ color: colors.light }}>
                  {Math.floor(animatedTotal)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Bets Indicator */}
        {savedBets.length > 0 && (
          <div className="backdrop-blur-lg rounded-xl p-4 border" style={{ backgroundColor: `${colors.accent}20`, borderColor: `${colors.accent}30` }}>
            <div className="flex items-center justify-center gap-2">
              <Bookmark size={16} style={{ color: colors.accent }} />
              <span className="text-sm font-bold" style={{ color: colors.accent }}>
                {savedBets.length} APOSTA{savedBets.length > 1 ? 'S' : ''} SALVA{savedBets.length > 1 ? 'S' : ''}
              </span>
            </div>
          </div>
        )}

        {/* Filters */}
        <PremiumBetFilter selectedFilter={selectedFilter} onFilterChange={setSelectedFilter} />

        {/* Bet Cards */}
        {filteredBets.length > 0 ? (
          filteredBets.map((bet, index) => (
            <PremiumBetCard 
              key={bet.id} 
              bet={bet} 
              index={index}
              onToggleSavedBet={handleToggleSavedBet}
              savedBets={savedBets}
            />
          ))
        ) : (
          <div className="text-center py-12 backdrop-blur-lg rounded-2xl border" style={{ backgroundColor: `${colors.cardBackground}40`, borderColor: colors.cardBorder }}>
            <div className="text-6xl mb-4">🎲</div>
            <p className="text-lg font-medium mb-2" style={{ color: colors.light }}>Nenhuma tip encontrada</p>
            <p className="text-sm" style={{ color: colors.light, opacity: 0.6 }}>Tente outro filtro</p>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes textGlow {
          0% { text-shadow: 0 0 4px rgba(249, 148, 23, 0.4); }
          100% { text-shadow: 0 0 12px rgba(249, 148, 23, 0.8); }
        }
      `}</style>
    </div>
  );
}
