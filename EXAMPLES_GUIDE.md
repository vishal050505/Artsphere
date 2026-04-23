# Lab Exercises Quick Reference

## 🚀 How to Access Lab Examples

After running `npm run dev`, navigate to these URLs:

### Main Examples Page
```
http://localhost:5173/#/examples
```

### Individual Exercises

1. **Ex 2a - Stateful Class Component**
   ```
   http://localhost:5173/#/examples/stateful
   ```

2. **Ex 2b - Stateless Class Component**
   ```
   http://localhost:5173/#/examples/stateless
   ```

3. **Ex 3a - useState & useEffect**
   ```
   http://localhost:5173/#/examples/hooks
   ```

4. **Ex 3b - Advanced Hooks (useContext, useReducer, useRef)**
   ```
   http://localhost:5173/#/examples/advanced
   ```

## 📁 File Locations

All example components are in:
```
components/examples/
├── ExamplesIndex.tsx      # Main navigation page
├── StatefulCounter.tsx    # Ex 2a
├── StatelessDisplay.tsx   # Ex 2b
├── HooksGallery.tsx       # Ex 3a
└── AdvancedHooks.tsx      # Ex 3b
```

## 📖 Documentation

Complete lab manual with detailed explanations:
```
LAB_MANUAL.md
```

## 🎯 Concepts Covered

### Ex 2a - Stateful Class Component
- Class component with state
- setState() method
- Event handlers
- State updates and re-rendering

### Ex 2b - Stateless Class Component
- Pure presentation component
- Props-based rendering
- No state management
- Reusable UI components

### Ex 3a - useState & useEffect
- useState for state management
- useEffect for side effects
- Dependency arrays
- Component lifecycle
- Cleanup functions

### Ex 3b - Advanced Hooks
- useContext for global state
- useReducer for complex state logic
- useRef for DOM access
- Custom hooks
- Context Provider pattern

## 🏃 Running the Project

```bash
# Install dependencies
npm install

# Set API key in .env.local
GEMINI_API_KEY=your_key_here

# Run development server
npm run dev

# Build for production
npm run build
```

## 📝 Main Project Features

The ArtSphere project already uses these concepts:

- **App.tsx**: useState, useEffect
- **All Components**: Functional components
- **Router**: React Router DOM
- **State Management**: Props and state
- **Type Safety**: TypeScript

## 🎨 Project Structure

```
artsphere/
├── components/
│   ├── examples/          # Lab exercise examples
│   ├── Gallery.tsx        # Main gallery
│   ├── Cart.tsx           # Shopping cart
│   ├── Login.tsx          # Authentication
│   └── ...
├── services/
│   ├── geminiService.ts   # AI integration
│   └── storageService.ts  # Local storage
├── App.tsx                # Main app with routing
├── types.ts               # TypeScript definitions
└── LAB_MANUAL.md          # Complete documentation
```

## 💡 Tips

1. Open browser console (F12) to see useEffect logs
2. Check document title changes in Ex 3a
3. Try adding custom items in Ex 3b
4. All examples are fully interactive
5. Responsive design works on mobile

## 🔗 Additional Routes

- `/` - Main gallery
- `/login` - Login page
- `/register` - Registration
- `/cart` - Shopping cart
- `/admin` - Admin panel (requires admin login)
- `/profile` - User dashboard
- `/examples` - Lab exercises index

---

**Course:** 21CSS301T - Full Stack Development  
**Project:** ArtSphere - Modern Online Gallery & Marketplace
