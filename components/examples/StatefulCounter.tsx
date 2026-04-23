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
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-2 text-gray-800">Ex 2a: Stateful Class Component</h2>
          <p className="text-sm text-gray-500 mb-6">Counter with State Management</p>
          
          <div className="text-6xl font-bold text-blue-600 mb-4 text-center py-8">
            {this.state.count}
          </div>
          
          <p className="text-gray-600 mb-6 text-center bg-blue-50 p-3 rounded">
            {this.state.message}
          </p>
          
          <div className="flex gap-2">
            <button 
              onClick={this.increment}
              className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold transition"
            >
              + Increment
            </button>
            <button 
              onClick={this.decrement}
              className="flex-1 px-4 py-3 bg-red-500 text-white rounded-lg hover:bg-red-600 font-semibold transition"
            >
              - Decrement
            </button>
            <button 
              onClick={this.reset}
              className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 font-semibold transition"
            >
              ↻ Reset
            </button>
          </div>
        </div>
      </div>
    );
  }
}

export default StatefulCounter;
