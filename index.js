
function FunctionComponent() {
  return <h2>This is a Function Component</h2>;
}


class ClassComponent extends React.Component {
  render() {
    return <h2>This is a Class Component</h2>;
  }
}


const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <>
    <FunctionComponent />
    <ClassComponent />
  </>
);