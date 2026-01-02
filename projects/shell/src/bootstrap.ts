import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { TodoService } from './app/services/todo.service';

bootstrapApplication(App, appConfig)
  .then((appRef) => {
    // Expose the TodoService to child micro frontends
    const todoService = appRef.injector.get(TodoService);
    (window as any).shellTodoService = todoService;
    console.log('Shell app bootstrapped, TodoService exposed to window');
  })
  .catch((err) => console.error(err));
