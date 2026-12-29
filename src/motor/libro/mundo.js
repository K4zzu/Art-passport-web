import { ULTIMA } from '@/nucleo/util.js';

/* El pasaporte en 3D: hojas que se curvan, cámara, luces, sello de goma */
export const ANCHO_HOJA = 1;

export const ALTO_HOJA = 1.42;

export const ANCHO_TAPA = 1.03;

export const ALTO_TAPA = 1.462;

export const GROSOR_TAPA = 0.014;

export const SEPARACION = 0.0036;

export const NUM_HOJAS = ULTIMA / 2;

export const mundo = { anims: new Set(), dirty: true };
