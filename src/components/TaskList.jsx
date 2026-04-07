import { useRecoilValue } from 'recoil'
import { filteredTasksState } from '../selectors/taskSelector'
import TaskItem from './TaskItem'

export default function TaskList() {
  const tasks = useRecoilValue(filteredTasksState)

  return (
    <ul>
      {tasks.length === 0 && (
        <p className="text-center text-gray-400">
          Nenhuma tarefa ainda 👀
        </p>
      )}

      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  )
}