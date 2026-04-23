# 21CSS301T FULL STACK DEVELOPMENT - LAB MANUAL

## ArtSphere Project - React Concepts Implementation

---

## Ex No: 1 - Setting up MERN Environment
**Date:** 24-2-2026

### Prerequisites
- Node.js (v16 or higher)
- npm (Node Package Manager)
- Code Editor (VS Code recommended)
- MongoDB (for backend - optional for this frontend project)

### Installation Steps

#### 1. Install Node.js
- Download from: https://nodejs.org/
- Verify installation:
```bash
node --version
npm --version
```

#### 2. Create React Project with Vite
```bash
npm create vite@latest artsphere -- --template react-ts
cd artsphere
```

#### 3. Install Dependencies
```bash
npm install
npm install react-router-dom
npm install @google/genai
```

#### 4. Install Development Dependencies
```bash
npm install -D @types/node typescript @vitejs/plugin-react
```

#### 5. Project Structure
```
artsphere/
├── components/          # React components
├── services/           # API services
├── types.ts            # TypeScript types
├── App.tsx             # Main app component
├── index.tsx           # Entry point
├── package.json        # Dependencies
└── vite.config.ts      # Vite configuration
```

#### 6. Configuration Files

**vite.config.ts:**
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
})
```

**tsconfig.json:**
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "jsx": "react-jsx",
    "strict": true
  }
}
```

#### 7. Run Development Server
```bash
npm run dev
```

#### 8. Build for Production
```bash
npm run build
```

### Environment Variables
Create `.env.local` file:
```
GEMINI_API_KEY=your_api_key_here
```

---

## Ex No: 2a - Stateful Class Component
**Date:** 27-1-2026

### Program: Counter Component with State Management

**File:** `components/examples/StatefulCounter.tsx`

```typescript
import React, { Component } from 'react';

interface CounterState {
  count: number;
  message: string;
}

class StatefulCounter extends Component<{}, CounterState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
      message: 'Click the button to increment'
    };
  }

  increment = () => {
    this.setState(prevState => ({
      count: prevState.count + 1,
      message: `Count increased to ${prevState.count + 1}`
    }));
  };

  decrement = () => {
    this.setState(prevState => ({
      count: prevState.count - 1,
      message: `Count decreased to ${prevState.count - 1}`
    }));
  };

  reset = () => {
    this.setState({
      count: 0,
      message: 'Counter reset to 0'
    });
  };

  render() {
    return (
      <div className="p-6 bg-white rounded-lg shadow-md max-w-md mx-auto">
        <h2 className="text-2xl font-bold mb-4">Stateful Class Component</h2>
        <div className="text-4xl font-bold text-blue-600 mb-4">
          {this.state.count}
        </div>
        <p className="text-gray-600 mb-4">{this.state.message}</p>
        <div className="flex gap-2">
          <button 
            onClick={this.increment}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Increment
          </button>
          <button 
            onClick={this.decrement}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Decrement
          </button>
          <button 
            onClick={this.reset}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Reset
          </button>
        </div>
      </div>
    );
  }
}

export default StatefulCounter;
```

### Output:
```
Initial State:
Count: 0
Message: "Click the button to increment"

After clicking Increment:
Count: 1
Message: "Count increased to 1"

After clicking Decrement:
Count: 0
Message: "Count decreased to 0"

After clicking Reset:
Count: 0
Message: "Counter reset to 0"
```

### Explanation:
- Uses `Component` class with state management
- `constructor()` initializes state
- `setState()` updates state and triggers re-render
- Event handlers bound using arrow functions

---

## Ex No: 2b - Stateless Class Component
**Date:** 27-1-2026

### Program: Display Component without State

**File:** `components/examples/StatelessDisplay.tsx`

```typescript
import React, { Component } from 'react';

interface DisplayProps {
  title: string;
  description: string;
  price: number;
  artist: string;
}

class StatelessDisplay extends Component<DisplayProps> {
  formatPrice(price: number): string {
    return `$${price.toLocaleString()}`;
  }

  render() {
    const { title, description, price, artist } = this.props;
    
    return (
      <div className="p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg shadow-lg max-w-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
        <p className="text-sm text-gray-600 mb-1">by {artist}</p>
        <p className="text-gray-700 mb-4">{description}</p>
        <div className="text-3xl font-bold text-green-600">
          {this.formatPrice(price)}
        </div>
        <p className="text-xs text-gray-500 mt-2">Stateless Class Component</p>
      </div>
    );
  }
}

export default StatelessDisplay;
```

### Usage Example:
```typescript
<StatelessDisplay 
  title="Starry Night"
  artist="Vincent van Gogh"
  description="A beautiful masterpiece"
  price={5000000}
/>
```

