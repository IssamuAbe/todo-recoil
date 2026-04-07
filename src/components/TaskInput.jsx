import { useState } from 'react'
import { useSetRecoilState } from 'recoil'
import { taskListState } from '../atoms/taskAtom'

export default function TaskInput() {
  const [text, setText] = useState('')
  const setTasks = useSetRecoilState(taskListState)

  const addTask = () => {
    if (!text.trim()) return

    setTasks(old => [
      ...old,
      { id: Date.now(), text, completed: false }
    ])

    setText('')
  }

  return (
    <div className="flex gap-2 mb-4">
      <input
        className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        placeholder="Digite uma tarefa..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={addTask}
        className="bg-indigo-500 text-white px-4 rounded-lg hover:bg-indigo-600"
      >
        +
      </button>
    </div>
  )
}