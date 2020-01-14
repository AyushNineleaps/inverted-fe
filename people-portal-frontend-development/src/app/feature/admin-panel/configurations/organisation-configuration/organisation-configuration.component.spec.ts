import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { OrganisationConfigurationComponent } from './organisation-configuration.component';

describe('OrganisationConfigurationComponent', () => {
  let component: OrganisationConfigurationComponent;
  let fixture: ComponentFixture<OrganisationConfigurationComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ OrganisationConfigurationComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OrganisationConfigurationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
