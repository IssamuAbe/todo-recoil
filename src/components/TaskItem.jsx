import { useRecoilState } from 'recoil'
import { taskListState } from '../atoms/taskAtom'

export default function TaskItem({ task }) {
  const [tasks, setTasks] = useRecoilState(taskListState)

  const toggle = () => {
    setTasks(tasks.map(t =>
      t.id === task.id ? { ...t, completed: !t.completed } : t
    ))
  }

  const remove = () => {
    setTasks(tasks.filter(t => t.id !== task.id))
  }

  return (
    <li className="flex justify-between items-center bg-gray-100 p-2 rounded-lg mb-2">
      <span
        className={`flex-1 ${task.completed ? 'line-through text-gray-400' : ''}`}
      >
        {task.text}
      </span>

      <div className="flex gap-2">
        <button onClick={toggle}>✅</button>
        <button onClick={remove}>❌</button>
      </div>
    </li>
  )
}