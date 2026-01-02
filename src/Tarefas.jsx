import { memo } from "react";

function Tarefa({ texto, concluida, onRemover, onToggle }) {
    return (
        <li className="flex items-center justify-between gap-4 bg-gray-100 p-3 rounded shadow-sm">
            <div className="flex items-center gap-3">
                <input type="checkbox" checked={concluida} onChange={onToggle} />
                <span className={concluida ? "line-through text-gray-500" : ""}>
                    {texto}
                </span>
            </div>
            <button onClick={onRemover} className="bg-blue-600 text-white font-medium py-1 px-2 rounded hover:bg-blue-700 transition">
                Remover
            </button>
        </li>
    );
}

export default memo(Tarefa);