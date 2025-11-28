import React, { Component } from "react";

class MiniProject2 extends Component {
  state = { count: 0 };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <h2>Mini Project 2</h2>
        <h3>Count: {this.state.count}</h3>
        <button className="btn" onClick={this.increment}>Click Me</button>
      </div>
    );
  }
}

export default MiniProject2;
