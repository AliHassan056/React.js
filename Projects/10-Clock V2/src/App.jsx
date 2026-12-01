import AppName from "./Components/AppName";
import CurrentTime from "./Components/CurrentTime";
import './App.css';
function App() {
  return <>
    <center>
      <AppName appName={"PAKISTAN CLOCK"}></AppName>
      <h1 className="randomText">This is the clock that shows time (Obviously)</h1>
      <CurrentTime></CurrentTime>
    </center>
  </>
}

export default App;
