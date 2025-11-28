function Msg1() {
  return <p>First Functional Component</p>;
}

function Msg2() {
  return <p>Second Functional Component</p>;
}

function Msg3() {
  return <p>Third Functional Component</p>;
}

function Task3() {
  return (
    <>
      <Msg1 />
      <Msg2 />
      <Msg3 />
    </>
  );
}

export default Task3;
