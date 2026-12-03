import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import CreateDespesaForm from "./CreateDespesaForm";
import ViewSpecificDespesa from "./ViewSpecificDespesa";

export default function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/createdespesa" element={<CreateDespesaForm/>}/>
        <Route path="/despesas/:id" element={<ViewSpecificDespesa/>}/>
      </Routes>
    </BrowserRouter>
  )
}