import { TestBed } from '@angular/core/testing';

import { Apiesdla } from './apiesdla';

describe('Apiesdla', () => {
  let service: Apiesdla;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Apiesdla);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
