import { Signal } from '@angular/core';
import { TodoItem } from './todo.model';

export interface ITodoService {
  getTodos(): Signal<TodoItem[]>;
  addTodo(title: string): void;
  toggleTodo(id: number): void;
  removeTodo(id: number): void;
}
