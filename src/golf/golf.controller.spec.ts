import { Test, TestingModule } from '@nestjs/testing';
import { GolfController } from './golf.controller';

describe('GolfController', () => {
  let controller: GolfController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GolfController],
    }).compile();

    controller = module.get<GolfController>(GolfController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
