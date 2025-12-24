import { useState, useEffect, useMemo, useCallback } from 'react'
import './App.css'

const HomePage = ({ showMessage, loveMessages, currentMessageIndex }) => (
  <div className="page-content">
    <div className="hero-section">
      <div className="profile-section">
        <div className="image-container">
          <img 
            src="/743679.jpg" 
            alt="Oyindamola" 
            className="profile-image"
          />
        </div>
        <div className="name-display">
          <h1 className="main-title">Oyindamola</h1>
          <p className="subtitle">A soul that brings serenity</p>
        </div>
      </div>
      
      {showMessage && (
        <div className="message-container">
          <div className="love-message">
            {loveMessages[currentMessageIndex]}
          </div>
        </div>
      )}

      <div className="gentle-animation">
        <div className="breathing-circle"></div>
      </div>
    </div>
  </div>
)

const MemoriesPage = ({ showMessage, memoryMessages, currentMessageIndex }) => (
  <div className="page-content">
    <div className="memories-section">
      <h2 className="page-title">Cherished Moments</h2>
      
      {showMessage && (
        <div className="message-container">
          <div className="memory-message">
            {memoryMessages[currentMessageIndex]}
          </div>
        </div>
      )}

      <div className="memory-gallery">
        <div className="memory-card">
          <div className="memory-icon">🌅</div>
          <p>Dawn conversations that lasted until sunrise</p>
        </div>
        <div className="memory-card">
          <div className="memory-icon">📚</div>
          <p>Sharing stories and dreams over quiet evenings</p>
        </div>
        <div className="memory-card">
          <div className="memory-icon">🎵</div>
          <p>The songs that remind me of your gentle laughter</p>
        </div>
      </div>
    </div>
  </div>
)

