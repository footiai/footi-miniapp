import { Bet, getResultColor, getResultText } from '@/data/mockBets';

interface BetCardProps {
  bet: Bet;
}

export default function BetCard({ bet }: BetCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleBetClick = () => {
    if (bet.bookmakerLink) {
      window.open(bet.bookmakerLink, '_blank');
    }
  };

  const getResultGlow = (result: string): string => {
    switch (result) {
      case 'Green':
        return 'shadow-green-500/30';
      case 'Red':
        return 'shadow-red-500/30';
      case 'Orange':
        return 'shadow-orange-500/30';
      case 'Black':
        return 'shadow-gray-500/30';
      default:
        return 'shadow-gray-500/30';
    }
  };

  const getResultBg = (result: string): string => {
    switch (result) {
      case 'Green':
        return 'bg-gradient-to-r from-green-500/20 to-green-600/20 border-green-500/30';
      case 'Red':
        return 'bg-gradient-to-r from-red-500/20 to-red-600/20 border-red-500/30';
      case 'Orange':
        return 'bg-gradient-to-r from-orange-500/20 to-orange-600/20 border-orange-500/30';
      case 'Black':
        return 'bg-gradient-to-r from-gray-500/20 to-gray-600/20 border-gray-500/30';
      default:
        return 'bg-gradient-to-r from-gray-500/20 to-gray-600/20 border-gray-500/30';
    }
  };

  return (
    <div className={`backdrop-blur-lg bg-white/10 rounded-2xl shadow-2xl p-5 mb-4 border border-white/20 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 ${getResultGlow(bet.result)}`}>
      {/* Status and Date Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`px-4 py-2 rounded-full text-white text-sm font-bold ${getResultBg(bet.result)} border backdrop-blur-sm`}>
          {bet.result === 'Green' && '🎉'} 
          {bet.result === 'Red' && '💔'} 
          {bet.result === 'Orange' && '🤝'} 
          {bet.result === 'Black' && '⏳'} 
          {getResultText(bet.result).toUpperCase()}
        </div>
        <div className="text-xs text-gray-300 font-mono bg-white/5 px-2 py-1 rounded-lg border border-white/10">
          {formatDate(bet.matchDate)}
        </div>
      </div>

      {/* Match Info */}
      <div className="mb-4">
        <div className="text-lg font-bold text-white mb-2 flex items-center">
          ⚽ <span className="ml-2">{bet.homeName} vs {bet.awayName}</span>
        </div>
        <div className="text-sm text-gray-300 flex items-center">
          🏆 <span className="ml-1">{bet.leagueName}</span>
          {bet.countryName && (
            <>
              <span className="mx-2">•</span>
              🌍 <span className="ml-1">{bet.countryName}</span>
            </>
          )}
        </div>
        {bet.statsScore && (
          <div className="text-sm font-bold text-yellow-400 mt-2 flex items-center bg-yellow-500/10 px-3 py-1 rounded-lg border border-yellow-500/20">
            📊 <span className="ml-1">PLACAR: {bet.statsScore}</span>
          </div>
        )}
      </div>

      {/* Bet Details */}
      <div className="backdrop-blur-sm bg-white/5 rounded-xl p-4 mb-4 border border-white/10">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm font-bold text-gray-300 flex items-center">
            🎯 <span className="ml-1">APOSTA</span>
          </span>
          <span className="text-sm font-bold text-white bg-blue-500/20 px-3 py-1 rounded-lg border border-blue-500/30">
            {bet.oddBet.toUpperCase()} {bet.oddLine}
          </span>
        </div>
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-gray-400 flex items-center">
            💰 <span className="ml-1">ODD</span>
          </span>
          <span className="text-lg font-bold text-green-400">
            {bet.oddValue}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400 flex items-center">
            📈 <span className="ml-1">PROBABILIDADE</span>
          </span>
          <span className="text-sm font-bold text-blue-400 bg-blue-500/20 px-2 py-1 rounded border border-blue-500/30">
            {parseFloat(bet.probabilityGreen).toFixed(1)}%
          </span>
        </div>
      </div>

      {/* Bet Button */}
      {bet.bookmakerLink && (
        <button
          onClick={handleBetClick}
          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/30 border border-green-500/30"
        >
          🚀 APOSTAR NA BET365
        </button>
      )}
    </div>
  );
}
