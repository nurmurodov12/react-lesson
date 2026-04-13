import axios from 'axios';
import { Check, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { nanoid } from 'nanoid';
import EditTodoModal from './EditTodoModal';

const App = () => {
  const [todos, setTodos] = useState([]);
  const [todoValue, setTodoValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isEditModalShow, setIsEditModalShow] = useState(false);
  const [editingTodo, setEditingTodo] = useState({});

  useEffect(() => {
    try {
      setIsLoading(true);
      const fetchAllTodos = async () => {
        const response = await axios.get('https://dummyjson.com/todos');
        const data = response.data.todos;
        setTodos(data);
        setIsLoading(false);
      };
      fetchAllTodos();
    } catch (error) {
      console.log(error);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newTodo = {
      todo: todoValue,
      id: nanoid(),
      completed: false,
      userId: 1,
    };

    setTodos([newTodo, ...todos]);
    setTodoValue('');
  };

  const handleDeleteTodo = (id) => {
    const allTodosButDeleted = todos.filter((todo) => todo.id !== id);
    setTodos(allTodosButDeleted);
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setIsEditModalShow(true);
  };

  const handleSubmitEdit = (newTodo) => {
    const todosWithUpdatedTodo = todos.map((todo) => {
      return todo.id === newTodo.id ? newTodo : todo;
    });
    setTodos(todosWithUpdatedTodo);
  };


  const handleComplete = (id) => {
    const completeTodo = todos.map((todo) => {
      return id === todo.id ? { ...todo, completed: !todo.completed } : todo;
    });
    setTodos(completeTodo);
  };

  return (
    <div className="px-24 pt-12 flex flex-col mb-24 justify-center items-center">
      <form className="flex gap-2 min-w-[600px]" onSubmit={handleSubmit}>
        <input
          type="text"
          value={todoValue}
          className="border flex-1 py-2 px-2"
          placeholder="enter plan here"
          onChange={(e) => setTodoValue(e.target.value)}
        />

        <button className="border rounded px-3">add new todo</button>
      </form>

      <div className="min-w-[600px] mt-12">
        <div className="flex gap-2 justify-between w-full border border-gray-300 px-2 py-2 rounded mt-2">
          <div className="border border-gray-200 bg-gray-100 px-2">No.</div>
          <div className="flex-4 text-center border border-gray-200 bg-gray-100 px-2">
            Title
          </div>
          <div className="flex-1 text-center border border-gray-200 bg-gray-100 px-2">
            Status
          </div>
          <div className="flex-1 text-center border border-gray-200 bg-gray-100 px-2">
            Actions
          </div>
        </div>
        {isLoading ? (
          <h1 className="text-4xl text-center mt-6">Loading...</h1>
        ) : todos.length > 0 ? (
          <>
            {' '}
            {todos?.map((todo, index) => {
              return (
                <div
                  key={todo.id}
                  className="flex justify-between w-full border border-gray-300 px-2 py-2 rounded mt-2"
                >
                  <h2>
                    {index + 1}.{' '}
                    {todo.todo.length > 45
                      ? todo.todo.slice(0, 45) + '...'
                      : todo.todo}
                  </h2>
                  <div className="flex text-sm gap-2">
                    {todo.completed ? (
                      <button
                        className="w-[80px] border px-1 border-gray-200 cursor-pointer active:bg-gray-200 flex gap-1 items-center justify-between"
                        onClick={() => handleComplete(todo.id)}
                      >
                        {' '}
                        Done <Check size={14} />{' '}
                      </button>
                    ) : (
                      <button
                        className="w-[80px] border px-1 border-gray-200 cursor-pointer active:bg-gray-200 flex gap-1 items-center justify-between"
                        onClick={() => handleComplete(todo.id)}
                      >
                        {' '}
                        Undone <X size={14} />{' '}
                      </button>
                    )}

                    <button
                      className="border px-1 border-gray-200 cursor-pointer active:bg-gray-200"
                      onClick={() => handleEdit(todo)}
                    >
                      Edit
                    </button>
                    <button
                      className="border px-1 border-gray-200 cursor-pointer active:bg-gray-200"
                      onClick={() => handleDeleteTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </>
        ) : (
          <h1 className="text-4xl text-center mt-6">No Todos Available</h1>
        )}
      </div>

      {isEditModalShow && (
        <div className="fixed top-0 flex justify-center items-center left-0 w-full h-full bg-zinc-900/50 ">
          <EditTodoModal
            setIsEditModalShow={setIsEditModalShow}
            editingTodo={editingTodo}
            handleSubmitEdit={handleSubmitEdit}
          />
        </div>
      )}
    </div>
  );
};

export default App;
