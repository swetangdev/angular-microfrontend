import { Routes } from '@angular/router';
import { Home } from './home/home';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'todo',
    loadComponent: () =>
      loadRemoteModule('todo', './Component').then((m) => m.App),
  },
  // {path: 'todo', loadComponent: () => loadRemoteModule({remoteName: 'todo',
  //     remoteEntry:'http://localhost:4201/remoteEntry.json', exposedModule: './Component'}).then(m => m.App)},
  { path: '**', component: Home },
];
