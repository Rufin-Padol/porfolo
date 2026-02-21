import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectDetailModal } from './project-detail-modal';

describe('ProjectDetailModal', () => {
  let component: ProjectDetailModal;
  let fixture: ComponentFixture<ProjectDetailModal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectDetailModal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProjectDetailModal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
