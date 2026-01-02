import { useEffect, useState } from "react";
import TarefasContext from './TarefasContext';
    
const API_URL = 'https://crudcrud.com/api/3d26827adf164d3faa25100ff216c8ee/tarefas';

function TarefasProvider({ children }) {
    const [tarefas, setTarefas] = useState([]);

    useEffect(() => {
        fetch(API_URL)
            .then(res => res.json())
            .then(dados => setTarefas(dados))
            .catch(error => console.log('Erro ao buscar tarefas:', error));
    }, []);

    return (
        <TarefasContext.Provider value={{ tarefas, setTarefas, API_URL }}>
            {children}
        </TarefasContext.Provider>
    );
}

export default TarefasProvider;