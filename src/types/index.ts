// Tipos para clientes
export interface Cliente {
  id: string;
  codigo?: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  celular?: string;
  direccion: string;
  ciudad: string;
  departamento?: string;
  pais: string;
  fechaNacimiento?: Date;
  tipoDocumento: 'CC' | 'CE' | 'NIT' | 'PP';
  numeroDocumento: string;
  tipo: 'Minorista' | 'Mayorista';
  descuento?: number; // Descuento en porcentaje para clientes Mayoristas
  estado: 'Activo' | 'Inactivo';
  fechaRegistro: Date;
  totalCompras: number;
  cantidadOrdenes: number;
  ultimaCompra?: Date;
  genero?: 'Masculino' | 'Femenino' | 'Otro';
  recibePromociones: boolean;
  observaciones?: string;
}

export interface Permission {
  id: string;
  name: string;
  description: string;
  module: string;
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  isActive: boolean;
}

export type UserRole = 'Administrador' | 'Empleado' | 'Cliente';

export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: Role;
  isActive: boolean;
  createdAt: Date;
  lastLogin?: Date;
}

export interface RegisterData {
  username: string;
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: RegisterData) => Promise<boolean>;
}

export interface CambioEstadoCategoria {
  id: number;
  fechaCambio: string;
  estadoAnterior: string;
  estadoNuevo: string;
  motivo: string;
  usuario: string;
}


export interface Categoria {
  id: number;
  nombreCategoria: string;
  descripcion: string;
  estado: boolean;
  idImagen?: number;
}

export interface CategoriaFormData {
  nombreCategoria: string;
  descripcion: string;
  estado: boolean;
  imageFile?: File;
  idImagen?: number;
  previewUrl?: string;
}

export interface ImageneDto {
  idImagen: number;
  urlimagen: string;
  productoId?: number;
}

