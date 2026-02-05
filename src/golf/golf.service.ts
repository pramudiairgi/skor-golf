import { Injectable } from '@nestjs/common';

@Injectable()
export class GolfService {
/* Fungsi utama untuk menentukan nama skor */
    getScoreName(par: number, strokes: number): string {
        // membuat logika "Problem Solving"
        if (strokes <= 0) return 'Invalid Strokes'
        if (strokes == 1) return 'Hole-in-one!';
        if (strokes <= par -2) return 'Eagle';
        if (strokes == par -1) return 'Birdie';
        if (strokes == par) return 'Par';
        if (strokes == par + 1) return 'Bogey';
        if (strokes == par + 2) return 'Double Bogey';
        return 'Go Home!';
    }
}

