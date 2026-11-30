import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RadioChannel } from './radio-channel';

describe('RadioChannel', () => {
  let component: RadioChannel;
  let fixture: ComponentFixture<RadioChannel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RadioChannel],
    }).compileComponents();

    fixture = TestBed.createComponent(RadioChannel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
