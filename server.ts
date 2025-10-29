import { Hono } from 'hono'
import { serve } from 'bun'

const app = new Hono()

// In-memory storage (for now — will later move to MySQL)
const tasks: { id: number; title: string; completed: boolean }[] = []

// Get all tasks
app.get('/tasks', (c) => c.json(tasks))

// Add a new task
app.post('/tasks', async (c) => {
  const { title } = await c.req.json()
  const newTask = { id: Date.now(), title, completed: false }
  tasks.push(newTask)
  return c.json(newTask, 201)
})

// Toggle task completion
app.put('/tasks/:id', (c) => {
  const id = Number(c.req.param('id'))
  const task = tasks.find((t) => t.id === id)
  if (!task) return c.json({ message: 'Task not found' }, 404)
  task.completed = !task.completed
  return c.json(task)
})

// Delete a task
app.delete('/tasks/:id', (c) => {
  const id = Number(c.req.param('id'))
  const index = tasks.findIndex((t) => t.id === id)
  if (index === -1) return c.json({ message: 'Task not found' }, 404)
  tasks.splice(index, 1)
  return c.json({ message: 'Task deleted' })
})

serve({
  fetch: app.fetch,
  port: 3000,
})

console.log('🚀 Task Manager API running at http://localhost:3000')
