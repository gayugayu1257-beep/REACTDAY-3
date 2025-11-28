import React, { Component } from "react";

class Task7 extends Component {
  state = { count: 0 };

  render() {
    return <h2>Counter: {this.state.count}</h2>;
  }
}

export default Task7;
