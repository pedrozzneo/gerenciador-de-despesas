import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import CreateDespesa from "./CreateDespesa";

export default function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/createdespesa" element={<CreateDespesa/>}/>
      </Routes>
    </BrowserRouter>
  )
}