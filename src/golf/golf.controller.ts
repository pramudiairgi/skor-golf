import { Controller, Get, Query } from '@nestjs/common';
import { GolfService } from './golf.service';
import { CreateScoreDto } from './dto/create-score.dto' //import DTO

@Controller('golf')
export class GolfController {
    // Dependency Injection
    // membuat variable 'golfService' yang isinya adalah class GolfService
    constructor(private readonly golfService: GolfService){}

    // membuat jalan masuk 'cek skor'
    @Get('cek-skor')
    handleCekSkor(
        @Query() query: CreateScoreDto) {
            // data di dalam 'query' dijamin sudah berupa number dan valid!
            return this.golfService.getScoreName(query.par, query.strokes)
    }
}
