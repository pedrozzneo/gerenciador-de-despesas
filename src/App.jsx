import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import CreateDespesaForm from "./CreateDespesaForm";

export default function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/createdespesa" element={<CreateDespesaForm/>}/>
      </Routes>
    </BrowserRouter>
  )
}