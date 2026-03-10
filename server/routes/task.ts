import z from "zod";
import { publicProcedure, router } from "../trpc";

type Task = {
  id: string
  title: string
  completed: boolean
}

let tasks: Task[] = [
  {
    id: '1',
    title: 'task one',
    completed: false
  }
];
export const taskRouter = router({
  getAll: publicProcedure.query(() => {
    return tasks;
  }),

  create: publicProcedure
    .input(z.object({ title: z.string().min(1) }))
    .mutation(({ input }) => {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title: input.title,
        completed: false,
      }

      tasks.push(newTask)
      return newTask
    }),

  toggle: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const task = tasks.find((t) => t.id === input.id)
      if (!task) throw new Error("Task not found")

      task.completed = !task.completed
      return task
    }),

  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      tasks = tasks.filter((t) => t.id !== input.id)
      return { success: true }
    })
})