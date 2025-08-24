import React, { useState, useEffect } from 'react'

const UIOverlay = ({ winner, isSpinning, onSpin, history, seed, onSeedChange }) => {
  const [showResult, setShowResult] = useState(false)
  const [currentWinner, setCurrentWinner] = useState(null)
  const [showWinnerCard, setShowWinnerCard] = useState(false)

  useEffect(() => {
    if (winner && !isSpinning) {
      setCurrentWinner(winner)
      setShowResult(true)
      setShowWinnerCard(true)
      
      // Auto-hide winner card after 3 seconds
      const timer = setTimeout(() => {
        setShowWinnerCard(false)
      }, 3000)
      
      return () => clearTimeout(timer)
    }
  }, [winner, isSpinning])

  const handleCloseResult = () => {
    setShowResult(false)
    setCurrentWinner(null)
  }

  const handleSpin = () => {
    if (!isSpinning) {
      onSpin()
    }
  }

  const getResultMessage = (winner) => {
    if (!winner) return { title: '', message: '', emoji: '' }
    
    switch (winner.type) {
      case 'jackpot':
        return {
          title: '🎉 JACKPOT! 🎉',
          message: winner.prize,
          emoji: '🎊'
        }
      case 'coins':
        return {
          title: '💰 YOU WON! 💰',
          message: winner.prize,
          emoji: '🎯'
        }
      case 'bonus':
        return {
          title: '🔄 BONUS! 🔄',
          message: winner.prize,
          emoji: '🎁'
        }
      case 'lose':
        return {
          title: '🍀 BETTER LUCK! 🍀',
          message: 'Try again next time!',
          emoji: '💪'
        }
      default:
        return {
          title: '🎯 RESULT! 🎯',
          message: winner.label,
          emoji: '✨'
        }
    }
  }

  const getSeedTheme = (seed) => {
    const themes = [
      { name: 'Ocean Waves', emoji: '🌊', color: '#1e3a8a' },
      { name: 'Sunset Glow', emoji: '🌅', color: '#dc2626' },
      { name: 'Forest Mist', emoji: '🌲', color: '#166534' },
      { name: 'Aurora Borealis', emoji: '🌌', color: '#7c3aed' },
      { name: 'Desert Heat', emoji: '🏜️', color: '#92400e' },
      { name: 'Arctic Ice', emoji: '🧊', color: '#0f766e' },
      { name: 'Cherry Blossom', emoji: '🌸', color: '#be185d' },
      { name: 'Golden Hour', emoji: '✨', color: '#f59e0b' }
    ]
    
    const themeIndex = Math.abs(seed) % themes.length
    return themes[themeIndex]
  }

  const resultInfo = getResultMessage(currentWinner)
  const seedTheme = getSeedTheme(seed)

  return (
    <>
      <div className="ui-overlay">
        {/* Winner Display - Auto-hiding */}
        {winner && !showResult && showWinnerCard && (
          <div className="winner-display">
            <h2>🎉 Winner! 🎉</h2>
            <p>{winner.label}</p>
          </div>
        )}
        
        {/* Main Spin Button */}
        <button 
          className="spin-button" 
          onClick={handleSpin}
          disabled={isSpinning}
        >
          {isSpinning ? 'SPINNING...' : 'SPIN THE WHEEL!'}
        </button>
        
        {/* History Panel */}
        <div className="history-panel">
          <h3>Recent Results</h3>
          {history.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#888', fontStyle: 'italic' }}>
              No spins yet
            </p>
          ) : (
            history.map((item, index) => (
              <div key={index} className="history-item">
                <strong>{item.label}</strong>
                <br />
                <small style={{ color: '#888' }}>
                  {new Date().toLocaleTimeString()}
                </small>
              </div>
            ))
          )}
        </div>
        
        {/* Seed Input with Theme */}
        <div className="seed-input">
          <label htmlFor="seed">Theme Seed:</label>
          <input
            id="seed"
            type="number"
            value={seed}
            onChange={(e) => onSeedChange(parseInt(e.target.value) || 0)}
            placeholder="Enter seed"
          />
          <div className="theme-display">
            <span className="theme-emoji" style={{ color: seedTheme.color }}>
              {seedTheme.emoji}
            </span>
            <span className="theme-name">{seedTheme.name}</span>
          </div>
        </div>
        
        {/* Instructions with Spin Button */}
        <div className="instructions">
          <p><strong>🎯 How to Play:</strong></p>
          <p>Click the button below or press Enter to spin!</p>
          <p><strong>🎨 Random Themes:</strong></p>
          <p>Change the seed number to see different themes!</p>
          <p>Each theme has unique colors and effects!</p>
          
          {/* Instructions Spin Button */}
          <button 
            className="instructions-spin-button" 
            onClick={handleSpin}
            disabled={isSpinning}
          >
            {isSpinning ? '🔄 SPINNING...' : '🎰 SPIN NOW!'}
          </button>
        </div>
      </div>

      {/* Spinning Overlay */}
      {isSpinning && (
        <div className="spinning-overlay">
          <div className="spinning-text">SPINNING...</div>
        </div>
      )}

      {/* Result Popup */}
      {showResult && currentWinner && (
        <div className="result-popup">
          <h2>{resultInfo.title}</h2>
          <div className="emoji">{resultInfo.emoji}</div>
          <div className="prize">{resultInfo.message}</div>
          <button className="close-btn" onClick={handleCloseResult}>
            CONTINUE
          </button>
        </div>
      )}
    </>
  )
}

export default UIOverlay
