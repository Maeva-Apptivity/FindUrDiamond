import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DiamondSideBarComponent } from './diamond-side-bar.component';

describe('DiamondSideBarComponent', () => {
  let component: DiamondSideBarComponent;
  let fixture: ComponentFixture<DiamondSideBarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiamondSideBarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DiamondSideBarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
