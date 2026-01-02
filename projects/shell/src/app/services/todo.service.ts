import { Injectable, signal } from '@angular/core';
import { TodoItem } from '../models/todo.model';
import { ITodoService } from '../models/todo-service.interface';

@Injectable({
  providedIn: 'root',
})
export class TodoService implements ITodoService {
  private todos = signal<TodoItem[]>([
    { id: 1, title: 'Learn Angular', completed: false },
    { id: 2, title: 'Build Micro Frontend', completed: true },
    { id: 3, title: 'Implement Native Federation', completed: false },
    { id: 4, title: 'Share data between apps', completed: false },
  ]);

  getTodos() {
    return this.todos.asReadonly();
  }

  addTodo(title: string) {
    const newTodo: TodoItem = {
      id: Date.now(),
      title,
      completed: false,
    };
    this.todos.update((todos) => [...todos, newTodo]);
  }

  toggleTodo(id: number) {
    this.todos.update((todos) =>
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }

  removeTodo(id: number) {
    this.todos.update((todos) => todos.filter((todo) => todo.id !== id));
  }
}
