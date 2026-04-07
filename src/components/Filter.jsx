import { useRecoilState } from 'recoil'
import { filterState } from '../atoms/taskAtom'

export default function Filter() {
  const [filter, setFilter] = useRecoilState(filterState)

  const base = "px-3 py-1 rounded-lg text-sm"
  const active = "bg-indigo-500 text-white"
  const inactive = "bg-gray-200"

  return (
    <div className="flex justify-between mb-4">
      <button
        onClick={() => setFilter('all')}
        className={`${base} ${filter === 'all' ? active : inactive}`}
      >
        Todas
      </button>

      <button
        onClick={() => setFilter('completed')}
        className={`${base} ${filter === 'completed' ? active : inactive}`}
      >
        Concluídas
      </button>

      <button
        onClick={() => setFilter('pending')}
        className={`${base} ${filter === 'pending' ? active : inactive}`}
      >
        Pendentes
      </button>
    </div>
  )
}