import "./App.css";
import BoardHeader from "./components/TaskBoardPage/BoardHeader";
import CardContainer from "./components/CardContainer/CardContainer";

function App() {
  return (
    <div className="app-layout">
      <BoardHeader />

      <div className="board-columns">
        <CardContainer title="To do" count={3} />
        <CardContainer title="In Progress" count={2} />
        <CardContainer title="In Review" count={4} />
        <CardContainer title="Done" count={3} />
      </div>
    </div>
  );
}

export default App;