const GamePage = ({ gameScore, setGameScore, gameActive, setGameActive }) => {
  const [hearts, setHearts] = useState([])
  const [gameMessage, setGameMessage] = useState("Click the floating hearts to collect love! 💕")
  const [clickedHearts, setClickedHearts] = useState(new Set())

  const gameMessages = [
    "You're amazing at catching love! 💖",
    "Oyindamola, you make my heart flutter! 🦋",
    "Every heart you catch represents my love for you! 💕",
    "You're filling my world with joy! ✨",
    "Your smile is worth more than any score! 😊"
  ]

  const createHeart = useCallback(() => {
    const newHeart = {
      id: Date.now() + Math.random(),
      x: Math.random() * 80 + 10,
      y: Math.random() * 70 + 15,
      size: Math.random() * 0.5 + 0.8,
      emoji: ['💖', '💕', '💗', '💝', '🌸'][Math.floor(Math.random() * 5)]
    }
    return newHeart
  }, [])

  const startGame = () => {
    setGameActive(true)
    setGameScore(0)
    setClickedHearts(new Set())
    setGameMessage("Catch the hearts! Click them before they disappear! 💕")
    
    // Create initial hearts
    const initialHearts = Array.from({ length: 8 }, () => createHeart())
    setHearts(initialHearts)
  }

  const catchHeart = (heartId) => {
    if (clickedHearts.has(heartId)) return
    
    setClickedHearts(prev => new Set([...prev, heartId]))
    setGameScore(prev => {
      const newScore = prev + 1
      const randomIndex = newScore % gameMessages.length
      const randomMessage = gameMessages[randomIndex]
      setGameMessage(randomMessage)
      return newScore
    })
    
    // Remove the caught heart and add a new one
    setTimeout(() => {
      setHearts(prev => prev.filter(heart => heart.id !== heartId))
      if (gameActive) {
        setHearts(prev => [...prev, createHeart()])
      }
    }, 300)
  }

  const stopGame = () => {
    setGameActive(false)
    setHearts([])
    setClickedHearts(new Set())
    if (gameScore > 0) {
      setGameMessage(`Amazing! You caught ${gameScore} hearts! You're incredible! 🌟`)
    } else {
      setGameMessage("Ready to play? Let's catch some love together! 💕")
    }
  }

  useEffect(() => {
    if (gameActive) {
      const interval = setInterval(() => {
        setHearts(prev => {
          // Remove old hearts and add new ones
          const filteredHearts = prev.filter(heart => !clickedHearts.has(heart.id))
          if (filteredHearts.length < 6) {
            return [...filteredHearts, createHeart()]
          }
          return filteredHearts
        })
      }, 2000)

      return () => clearInterval(interval)
    }
  }, [gameActive, clickedHearts, createHeart])

  return (
    <div className="page-content">
      <div className="game-section">
        <h2 className="page-title">Love Game</h2>
        
        <div className="game-container">
          <div className="game-info">
            <div className="score-display">Score: {gameScore} 💖</div>
            <div className="game-message">{gameMessage}</div>
          </div>

          <div className="game-area">
            {hearts.map(heart => (
              <div
                key={heart.id}
                className={`game-heart ${clickedHearts.has(heart.id) ? 'caught' : ''}`}
                style={{
                  left: `${heart.x}%`,
                  top: `${heart.y}%`,
                  fontSize: `${heart.size * 2}rem`,
                }}
                onClick={() => catchHeart(heart.id)}
              >
                {heart.emoji}
              </div>
            ))}
          </div>

          <div className="game-controls">
            {!gameActive ? (
              <button className="game-button start" onClick={startGame}>
                Start Game 💕
              </button>
            ) : (
              <button className="game-button stop" onClick={stopGame}>
                Stop Game 🛑
              </button>
            )}
          </div>

          <div className="love-quotes">
            <div className="quote-card">
              <p>"Playing games with you makes every moment magical ✨"</p>
            </div>
            <div className="quote-card">
              <p>"Your laughter is the sweetest victory 🎉"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [showMessage, setShowMessage] = useState(false)
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0)
  const [gameScore, setGameScore] = useState(0)
  const [gameActive, setGameActive] = useState(false)
  
  const loveMessages = useMemo(() => [
    "Dear Oyindamola, you bring peace to my restless heart 🌙",
    "In your presence, I find the calm I've been searching for ✨",
    "Your gentle spirit makes every moment feel like a quiet blessing 🕊️",
    "With you, even silence speaks volumes of love 💙",
    "You are my sanctuary in this chaotic world 🌸"
  ], [])

  const memoryMessages = useMemo(() => [
    "Remember when we first talked under the stars? That's when I knew you were special ⭐",
    "Every laugh we've shared has become a treasured memory in my heart 💫",
    "The way you see beauty in simple things inspires me every day 🌺",
    "Your wisdom and kindness have shaped who I am becoming 🦋",
    "In quiet moments with you, I've found my truest self 🌊"
  ], [])

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 1500)
    return () => clearTimeout(timer)
  }, [currentPage])

  useEffect(() => {
    if (showMessage && currentPage !== 'game') {
      const messages = currentPage === 'home' ? loveMessages : memoryMessages
      const interval = setInterval(() => {
        setCurrentMessageIndex((prev) => (prev + 1) % messages.length)
      }, 5000)
      return () => clearInterval(interval)
    }
  }, [showMessage, currentPage, loveMessages, memoryMessages])

  const createFloatingElements = () => {
    const emoji = currentPage === 'home' ? '✨' : currentPage === 'memories' ? '🌸' : '💕'
    return Array.from({ length: 15 }, (_, i) => (
      <div
        key={i}
        className="floating-element"
        style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 8}s`,
          animationDuration: `${8 + Math.random() * 4}s`
        }}
      >
        {emoji}
      </div>
    ))
  }

  const renderCurrentPage = () => {
    switch(currentPage) {
      case 'home':
        return (
          <HomePage 
            showMessage={showMessage}
            loveMessages={loveMessages}
            currentMessageIndex={currentMessageIndex}
          />
        )
      case 'memories':
        return (
          <MemoriesPage 
            showMessage={showMessage}
            memoryMessages={memoryMessages}
            currentMessageIndex={currentMessageIndex}
          />
        )
      case 'game':
        return (
          <GamePage 
            gameScore={gameScore}
            setGameScore={setGameScore}
            gameActive={gameActive}
            setGameActive={setGameActive}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="app-container">
      <div className="floating-container">
        {createFloatingElements()}
      </div>

      <nav className="navigation">
        <button 
          className={`nav-button ${currentPage === 'home' ? 'active' : ''}`}
          onClick={() => {
            setCurrentPage('home')
            setShowMessage(false)
            setCurrentMessageIndex(0)
            setGameActive(false)
          }}
        >
          Home
        </button>
        <button 
          className={`nav-button ${currentPage === 'memories' ? 'active' : ''}`}
          onClick={() => {
            setCurrentPage('memories')
            setShowMessage(false)
            setCurrentMessageIndex(0)
            setGameActive(false)
          }}
        >
          Memories
        </button>
        <button 
          className={`nav-button ${currentPage === 'game' ? 'active' : ''}`}
          onClick={() => {
            setCurrentPage('game')
            setShowMessage(false)
            setCurrentMessageIndex(0)
          }}
        >
          Love Game
        </button>
      </nav>

      {renderCurrentPage()}

      <div className="footer">
        <p>With gentle love and quiet admiration</p>
        <div className="date">December 2025</div>
      </div>
    </div>
  )
}

export default App