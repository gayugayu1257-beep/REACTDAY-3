function Child() {
  return <p>This is Child Component</p>;
}

function Task12() {
  return (
    <div>
      <h3>Parent Component</h3>
      <Child />
    </div>
  );
}

export default Task12;
