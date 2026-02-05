import { IsNumber } from 'class-validator';
import { Type } from 'class-transformer'

export class CreateScoreDto {
    @IsNumber() //Validasi harus angka
    @Type(() => Number) // Transformasi:jika dikirim lewat URL (string), ubah ke number
    par: number;

    @IsNumber()
    @Type(() => Number)
    strokes: number;
}