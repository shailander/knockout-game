import { Route, Routes } from "react-router-dom";
import "./App.css";
import FanKnockoutMls from "./game/fan-knockout-mls";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<FanKnockoutMls />} />
        <Route path="/fan-knockout-mls" element={<FanKnockoutMls />} />
      </Routes>
    </div>
  );
}

export default App;
