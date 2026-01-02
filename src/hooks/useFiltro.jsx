import { useState, useMemo } from "react";


function useFiltro(tarefas) {
    const [filtro, setFiltro] = useState('todas'); 

    const tarefasFiltradas = useMemo(() => {
        if (filtro === 'concluidas') return tarefas.filter(t => t.concluida);
        if (filtro === 'pendentes') return tarefas.filter(t => !t.concluida);
        return tarefas;
    }, [tarefas, filtro]);

    return {
        filtro,
        setFiltro,
        tarefasFiltradas
    };
}



export default useFiltro