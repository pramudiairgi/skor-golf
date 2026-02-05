import { Test, TestingModule } from '@nestjs/testing';
import { GolfService } from './golf.service';

describe('GolfService', () => {
  let service: GolfService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [GolfService],
    }).compile();

    service = module.get<GolfService>(GolfService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
