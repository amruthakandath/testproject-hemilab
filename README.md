# 3D Spin The Wheel 🎡

A beautiful, interactive 3D spin the wheel web application built with React and Three.js, featuring smooth animations, confetti effects, and a modern game interface.

## ✨ Features

- **3D Wheel**: Beautiful 3D wheel with 8 colorful segments
- **Smooth Spinning**: Physics-based spinning with easing and friction
- **Winner Selection**: Accurate winner calculation based on final wheel position
- **Celebration Effects**: Confetti and fireworks when someone wins
- **Seeded Randomness**: Reproducible results using Linear Congruential Generator
- **History Tracking**: Keep track of the last 5 results
- **Responsive Design**: Works perfectly on desktop and mobile
- **Keyboard Accessible**: Press Enter to spin
- **Camera Controls**: Drag to rotate and zoom the 3D view

## 🚀 Tech Stack

- **Frontend**: React 18 + Vite
- **3D Graphics**: Three.js + React Three Fiber + Drei
- **Styling**: CSS3 with modern features (backdrop-filter, gradients)
- **Testing**: Vitest for unit tests
- **Build Tool**: Vite for fast development and optimized builds

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd 3d-spin-wheel
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🎮 How to Use

1. **Spin the Wheel**: Click the "SPIN!" button or press Enter
2. **Watch the Animation**: The wheel spins with realistic physics
3. **See the Winner**: The winning segment is highlighted with celebration effects
4. **Track History**: View your recent results in the history panel
5. **Change Seed**: Modify the random seed for reproducible results
6. **Camera Control**: Drag to rotate, scroll to zoom

## 🏗️ Project Structure

```
src/
├── components/
│   ├── SpinWheel.jsx          # 3D wheel component
│   └── UIOverlay.jsx          # UI controls and displays
├── hooks/
│   ├── useSpinLogic.js        # Spinning physics and logic
│   └── useConfetti.js         # Celebration effects
├── data/
│   └── wheelData.js           # Wheel segments configuration
├── tests/
│   └── spinLogic.test.js      # Unit tests
├── App.jsx                    # Main application component
└── main.jsx                   # Application entry point
```

## 🔧 Technical Decisions

### 3D Implementation
- **React Three Fiber**: Chosen for seamless React + Three.js integration
- **Custom Geometry**: Built wheel segments using Three.js Shape and ExtrudeGeometry
- **Performance**: Optimized with useMemo for geometry calculations
- **Lighting**: Environment lighting for realistic appearance

### Physics & Animation
- **Custom Physics**: Implemented spinning logic without external physics libraries
- **Easing Functions**: Smooth ease-out with friction simulation
- **60fps Target**: Optimized animations for smooth performance
- **RequestAnimationFrame**: Proper animation loop management

### Randomness & Seeding
- **Linear Congruential Generator**: Lightweight, fast pseudo-random number generation
- **Reproducible Results**: Same seed always produces same sequence
- **Probability Support**: Framework for weighted segment selection

### UI/UX Design
- **Glassmorphism**: Modern backdrop-filter effects
- **Responsive Layout**: Mobile-first design approach
- **Accessibility**: Keyboard navigation and ARIA labels
- **Visual Feedback**: Disabled states, hover effects, and animations

## 🎨 Customization

### Adding New Segments
Edit `src/data/wheelData.js`:
```javascript
{
  id: 9,
  label: "New Item",
  color: "#FF5733",
  probability: 0.1
}
```

### Changing Colors
Modify the `color` property in wheel data or update the CSS variables.

### Wheel Themes
Switch between different wheel configurations:
- Food items (default)
- Colors
- Numbers
- Custom categories

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Tests cover:
- Winner calculation logic
- Random number generation
- Edge cases and boundary conditions

## 📱 Performance

- **Bundle Size**: < 1.5MB gzipped (excluding React)
- **Frame Rate**: Consistent 60fps on typical laptops
- **Memory Usage**: Efficient particle system cleanup
- **Mobile Optimization**: Touch-friendly controls and responsive design

## 🌟 Nice-to-Have Features

- [x] Seeded randomness
- [x] Keyboard accessibility
- [x] Basic tests
- [x] Responsive design
- [x] Celebration effects
- [ ] Segment customization UI
- [ ] glTF loader for 3D assets
- [ ] Drag-to-spin interaction
- [ ] Sound effects

## 🚀 Build & Deploy

**Development Build:**
```bash
npm run dev
```

**Production Build:**
```bash
npm run build
npm run preview
```

**Deploy:**
The built files in `dist/` can be deployed to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## ⏱️ Development Time

- **Project Setup**: 30 minutes
- **3D Wheel Component**: 2 hours
- **Physics & Animation**: 1.5 hours
- **UI Components**: 1 hour
- **Confetti Effects**: 45 minutes
- **Testing & Polish**: 45 minutes
- **Documentation**: 30 minutes

**Total: ~6.5 hours**

## 🎯 Future Enhancements

- **Multiplayer Support**: Real-time wheel spinning with friends
- **Custom Themes**: User-uploadable wheel designs
- **Advanced Physics**: More realistic spinning with momentum
- **Sound Integration**: Audio feedback and background music
- **Analytics**: Track spin statistics and patterns
- **Export Results**: Save and share wheel results

---

Built with ❤️ by Heimlabs Team

