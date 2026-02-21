import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParticlesBg } from './particles-bg';

describe('ParticlesBg', () => {
  let component: ParticlesBg;
  let fixture: ComponentFixture<ParticlesBg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParticlesBg]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ParticlesBg);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
