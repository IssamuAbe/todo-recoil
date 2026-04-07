import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import Filter from './components/Filter'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">

        <h1 className="text-2xl font-bold text-center mb-4">
          📝 To-do List
        </h1>

        <TaskInput />
        <Filter />
        <TaskList />

      </div>
    </div>
  )
}

export default App
