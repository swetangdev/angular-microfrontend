import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-shell-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  constructor(public todos: TodoService) {}

  get todoList() {
    return this.todos.getTodos()();
  }
}
