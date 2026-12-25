import { Route , Routes } from "react-router-dom";
import LayoutMain from "./Layout/LayoutMain";
import Home from "./Home";

function App() {
  return (
    <Routes>

      <Route element={<LayoutMain/>}>

        <Route index element={<Home/>}/>

      </Route>
      
    </Routes>
  );
}

export default App;
