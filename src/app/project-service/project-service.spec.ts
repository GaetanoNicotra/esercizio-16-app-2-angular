import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectService } from './project-service';

describe('ProjectService', () => {
  let component: ProjectService;
  let fixture: ComponentFixture<ProjectService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectService],
    }).compileComponents();

    fixture = TestBed.createComponent(ProjectService);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
