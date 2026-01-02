import { useState } from "react";
import Tarefa from "../Tarefas.jsx";
import useFiltro from "../hooks/useFiltro.jsx";
import useTarefas from '../hooks/useTarefas';

function App() {
  const [novaTarefa, setNovaTarefa] = useState('');
  const { tarefas, setTarefas, API_URL } = useTarefas();
  const { filtro, setFiltro, tarefasFiltradas } = useFiltro(tarefas);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (novaTarefa.trim() === '') return;

    const nova = { texto: novaTarefa.trim(), concluida: false };

    fetch(API_URL, {
      method: "POST",
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify(nova)
    })
      .then(res => res.json())
      .then(tarefaCriada => {
        setTarefas([...tarefas, tarefaCriada]);
        setNovaTarefa('');
      })
      .catch(error => console.log('Erro ao adicionar tarefa:', error));
  };

  const removerTarefa = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
      .then(() => {
        setTarefas(tarefas.filter(t => t._id !== id));
      })
      .catch(error => console.log('Erro ao remover tarefa:', error));
  };

  const alternarConclusao = (id) => {
    const tarefaAtual = tarefas.find(t => t._id === id);
    const { _id, ...semId } = tarefaAtual;
    const atualizada = { ...semId, concluida: !tarefaAtual.concluida };

    fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify(atualizada)
    })
      .then(() => {
        setTarefas(tarefas.map(t => t._id === id ? { ...atualizada, _id: id } : t));
      })
      .catch(error => console.log('Erro ao atualizar tarefa:', error));
  };

  return (
    <main className='flex flex-col items-center justify-center min-h-screen max-w-md mx-auto px-4'>
      <h1 className="text-3xl font-bold text-center p-6">Lista de Tarefas</h1>

      <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">
        <input
          type="text"
          placeholder="Digite uma nova tarefa"
          value={novaTarefa}
          onChange={(e) => setNovaTarefa(e.target.value)}
          className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button type='submit' className="bg-blue-600 text-white font-medium py-3 rounded hover:bg-blue-700 transition">Adicionar</button>
      </form>

      <div className="flex gap-4 mt-4">
        {['todas', 'pendentes', 'concluidas'].map((f) => (
          <button
            key={f}
            onClick={() => setFiltro(f)}
            className={`px-4 py-1 rounded transition ${filtro === f ? 'bg-blue-600 text-white font-bold' : 'bg-gray-200'}`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <ul className="w-full mt-4 flex flex-col gap-2">
        {tarefasFiltradas.map(tarefa => (
          <Tarefa
            key={tarefa._id}
            texto={tarefa.texto}
            concluida={tarefa.concluida}
            onRemover={() => removerTarefa(tarefa._id)}
            onToggle={() => alternarConclusao(tarefa._id)}
          />
        ))}
      </ul>
    </main>
  );
}

export default App;