### Output:
```
Title: Starry Night
Artist: by Vincent van Gogh
Description: A beautiful masterpiece
Price: $5,000,000
```

### Explanation:
- Pure presentation component
- No state management
- Receives data via props
- Renders UI based on props only

---

## Ex No: 3a - React Hooks (useState & useEffect)
**Date:** 3-2-2026

### Program: Artwork Gallery with Hooks

**File:** `components/examples/HooksGallery.tsx`

```typescript
import React, { useState, useEffect } from 'react';

interface Artwork {
  id: number;
  title: string;
  artist: string;
  price: number;
}

const HooksGallery: React.FC = () => {
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [count, setCount] = useState(0);

  // useEffect - Component Mount
  useEffect(() => {
    console.log('Component mounted');
    loadArtworks();
    return () => console.log('Component will unmount');
  }, []);

  // useEffect - Watch filter changes
  useEffect(() => {
    console.log(`Filter changed to: ${filter}`);
  }, [filter]);

  // useEffect - Watch count changes
  useEffect(() => {
    document.title = `Gallery (${count} views)`;
  }, [count]);

  const loadArtworks = () => {
    setTimeout(() => {
      setArtworks([
        { id: 1, title: 'Sunset', artist: 'John Doe', price: 1200 },
        { id: 2, title: 'Ocean', artist: 'Jane Smith', price: 1500 },
        { id: 3, title: 'Mountain', artist: 'Bob Wilson', price: 1800 }
      ]);
      setLoading(false);
    }, 1000);
  };

  const filteredArtworks = artworks.filter(art =>
    art.title.toLowerCase().includes(filter.toLowerCase())
  );

  if (loading) {
    return <div className="text-center p-8">Loading artworks...</div>;
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-4">useState & useEffect Demo</h2>
      
      <div className="mb-4 flex gap-4">
        <input
          type="text"
          placeholder="Search artworks..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="flex-1 px-4 py-2 border rounded"
        />
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Views: {count}
        </button>
      </div>

      <div className="grid gap-4">
        {filteredArtworks.map(art => (
          <div key={art.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-bold">{art.title}</h3>
            <p className="text-gray-600">by {art.artist}</p>
            <p className="text-green-600 font-bold">${art.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HooksGallery;
```

### Output:
```
Initial Load:
"Loading artworks..."

After 1 second:
Search: [input field]  Views: 0 [button]

Artworks displayed:
1. Sunset by John Doe - $1200
2. Ocean by Jane Smith - $1500
3. Mountain by Bob Wilson - $1800

After typing "sun" in search:
1. Sunset by John Doe - $1200

After clicking Views button:
Views: 1 (and document.title updates)
```

### Explanation:
- `useState`: Manages component state (artworks, loading, filter, count)
- `useEffect` with []: Runs once on mount
- `useEffect` with [filter]: Runs when filter changes
- `useEffect` with [count]: Updates document title

---

## Ex No: 3b - Advanced Hooks (useContext, useReducer, useRef)
**Date:** 11-3-2026

### Program: Shopping Cart with Advanced Hooks

**File:** `components/examples/AdvancedHooks.tsx`

