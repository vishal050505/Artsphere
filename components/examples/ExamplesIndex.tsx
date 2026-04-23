import React from 'react';
import { Link } from 'react-router-dom';

const ExamplesIndex: React.FC = () => {
  const examples = [
    {
      id: 'ex1',
      title: 'Ex 1: MERN Environment Setup',
      description: 'Installation and configuration guide',
      path: null,
      doc: 'See LAB_MANUAL.md',
      icon: '⚙️'
    },
    {
      id: 'ex2a',
      title: 'Ex 2a: Stateful Class Component',
      description: 'Counter with state management using class component',
      path: '/examples/stateful',
      icon: '🔢'
    },
    {
      id: 'ex2b',
      title: 'Ex 2b: Stateless Class Component',
      description: 'Display component receiving data via props',
      path: '/examples/stateless',
      icon: '🎨'
    },
    {
      id: 'ex3a',
      title: 'Ex 3a: useState & useEffect',
      description: 'Artwork gallery with hooks for state and side effects',
      path: '/examples/hooks',
      icon: '🪝'
    },
    {
      id: 'ex3b',
      title: 'Ex 3b: Advanced Hooks',
      description: 'Shopping cart with useContext, useReducer & useRef',
      path: '/examples/advanced',
      icon: '🚀'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            21CSS301T - Full Stack Development
          </h1>
          <p className="text-xl text-gray-600 mb-2">Lab Exercises - React Concepts</p>
          <p className="text-gray-500">ArtSphere Project Implementation</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {examples.map((example) => (
            <div
              key={example.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-6 text-white">
                <div className="text-4xl mb-2">{example.icon}</div>
                <h3 className="text-2xl font-bold">{example.title}</h3>
              </div>
              
              <div className="p-6">
                <p className="text-gray-600 mb-4">{example.description}</p>
                
                {example.path ? (
                  <Link
                    to={example.path}
                    className="inline-block w-full text-center px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
                  >
                    View Example →
                  </Link>
                ) : (
                  <div className="text-center px-6 py-3 bg-gray-100 text-gray-600 rounded-lg font-semibold">
                    {example.doc}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📚 Documentation</h2>
          <p className="text-gray-600 mb-4">
            Complete lab manual with detailed explanations, code, and outputs is available in:
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
            <code className="text-blue-800 font-mono">LAB_MANUAL.md</code>
          </div>
          
          <h3 className="text-xl font-bold text-gray-800 mb-3 mt-6">Quick Links:</h3>
          <div className="grid md:grid-cols-2 gap-3">
            <Link to="/" className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-center">
              🏠 Home (Gallery)
            </Link>
            <Link to="/login" className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-center">
              🔐 Login
            </Link>
            <Link to="/cart" className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-center">
              🛒 Cart
            </Link>
            <Link to="/admin" className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition text-center">
              👨‍💼 Admin Panel
            </Link>
          </div>
        </div>

        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>ArtSphere - Modern Online Gallery & Marketplace</p>
          <p className="mt-2">Built with React, TypeScript, and Vite</p>
        </div>
      </div>
    </div>
  );
};

export default ExamplesIndex;
