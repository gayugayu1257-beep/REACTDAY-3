import React, { Component } from "react";

class ClassOne extends Component {
  render() {
    return <p>Class Component One</p>;
  }
}

class ClassTwo extends Component {
  render() {
    return <p>Class Component Two</p>;
  }
}

function Task6() {
  return (
    <>
      <ClassOne />
      <ClassTwo />
    </>
  );
}

export default Task6;
