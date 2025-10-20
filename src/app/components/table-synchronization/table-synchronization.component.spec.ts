import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TableSynchronizationComponent } from './table-synchronization.component';

describe('TableSynchronizationComponent', () => {
  let component: TableSynchronizationComponent;
  let fixture: ComponentFixture<TableSynchronizationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TableSynchronizationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableSynchronizationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
