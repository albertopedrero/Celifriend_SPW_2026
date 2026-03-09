import { TestBed } from '@angular/core/testing';

import { Establecimientos } from './establecimientos';

describe('Establecimientos', () => {
  let service: Establecimientos;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Establecimientos);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
