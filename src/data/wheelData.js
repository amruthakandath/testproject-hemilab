export const wheelData = [
  {
    id: 1,
    label: "JACKPOT!",
    color: "#FFD700",
    prize: "1000 COINS",
    emoji: "🎉",
    type: "jackpot"
  },
  {
    id: 2,
    label: "500 COINS",
    color: "#FF6B6B",
    prize: "500 COINS",
    emoji: "💰",
    type: "coins"
  },
  {
    id: 3,
    label: "100 COINS",
    color: "#4ECDC4",
    prize: "100 COINS",
    emoji: "🪙",
    type: "coins"
  },
  {
    id: 4,
    label: "50 COINS",
    color: "#45B7D1",
    prize: "50 COINS",
    emoji: "💎",
    type: "coins"
  },
  {
    id: 5,
    label: "25 COINS",
    color: "#96CEB4",
    prize: "25 COINS",
    emoji: "⭐",
    type: "coins"
  },
  {
    id: 6,
    label: "10 COINS",
    color: "#FFEAA7",
    prize: "10 COINS",
    emoji: "✨",
    type: "coins"
  },
  {
    id: 7,
    label: "BETTER LUCK!",
    color: "#DDA0DD",
    prize: "0 COINS",
    emoji: "🍀",
    type: "lose"
  },
  {
    id: 8,
    label: "SPIN AGAIN!",
    color: "#98D8C8",
    prize: "FREE SPIN",
    emoji: "🔄",
    type: "bonus"
  }
]

// Alternative wheel configurations
export const alternativeWheels = {
  colors: [
    {
      id: 1,
      label: "Red",
      color: "#FF0000",
      probability: 0.125
    },
    {
      id: 2,
      label: "Blue",
      color: "#0000FF",
      probability: 0.125
    },
    {
      id: 3,
      label: "Green",
      color: "#00FF00",
      probability: 0.125
    },
    {
      id: 4,
      label: "Yellow",
      color: "#FFFF00",
      probability: 0.125
    },
    {
      id: 5,
      label: "Purple",
      color: "#800080",
      probability: 0.125
    },
    {
      id: 6,
      label: "Orange",
      color: "#FFA500",
      probability: 0.125
    },
    {
      id: 7,
      label: "Pink",
      color: "#FFC0CB",
      probability: 0.125
    },
    {
      id: 8,
      label: "Brown",
      color: "#A52A2A",
      probability: 0.125
    }
  ],
  
  numbers: [
    { id: 1, label: "1", color: "#FF6B6B", probability: 0.125 },
    { id: 2, label: "2", color: "#4ECDC4", probability: 0.125 },
    { id: 3, label: "3", color: "#45B7D1", probability: 0.125 },
    { id: 4, label: "4", color: "#96CEB4", probability: 0.125 },
    { id: 5, label: "5", color: "#FFEAA7", probability: 0.125 },
    { id: 6, label: "6", color: "#DDA0DD", probability: 0.125 },
    { id: 7, label: "7", color: "#8B4513", probability: 0.125 },
    { id: 8, label: "8", color: "#90EE90", probability: 0.125 }
  ]
}
