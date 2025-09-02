'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { ChevronDown, Trophy, Calendar, Lightbulb, CheckCircle, Bookmark, ArrowRight } from 'lucide-react';
import { Bet, SavedBet } from '@/data/mockBets';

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

interface PremiumBetCardProps {
    bet: Bet;
    index: number;
    onToggleSavedBet: (savedBet: SavedBet) => void;
    savedBets: SavedBet[];
}

interface BettingOptionProps {
    bet: Bet;
    isSelected: boolean;
    onClick: () => void;
    onToggleSavedBet: (savedBet: SavedBet) => void;
    isBetSaved: boolean;
}

const BettingOption: React.FC<BettingOptionProps> = ({ 
    bet, 
    isSelected, 
    onClick, 
    onToggleSavedBet, 
    isBetSaved 
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const percentageColor = parseFloat(bet.probabilityGreen) >= 65 ? colors.green : 
                           parseFloat(bet.probabilityGreen) >= 40 ? colors.yellow : colors.red;
    
    const isPending = bet.result === 'Black';
    
    const containerStyle = {
        background: `linear-gradient(135deg, ${colors.cardBorder} 0%, ${colors.cardBackground} 100%)`,
        border: '1px solid transparent',
        transform: isHovered ? 'scale(1.02)' : 'scale(1)',
        transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)'
    };

    const justificationRef = useRef<HTMLDivElement>(null);
    const [justificationHeight, setJustificationHeight] = useState('0px');

    useEffect(() => {
        if (justificationRef.current && isPending) {
            setJustificationHeight(isSelected ? `${justificationRef.current.scrollHeight}px` : '0px');
        }
    }, [isSelected, isPending]);

    const handleSaveClick = (e: React.MouseEvent) => {
        e.stopPropagation();
        const savedBet: SavedBet = {
            id: bet.id,
            label: `${bet.oddBet} ${bet.oddLine}`,
            oddValue: bet.oddValue,
            probabilityGreen: bet.probabilityGreen,
            justification: generateJustification(bet),
            matchInfo: `${bet.homeName} vs ${bet.awayName}`,
            timestamp: Date.now()
        };
        onToggleSavedBet(savedBet);
    };

    const generateJustification = (bet: Bet): string => {
        const prob = parseFloat(bet.probabilityGreen);
        if (bet.oddBet === 'Over') {
            return `Com ${prob.toFixed(1)}% de probabilidade, o modelo prevê mais de ${bet.oddLine} gols baseado no histórico ofensivo das equipes.`;
        } else {
            return `Com ${prob.toFixed(1)}% de probabilidade, o modelo indica um jogo mais defensivo com menos de ${bet.oddLine} gols.`;
        }
    };

    return (
        <div 
            className="rounded-lg overflow-hidden cursor-pointer"
            style={containerStyle}
            onClick={isPending ? onClick : undefined}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="p-4 relative">
                <div className="flex justify-between items-center relative z-10">
                    <span className="text-sm font-semibold" style={{ color: colors.light }}>
                        {bet.oddBet} {parseFloat(bet.oddLine).toFixed(1)}
                    </span>
                    <span className="text-sm font-bold" style={{ color: percentageColor }}>
                        {parseFloat(bet.probabilityGreen).toFixed(1)}%
                    </span>
                </div>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-xs" style={{ color: colors.light, opacity: 0.7 }}>
                        Odd: {bet.oddValue}
                    </span>
                    <div className="flex items-center gap-1">
                        <Trophy size={12} style={{ color: colors.accent }} />
                        <span className="text-xs font-bold" style={{ color: colors.accent }}>
                            {isPending ? 'LIVE' : 'FINALIZADA'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Só mostra justificativa e botão apostar para apostas pending */}
            {isPending && (
                <div style={{ 
                    maxHeight: justificationHeight, 
                    transition: 'max-height 0.4s ease-in-out', 
                    overflow: 'hidden' 
                }}>
                    <div ref={justificationRef} className="px-4 pb-4">
                        <div 
                            className="bg-black/20 p-3 rounded-md border-l-2 space-y-3"
                            style={{ borderColor: colors.accent }}
                        >
                            <div className="flex items-start gap-2">
                                <Lightbulb size={16} className="mt-0.5 flex-shrink-0" style={{ color: colors.accent }} />
                                <p className="text-xs" style={{ color: colors.light, opacity: 0.8 }}>
                                    {generateJustification(bet)}
                                </p>
                            </div>
                            
                            <div className="flex items-center gap-2 pt-2">
                                <button 
                                    onClick={handleSaveClick}
                                    className={`flex-1 flex items-center justify-center gap-2 text-xs font-semibold p-2 rounded-md transition-all duration-200 ${
                                        isBetSaved 
                                        ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' 
                                        : 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30'
                                    }`}
                                >
                                    {isBetSaved ? <CheckCircle size={14} /> : <Bookmark size={14} />}
                                    {isBetSaved ? 'Salva' : 'Salvar'}
                                </button>
                                
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (bet.bookmakerLink) {
                                            window.open(bet.bookmakerLink, '_blank');
                                        }
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 text-xs font-semibold p-2 rounded-md transition-all duration-200 bg-blue-600/20 text-blue-400 hover:bg-blue-600/40"
                                >
                                    <span>Apostar</span>
                                    <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Para apostas finalizadas, só o botão salvar */}
            {!isPending && (
                <div className="px-4 pb-4">
                    <button 
                        onClick={handleSaveClick}
                        className={`w-full flex items-center justify-center gap-2 text-xs font-semibold p-2 rounded-md transition-all duration-200 ${
                            isBetSaved 
                            ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30' 
                            : 'bg-orange-500/20 text-orange-400 hover:bg-orange-500/30'
                        }`}
                    >
                        {isBetSaved ? <CheckCircle size={14} /> : <Bookmark size={14} />}
                        {isBetSaved ? 'Salva' : 'Salvar'}
                    </button>
                </div>
            )}

            <div className="w-full h-1 bg-black/20">
                <div 
                    className="h-1" 
                    style={{ 
                        width: `${bet.probabilityGreen}%`, 
                        backgroundColor: percentageColor, 
                        transition: 'width 0.5s ease-out' 
                    }}
                />
            </div>
        </div>
    );
};

const PremiumBetCard: React.FC<PremiumBetCardProps> = ({ 
    bet, 
    index, 
    onToggleSavedBet, 
    savedBets 
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedBet, setSelectedBet] = useState<boolean>(false);
    const [isHovered, setIsHovered] = useState(false);
    const contentRef = useRef<HTMLDivElement>(null);
    const [maxHeight, setMaxHeight] = useState('0px');

    useEffect(() => {
        const contentNode = contentRef.current;
        if (!contentNode) return;
        
        const updateHeight = () => {
            if (isOpen) {
                setMaxHeight(`${contentNode.scrollHeight}px`);
            } else {
                setMaxHeight('0px');
            }
        };

        updateHeight();
        const resizeObserver = new ResizeObserver(updateHeight);
        resizeObserver.observe(contentNode);
        
        return () => resizeObserver.disconnect();
    }, [isOpen, selectedBet]);

    const formatTime = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleTimeString('pt-BR', {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('pt-BR', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const getTeamLogo = (teamName: string) => {
        const firstLetter = teamName.charAt(0).toUpperCase();
        const secondLetter = teamName.split(' ')[1]?.charAt(0)?.toUpperCase() || teamName.charAt(1)?.toUpperCase() || '';
        return `https://placehold.co/64x64/${colors.light.replace('#', '')}/${colors.base.replace('#', '')}?text=${firstLetter}${secondLetter}`;
    };

  const getResultOverlay = (result: string) => {
    const baseOpacity = isOpen ? 0.05 : 0.1; // Reduz opacidade quando expandido
    switch (result) {
      case 'Green':
        return `rgba(0, 255, 136, ${baseOpacity})`; // Verde mais vivido
      case 'Red':
        return `rgba(227, 68, 71, ${baseOpacity})`; // Vermelho com transparência
      case 'Orange':
        return `rgba(249, 148, 23, ${baseOpacity})`; // Laranja com transparência
      default:
        return 'transparent'; // Sem névoa para pending
    }
  };

    const shortenTeamName = (name: string, maxLength: number = 12) => {
        if (name.length <= maxLength) return name;
        
        // Remove palavras comuns que podem ser abreviadas
        const shortened = name
            .replace(/\bReserves?\b/g, 'Res')
            .replace(/\bUnited\b/g, 'Utd')
            .replace(/\bFootball Club\b/g, 'FC')
            .replace(/\bSporting Club\b/g, 'SC')
            .replace(/\bAthletic Club\b/g, 'AC');
            
        if (shortened.length <= maxLength) return shortened;
        
        // Se ainda estiver muito longo, trunca e adiciona...
        return shortened.substring(0, maxLength - 3) + '...';
    };

    const isBetSaved = savedBets.some(savedBet => savedBet.id === bet.id);

    const cardStyle = {
        background: `linear-gradient(145deg, ${colors.cardBackground} 0%, ${colors.base} 100%)`,
        border: `1px solid ${isOpen || isHovered ? colors.accent : colors.cardBorder}`,
        boxShadow: isOpen ? `0 0 40px ${colors.accent}20` : '0 10px 30px rgba(0,0,0,0.2)',
        transform: isOpen ? 'scale(1.01)' : 'scale(1)',
        animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
        transition: 'all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1)',
    };

    return (
        <div 
            className="rounded-xl overflow-hidden mb-4 relative"
            style={cardStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Névoa colorida baseada no resultado */}
            {bet.result !== 'Black' && (
                <div 
                    className="absolute inset-0 pointer-events-none rounded-xl"
                    style={{
                        background: getResultOverlay(bet.result),
                        backdropFilter: 'blur(1px)',
                        zIndex: 1
                    }}
                />
            )}
            
            <button 
                className="w-full p-4 text-left relative z-10"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex justify-between items-center">
                    <div className="text-center w-1/4 flex flex-col items-center gap-2">
                        <Image 
                            src={getTeamLogo(bet.homeName)} 
                            alt={`Logo ${bet.homeName}`} 
                            width={48}
                            height={48}
                            className="h-12 w-12 rounded-full" 
                        />
                        <p className="font-bold text-xs text-center" style={{ color: colors.light, lineHeight: '1.2' }}>
                            {shortenTeamName(bet.homeName)}
                        </p>
                    </div>

                    <div className="text-center w-1/2">
                        <p className="font-bold text-2xl" style={{ color: colors.light }}>
                            {formatTime(bet.matchDate)}
                        </p>
                        <div className="flex items-center justify-center gap-3 mt-2 text-xs" style={{ color: colors.light, opacity: 0.7 }}>
                            <div className="flex items-center gap-1.5">
                                <Calendar size={12} />
                                <span>{formatDate(bet.matchDate)}</span>
                            </div>
                        </div>
                        <p className="text-xs mt-2 font-semibold" style={{ color: colors.light, opacity: 0.9 }}>
                            {bet.leagueName}
                        </p>
                        {bet.statsScore && (
                            <p className="text-sm font-bold mt-1" style={{ color: colors.accent }}>
                                {bet.statsScore}
                            </p>
                        )}
                    </div>

                    <div className="text-center w-1/4 flex flex-col items-center gap-2">
                        <Image 
                            src={getTeamLogo(bet.awayName)} 
                            alt={`Logo ${bet.awayName}`} 
                            width={48}
                            height={48}
                            className="h-12 w-12 rounded-full" 
                        />
                        <p className="font-bold text-xs text-center" style={{ color: colors.light, lineHeight: '1.2' }}>
                            {shortenTeamName(bet.awayName)}
                        </p>
                    </div>

                    <div className="pl-2">
                        <ChevronDown 
                            size={24} 
                            style={{ 
                                color: colors.light, 
                                opacity: 0.8, 
                                transform: `rotate(${isOpen ? 180 : 0}deg)`, 
                                transition: 'transform 0.4s ease-out' 
                            }} 
                        />
                    </div>
                </div>
            </button>

            <div style={{ 
                maxHeight: maxHeight, 
                transition: 'max-height 0.5s cubic-bezier(0.4, 0, 0.2, 1)', 
                overflow: 'hidden' 
            }}>
                <div ref={contentRef}>
                    <div className="px-4 pb-4 pt-2 space-y-3 border-t" style={{ borderColor: colors.cardBorder }}>
                        <div className="bg-black/20 p-3 rounded-lg">
                            <BettingOption
                                bet={bet}
                                isSelected={selectedBet}
                                onClick={() => setSelectedBet(!selectedBet)}
                                onToggleSavedBet={onToggleSavedBet}
                                isBetSaved={isBetSaved}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PremiumBetCard;
