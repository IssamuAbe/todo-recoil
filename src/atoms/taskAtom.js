import { atom } from 'recoil'

export const taskListState = atom({
  key: 'taskListState',
  default: [],
})

export const filterState = atom({
  key: 'filterState',
  default: 'all', // all | completed | pending
})