import { create } from "zustand";

// Type สำหรับ Todo item
interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

// Type สำหรับ Store
interface TodoState {
  todos: Todo[];
  // Actions
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  removeTodo: (id: number) => void;
  clearCompleted: () => void;
}

// สร้าง Store
export const useTodoStore = create<TodoState>((set) => ({
  // Initial State
  todos: [
    { id: 1, text: "เรียน React", completed: true },
    { id: 2, text: "เรียน TypeScript", completed: true },
    { id: 3, text: "เรียน Zustand", completed: false },
  ],

  // Actions
  addTodo: (text) =>
    set((state) => ({
      todos: [
        ...state.todos,
        { id: Date.now(), text, completed: false },
      ],
    })),

  toggleTodo: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    })),

  removeTodo: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    })),

  clearCompleted: () =>
    set((state) => ({
      todos: state.todos.filter((todo) => !todo.completed),
    })),
}));
