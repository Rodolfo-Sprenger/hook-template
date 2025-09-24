import { useState } from 'react';
import { Trash2, Plus, Edit2, Check, X } from 'lucide-react';

export default function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Ser simpático', completed: false },
    { id: 2, text: 'Fazer flexões', completed: true },
    { id: 3, text: 'Estudar todo dia', completed: false }
  ]);
  const [newTaskText, setNewTaskText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTask = () => {
    if (newTaskText.trim()) {
      const newTask = {
        id: Date.now(),
        text: newTaskText.trim(),
        completed: false
      };
      setTasks([...tasks, newTask]);
      setNewTaskText('');
    }
  };

  const removeTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const startEditing = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      setTasks(tasks.map(task =>
        task.id === id ? { ...task, text: editText.trim() } : task
      ));
    }
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const handleKeyPress = (e, action, ...args) => {
    if (e.key === 'Enter') {
      action(...args);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-indigo-200 rounded-lg shadow-lg">
      <h1 className="text-3xl font-bold text-indigo-800 mb-8 text-center">Lista de Tarefas Para Procastinar</h1>
      
      {/* Adicionar nova tarefa */}
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={newTaskText}
          onChange={(e) => setNewTaskText(e.target.value)}
          onKeyPress={(e) => handleKeyPress(e, addTask)}
          placeholder="Adicionar nova tarefa para procastinar..."
          className="flex-1 px-4 py-2 border border-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent"
        />
        <button
          onClick={addTask}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center gap-2"
        >
          <Plus size={16} />
          Adicionar
        </button>
      </div>

      {/* Lista de tarefas */}
      {tasks.length === 0 ? (
        <p className="text-gray-500 text-center py-8">Nenhuma tarefa adicionada ainda.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className={`flex items-center gap-3 p-3 border rounded-lg transition-all ${
                task.completed 
                  ? 'bg-gray-50 border-gray-200' 
                  : 'bg-white border-gray-300 hover:border-gray-400'
              }`}
            >
              {/* Checkbox */}
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 focus:ring-2"
              />

              {/* Texto da tarefa */}
              <div className="flex-1">
                {editingId === task.id ? (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyPress={(e) => handleKeyPress(e, saveEdit, task.id)}
                      className="flex-1 px-2 py-1 border border-gray-400 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    />
                    <button
                      onClick={() => saveEdit(task.id)}
                      className="p-1 text-green-600 hover:text-green-800 transition-colors"
                      title="Salvar"
                    >
                      <Check size={16} />
                    </button>
                    <button
                      onClick={cancelEdit}
                      className="p-1 text-red-600 hover:text-red-800 transition-colors"
                      title="Cancelar"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <span
                    className={`${
                      task.completed
                        ? 'line-through text-gray-500'
                        : 'text-gray-800 cursor-pointer hover:text-blue-600'
                    } transition-colors`}
                    onClick={() => !task.completed && startEditing(task.id, task.text)}
                    title={!task.completed ? 'Clique para editar' : ''}
                  >
                    {task.text}
                  </span>
                )}
              </div>

              {/* Botões de ação */}
              <div className="flex gap-1">
                {!task.completed && editingId !== task.id && (
                  <button
                    onClick={() => startEditing(task.id, task.text)}
                    className="p-2 text-gray-500 hover:text-blue-600 transition-colors"
                    title="Editar"
                  >
                    <Edit2 size={16} />
                  </button>
                )}
                <button
                  onClick={() => removeTask(task.id)}
                  className="p-2 text-gray-500 hover:text-red-600 transition-colors"
                  title="Remover"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Estatísticas */}
      {tasks.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Total: {tasks.length} tarefa{tasks.length !== 1 ? 's' : ''}</span>
            <span>
              Concluídas: {tasks.filter(t => t.completed).length} | 
              Pendentes: {tasks.filter(t => !t.completed).length}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}