```typescript
import React, { createContext, useContext, useReducer, useRef, useState } from 'react';

// Context Setup
interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

interface CartState {
  items: CartItem[];
  total: number;
}

type CartAction =
  | { type: 'ADD_ITEM'; payload: CartItem }
  | { type: 'REMOVE_ITEM'; payload: number }
  | { type: 'CLEAR_CART' };

const CartContext = createContext<{
  state: CartState;
  dispatch: React.Dispatch<CartAction>;
} | null>(null);

// Reducer Function
const cartReducer = (state: CartState, action: CartAction): CartState => {
  switch (action.type) {
    case 'ADD_ITEM':
      const existing = state.items.find(item => item.id === action.payload.id);
      const newItems = existing
        ? state.items.map(item =>
            item.id === action.payload.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          )
        : [...state.items, action.payload];
      
      const newTotal = newItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: newItems, total: newTotal };

    case 'REMOVE_ITEM':
      const filteredItems = state.items.filter(item => item.id !== action.payload);
      const updatedTotal = filteredItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
      return { items: filteredItems, total: updatedTotal };

    case 'CLEAR_CART':
      return { items: [], total: 0 };

    default:
      return state;
  }
};

// Provider Component
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

// Custom Hook
const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

// Product Component
const ProductList: React.FC = () => {
  const { dispatch } = useCart();
  const inputRef = useRef<HTMLInputElement>(null);
  const [customPrice, setCustomPrice] = useState('');

  const products = [
    { id: 1, name: 'Abstract Art', price: 500 },
    { id: 2, name: 'Portrait', price: 800 },
    { id: 3, name: 'Landscape', price: 600 }
  ];

  const addToCart = (product: CartItem) => {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, quantity: 1 } });
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const addCustomItem = () => {
    if (customPrice && inputRef.current?.value) {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          id: Date.now(),
          name: inputRef.current.value,
          price: parseFloat(customPrice),
          quantity: 1
        }
      });
      inputRef.current.value = '';
      setCustomPrice('');
    }
  };

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-xl font-bold mb-4">Products (useRef Demo)</h3>
      
      <div className="mb-4 space-y-2">
        {products.map(product => (
          <div key={product.id} className="flex justify-between items-center p-2 border rounded">
            <span>{product.name} - ${product.price}</span>
            <button
              onClick={() => addToCart(product)}
              className="px-3 py-1 bg-blue-500 text-white rounded text-sm"
            >
              Add
            </button>
          </div>
        ))}
      </div>

      <div className="border-t pt-4">
        <h4 className="font-bold mb-2">Add Custom Item:</h4>
        <input
          ref={inputRef}
          type="text"
          placeholder="Item name"
          className="w-full px-3 py-2 border rounded mb-2"
        />
        <input
          type="number"
          placeholder="Price"
          value={customPrice}
          onChange={(e) => setCustomPrice(e.target.value)}
          className="w-full px-3 py-2 border rounded mb-2"
        />
        <button
          onClick={addCustomItem}
          className="w-full px-3 py-2 bg-green-500 text-white rounded"
        >
          Add Custom Item
        </button>
      </div>
    </div>
  );
};

// Cart Display Component
const CartDisplay: React.FC = () => {
  const { state, dispatch } = useCart();

  return (
    <div className="p-4 bg-white rounded shadow">
      <h3 className="text-xl font-bold mb-4">Cart (useContext & useReducer)</h3>
      
      {state.items.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          <div className="space-y-2 mb-4">
            {state.items.map(item => (
              <div key={item.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                <div>
                  <span className="font-medium">{item.name}</span>
                  <span className="text-gray-600 ml-2">x{item.quantity}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-bold">${item.price * item.quantity}</span>
                  <button
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                    className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-xl font-bold">Total:</span>
              <span className="text-2xl font-bold text-green-600">${state.total}</span>
            </div>
            <button
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              className="w-full px-4 py-2 bg-gray-500 text-white rounded"
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

// Main Component
const AdvancedHooksDemo: React.FC = () => {
  return (
    <CartProvider>
      <div className="p-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Advanced Hooks Demo</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <ProductList />
          <CartDisplay />
        </div>
      </div>
    </CartProvider>
  );
};

export default AdvancedHooksDemo;
```

### Output:
```
Initial State:
Products:
- Abstract Art - $500 [Add]
- Portrait - $800 [Add]
- Landscape - $600 [Add]

Cart: Cart is empty

After clicking "Add" on Abstract Art:
Cart:
- Abstract Art x1 - $500 [Remove]
Total: $500

After clicking "Add" on Abstract Art again:
Cart:
- Abstract Art x2 - $1000 [Remove]
Total: $1000

After adding Portrait:
Cart:
- Abstract Art x2 - $1000 [Remove]
- Portrait x1 - $800 [Remove]
Total: $1800

After clicking "Clear Cart":
Cart: Cart is empty
```

### Explanation:
- **useContext**: Shares cart state across components without prop drilling
- **useReducer**: Manages complex cart state with actions (ADD, REMOVE, CLEAR)
- **useRef**: Direct DOM access for input field focus
- **Custom Hook**: useCart() encapsulates context logic

---

## Implementation in ArtSphere Project

### Current Usage in Project:

1. **useState & useEffect** - `App.tsx`
   - User authentication state
   - Cart management
   - Session persistence

2. **Functional Components** - All components
   - Gallery, Cart, Login, Register
   - Modern React patterns

3. **Props & State Management**
   - Parent-child communication
   - Event handlers

### To Run Examples:
Add route in `App.tsx`:
```typescript
import StatefulCounter from './components/examples/StatefulCounter';
import StatelessDisplay from './components/examples/StatelessDisplay';
import HooksGallery from './components/examples/HooksGallery';
import AdvancedHooksDemo from './components/examples/AdvancedHooks';

// Add routes:
<Route path="/examples/stateful" element={<StatefulCounter />} />
<Route path="/examples/stateless" element={<StatelessDisplay title="Demo" artist="Artist" description="Description" price={1000} />} />
<Route path="/examples/hooks" element={<HooksGallery />} />
<Route path="/examples/advanced" element={<AdvancedHooksDemo />} />
```

---

## Conclusion

This lab manual demonstrates all required React concepts:
- ✅ MERN environment setup
- ✅ Stateful class components
- ✅ Stateless class components
- ✅ useState & useEffect hooks
- ✅ useContext, useReducer & useRef hooks

All concepts are implemented in the ArtSphere project with practical examples.
