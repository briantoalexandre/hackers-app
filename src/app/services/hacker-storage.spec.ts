import { TestBed } from '@angular/core/testing';

import { HackerStorage } from './hacker-storage';

describe('HackerStorage', () => {
  let service: HackerStorage;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HackerStorage);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
