import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InscriptionConference } from './inscription-conference';

describe('InscriptionConference', () => {
  let component: InscriptionConference;
  let fixture: ComponentFixture<InscriptionConference>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InscriptionConference],
    }).compileComponents();

    fixture = TestBed.createComponent(InscriptionConference);
    // les inputs sont requis : on les fournit comme le ferait le routeur
    fixture.componentRef.setInput('id', '1');
    fixture.componentRef.setInput('title', 'Test');
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display id and title', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent;
    expect(text).toContain('1 - Test');
  });
});