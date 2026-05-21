import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CvPanelPage } from './cv-panel.page';

describe('CvPanelPage', () => {
  let component: CvPanelPage;
  let fixture: ComponentFixture<CvPanelPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(CvPanelPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
