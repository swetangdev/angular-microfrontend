import { Component, signal, OnInit, computed, Signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { loadRemoteModule } from '@angular-architects/native-federation';

// Types will be loaded from shell at runtime
// let TodoItem: any;
// let ITodoService: any;

@Component({
  selector: 'app-todo-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App implements OnInit {
  protected readonly title = signal('todo');
  todoService: any = null;
  TodoItemType: any = null; // Store the loaded TodoItem type for use in methods

  constructor() {}

  async ngOnInit() {
    try {
      const modelsModule = await loadRemoteModule({
        remoteName: 'shell',
        remoteEntry: 'http://localhost:4200/remoteEntry.json',
        exposedModule: './Models',
      });
      const TodoItem = modelsModule.TodoItem;
      this.TodoItemType = TodoItem; // Store for runtime use
      console.log('Loaded TodoItem from shell:', TodoItem);
    } catch (error) {
      console.error('Failed to load TodoItem:', error);
    }

    try {
      const interfacesModule = await loadRemoteModule({
        remoteName: 'shell',
        remoteEntry: 'http://localhost:4200/remoteEntry.json',
        exposedModule: './Interfaces',
      });
      const ITodoService = interfacesModule.ITodoService;
      console.log('Loaded ITodoService interface from shell');
    } catch (error) {
      console.error('Failed to load ITodoService:', error);
    }

    // Try to get the shared TodoService from parent shell's window
    const parentTodoService = (window as any).shellTodoService;
    if (parentTodoService) {
      this.todoService = parentTodoService;
      console.log('Using shared TodoService from shell via window');
    } else {
      // Fallback: Load the TodoService from the shell app via federation
      try {
        const module = await loadRemoteModule({
          remoteName: 'shell',
          remoteEntry: 'http://localhost:4200/remoteEntry.json',
          exposedModule: './TodoService',
        });
        this.todoService = new module.TodoService();
        console.log('Loaded TodoService from shell via federation');
      } catch (error) {
        console.error('Failed to load TodoService from shell:', error);
      }
    }
  }

  get completedCount() {
    return this.todos().filter((t: any) => t.completed).length;
  }

  get pendingCount() {
    return this.todos().filter((t: any) => !t.completed).length;
  }

  todos() {
    return this.todoService?.getTodos()() || [];
  }

  toggleTodo(id: number) {
    this.todoService?.toggleTodo(id);
  }

  removeTodo(id: number) {
    this.todoService?.removeTodo(id);
  }
}
