import { selector } from 'recoil'
import { taskListState, filterState } from '../atoms/taskAtom'

export const filteredTasksState = selector({
  key: 'filteredTasksState',
  get: ({ get }) => {
    const tasks = get(taskListState)
    const filter = get(filterState)

    switch (filter) {
      case 'completed':
        return tasks.filter(task => task.completed)
      case 'pending':
        return tasks.filter(task => !task.completed)
      default:
        return tasks
    }
  },
})