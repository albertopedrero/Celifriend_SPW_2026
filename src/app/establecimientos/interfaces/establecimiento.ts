export interface Establecimiento {
  id: number;
  nombre: string;
  direccion: string;
  telefono: string;
  tipo_comida: string[];
  coordenadas: Coordenadas;
  avatar: string;
  web: string;
  email: string;
  opiniones: Opinione[];
}

interface Opinione {
  usuario: string;
  comentario: string;
}

interface Coordenadas {
  lat: number;
  lon: number;
}

