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
      <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-12 px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Ex 2b: Stateless Class Component</h2>
          
          <div className="bg-white rounded-lg shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-48"></div>
            
            <div className="p-8">
              <h3 className="text-3xl font-bold text-gray-800 mb-2">{title}</h3>
              <p className="text-lg text-gray-600 mb-4">by {artist}</p>
              <p className="text-gray-700 mb-6 leading-relaxed">{description}</p>
              
              <div className="flex items-center justify-between border-t pt-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">Price</p>
                  <div className="text-4xl font-bold text-green-600">
                    {this.formatPrice(price)}
                  </div>
                </div>
                <button className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition">
                  Add to Cart
                </button>
              </div>
              
              <p className="text-xs text-gray-400 mt-6 text-center">
                ℹ️ This is a stateless component - receives data via props only
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default StatelessDisplay;
