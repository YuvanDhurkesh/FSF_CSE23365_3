import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import './MysteryGame.css';

const GalacticMatch = () => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [matches, setMatches] = useState(0);
    const [moves, setMoves] = useState(0);
    const [gameWon, setGameWon] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);

    // Generate game content
    const initializeGame = () => {
        const equations = [
            { eq: '2 + 3', ans: '5' },
            { eq: '10 - 4', ans: '6' },
            { eq: '3 × 3', ans: '9' },
            { eq: '8 ÷ 2', ans: '4' },
            { eq: '5 + 6', ans: '11' },
            { eq: '12 - 5', ans: '7' },
        ];

        // Create card pairs
        let deck = [];
        equations.forEach((item, index) => {
            deck.push({
                id: `eq-${index}`,
                content: item.eq,
                value: item.ans,
                type: 'equation',
                isFlipped: false,
                isMatched: false
            });
            deck.push({
                id: `ans-${index}`,
                content: item.ans,
                value: item.ans,
                type: 'answer',
                isFlipped: false,
                isMatched: false
            });
        });

        // Shuffle
        deck.sort(() => Math.random() - 0.5);
        setCards(deck);
        setFlippedCards([]);
        setMatches(0);
        setMoves(0);
        setGameWon(false);
        setIsProcessing(false);
    };

    useEffect(() => {
        initializeGame();
    }, []);

    const handleCardClick = (clickedCard) => {
        // Prevent clicking if processing, card already flipped/matched
        if (isProcessing || clickedCard.isFlipped || clickedCard.isMatched) return;

        // Flip the card
        const newCards = cards.map(card =>
            card.id === clickedCard.id ? { ...card, isFlipped: true } : card
        );
        setCards(newCards);

        const newFlipped = [...flippedCards, clickedCard];
        setFlippedCards(newFlipped);

        if (newFlipped.length === 2) {
            setIsProcessing(true);
            checkForMatch(newFlipped, newCards);
        }
    };

    const checkForMatch = (currentFlipped, currentCards) => {
        const [card1, card2] = currentFlipped;
        const isMatch = card1.value === card2.value;

        if (isMatch) {
            // Match found
            setTimeout(() => {
                const matchedCards = currentCards.map(card =>
                    card.id === card1.id || card.id === card2.id
                        ? { ...card, isMatched: true, isFlipped: true }
                        : card
                );
                setCards(matchedCards);
                setMatches(prev => prev + 1);
                setFlippedCards([]);
                setIsProcessing(false);
                triggerMiniConfetti();

                // Check win condition
                if (matches + 1 === cards.length / 2) {
                    handleWin();
                }
            }, 500);
        } else {
            // No match
            setTimeout(() => {
                const resetCards = currentCards.map(card =>
                    card.id === card1.id || card.id === card2.id
                        ? { ...card, isFlipped: false }
                        : card
                );
                setCards(resetCards);
                setFlippedCards([]);
                setIsProcessing(false);
            }, 1000);
        }
        setMoves(prev => prev + 1);
    };

    const handleWin = () => {
        setGameWon(true);
        triggerWinConfetti();
    };

    const triggerMiniConfetti = () => {
        confetti({
            particleCount: 50,
            spread: 50,
            origin: { y: 0.7 },
            colors: ['#4CC9F0', '#E94560']
        });
    };

    const triggerWinConfetti = () => {
        const duration = 3000;
        const end = Date.now() + duration;

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    };

    return (
        <div className="game-container animate-pop">
            <div className="game-header">
                <h2>✨ Galactic Match ✨</h2>
                <div className="stats-bar">
                    <span>Moves: {moves}</span>
                    <span>Matches: {matches}/6</span>
                </div>
            </div>

            <div className="cards-grid">
                {cards.map(card => (
                    <div
                        key={card.id}
                        className={`card-item ${card.isFlipped ? 'flipped' : ''} ${card.isMatched ? 'matched' : ''}`}
                        onClick={() => handleCardClick(card)}
                    >
                        <div className="card-inner">
                            <div className="card-front">?</div>
                            <div className="card-back">{card.content}</div>
                        </div>
                    </div>
                ))}
            </div>

            {gameWon && (
                <div className="win-message animate-pop">
                    <h3>🚀 Mission Complete!</h3>
                    <button className="restart-btn" onClick={initializeGame}>Play Again</button>
                </div>
            )}

            {!gameWon && (
                <button className="reset-btn-small" onClick={initializeGame}>Restart Mission</button>
            )}
        </div>
    );
};

export default GalacticMatch;
