import React, { Component } from "react";

class MiniProject4 extends Component {
  state = { time: new Date().toLocaleTimeString() };

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState({ time: new Date().toLocaleTimeString() });
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  render() {
    return (
      <div>
        <h2>Mini Project 4</h2>
        <h3 className="timer">Current Time: {this.state.time}</h3>
      </div>
    );
  }
}

export default MiniProject4;
