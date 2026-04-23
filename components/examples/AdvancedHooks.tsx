import React, { createContext, useContext, useReducer, useRef, useState } from 'react';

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

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, { items: [], total: 0 });

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};

const ProductList: React.FC = () => {
  const { dispatch } = useCart();
  const inputRef = useRef<HTMLInputElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);

  const products = [
    { id: 1, name: 'Abstract Art', price: 500 },
    { id: 2, name: 'Portrait Painting', price: 800 },
    { id: 3, name: 'Landscape Photo', price: 600 },
    { id: 4, name: 'Modern Sculpture', price: 1200 }
  ];

  const addToCart = (product: CartItem) => {
    dispatch({ type: 'ADD_ITEM', payload: { ...product, quantity: 1 } });
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const addCustomItem = () => {
    if (priceRef.current?.value && inputRef.current?.value) {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          id: Date.now(),
          name: inputRef.current.value,
          price: parseFloat(priceRef.current.value),
          quantity: 1
        }
      });
      inputRef.current.value = '';
      priceRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-4 text-gray-800">🎨 Products</h3>
      <p className="text-sm text-gray-500 mb-4">useRef for DOM access</p>
      
      <div className="space-y-3 mb-6">
        {products.map(product => (
          <div key={product.id} className="flex justify-between items-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 transition">
            <div>
              <span className="font-semibold text-gray-800">{product.name}</span>
              <span className="text-green-600 font-bold ml-2">${product.price}</span>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
            >
              + Add
            </button>
          </div>
        ))}
      </div>

      <div className="border-t pt-6">
        <h4 className="font-bold mb-3 text-gray-700">➕ Add Custom Item</h4>
        <input
          ref={inputRef}
          type="text"
          placeholder="Item name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          ref={priceRef}
          type="number"
          placeholder="Price"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={addCustomItem}
          className="w-full px-4 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600 transition font-semibold"
        >
          Add Custom Item
        </button>
      </div>
    </div>
  );
};

const CartDisplay: React.FC = () => {
  const { state, dispatch } = useCart();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <h3 className="text-2xl font-bold mb-4 text-gray-800">🛒 Shopping Cart</h3>
      <p className="text-sm text-gray-500 mb-4">useContext & useReducer</p>
      
      {state.items.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">Cart is empty</p>
          <p className="text-gray-400 text-sm mt-2">Add items from the product list</p>
        </div>
      ) : (
        <>
          <div className="space-y-3 mb-6">
            {state.items.map(item => (
              <div key={item.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <span className="font-semibold text-gray-800">{item.name}</span>
                  <span className="text-gray-600 ml-2">×{item.quantity}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-bold text-green-600">${item.price * item.quantity}</span>
                  <button
                    onClick={() => dispatch({ type: 'REMOVE_ITEM', payload: item.id })}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition text-sm font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4 bg-green-50 p-4 rounded-lg">
              <span className="text-xl font-bold text-gray-800">Total:</span>
              <span className="text-3xl font-bold text-green-600">${state.total}</span>
            </div>
            <button
              onClick={() => dispatch({ type: 'CLEAR_CART' })}
              className="w-full px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition font-semibold"
            >
              🗑️ Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

const AdvancedHooksDemo: React.FC = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-2 text-gray-800">Ex 3b: Advanced Hooks</h2>
          <p className="text-gray-600 mb-8">useContext, useReducer & useRef Demo</p>
          
          <div className="grid lg:grid-cols-2 gap-8">
            <ProductList />
            <CartDisplay />
          </div>

          <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h4 className="font-bold text-blue-900 mb-2">📚 Concepts Demonstrated:</h4>
            <ul className="space-y-1 text-blue-800">
              <li>✓ <strong>useContext:</strong> Share cart state across components</li>
              <li>✓ <strong>useReducer:</strong> Manage complex state with actions (ADD, REMOVE, CLEAR)</li>
              <li>✓ <strong>useRef:</strong> Direct DOM access for input fields</li>
              <li>✓ <strong>Custom Hook:</strong> useCart() encapsulates context logic</li>
            </ul>
          </div>
        </div>
      </div>
    </CartProvider>
  );
};

export default AdvancedHooksDemo;
