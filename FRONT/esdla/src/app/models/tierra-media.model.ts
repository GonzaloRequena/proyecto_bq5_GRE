export interface Personaje {
    id: number;
    nombre: string;
    raza: string;
    descripcion: string;
    afiliacion: string;
    imagen: string;
}

export interface Lugar {
    id: number;
    nombre: string;
    tipo: string;
    region: string;
    descripcion: string;
    imagen: string;
}