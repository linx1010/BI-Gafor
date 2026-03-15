import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AutoUpdate } from './auto-update';

describe('AutoUpdate', () => {
  let component: AutoUpdate;
  let fixture: ComponentFixture<AutoUpdate>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AutoUpdate]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AutoUpdate);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
