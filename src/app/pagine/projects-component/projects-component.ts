import { Component, inject, computed } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { ProjectService } from '../../project-service/project-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

@Component({
  selector: 'app-projects-component',
  imports: [RouterLink],
  templateUrl: './projects-component.html',
  styleUrl: './projects-component.css',
})
export class ProjectsComponent {

  private projectService = inject(ProjectService);
  private route = inject(ActivatedRoute);

  // prende l'id dalla route
  id = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id'))
    )
  );

  progetti = this.projectService.getProjects();

  progettoSelezionato = computed(() => {
    const currentId = this.id();
    return currentId ? this.projectService.getProject(currentId) : null;
  });
}