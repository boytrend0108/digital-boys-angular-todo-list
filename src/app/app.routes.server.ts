import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: 'todos/:status',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => {
      // Define the status values that should be prerendered
      return [{ status: 'all' }, { status: 'active' }, { status: 'completed' }];
    },
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
