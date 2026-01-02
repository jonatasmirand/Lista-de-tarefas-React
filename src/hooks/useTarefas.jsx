import { useContext } from "react";
import TarefasContext from "../context/TarefasContext";

function useTarefas() {
  return useContext(TarefasContext);
}

export default useTarefas;