import { X } from 'lucide-react';
import React, { useState } from 'react'

const EditTodoModal = ({ editingTodo, handleSubmitEdit, setIsEditModalShow }) => {
    const [currentEditingTodo, setCurrentEditingTodo] = useState(editingTodo);

    const handleSubmit = (e) => {
        e.preventDefault();
        handleSubmitEdit(currentEditingTodo)
        setIsEditModalShow(false);
    }

    return (
        <div className='w-[400px] h-[300px] bg-white p-6 rounded-2xl shadow-2xl'>
            <X onClick={() => setIsEditModalShow(false)} />
            <form className='flex flex-col gap-3' onSubmit={handleSubmit}>

                <input type="text"
                    value={currentEditingTodo.todo}
                    onChange={(e) => setCurrentEditingTodo({ ...currentEditingTodo, todo: e.target.value })}
                    className='border py-1.5 px-1' />

                <button className='w-full py-2 border'> Update </button>
            </form>

        </div>
    )
}

export default EditTodoModal