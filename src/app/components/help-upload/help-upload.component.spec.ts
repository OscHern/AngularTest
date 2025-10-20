import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HelpUploadComponent } from './help-upload.component';

describe('HelpUploadComponent', () => {
  let component: HelpUploadComponent;
  let fixture: ComponentFixture<HelpUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HelpUploadComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HelpUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
