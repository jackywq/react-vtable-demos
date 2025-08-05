import "./App.css";
import VTable from "./VTable";
import VMergeTable from "./VMergeTable";
import VirtualScrollTable from "./VirtualScrollTable";
import CanvasTable from "./CanvasTable";
function App() {
  return (
    <div className="App">
      {/* <VTable />
      <VMergeTable /> */}
      <h1>百万级数据秒级渲染：</h1>
      <VirtualScrollTable />
      <CanvasTable />
    </div>
  );
}

export default App;
