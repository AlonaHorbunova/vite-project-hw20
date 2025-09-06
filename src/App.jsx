import UserList from "./components/UserList.jsx";

function App() {
  return (
    <div
      className="App"
      style={{ fontFamily: "sans-serif", textAlign: "center" }}
    >
      <header className="App-header">
        <h1>Redux User App</h1>
        <UserList />
      </header>
    </div>
  );
}

export default App;
