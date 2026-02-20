import axios from 'axios';
import { Categoria, CategoriaFormData, ImageneDto } from '../types';

const API_URL = '/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Categories Service
export const getCategorias = async (): Promise<Categoria[]> => {
    const response = await api.get('/CategoriaProductoes');
    // Map API response to our internal Categoria type
    return response.data.map((item: any) => ({
        id: item.id,
        nombreCategoria: item.nombreCategoria,
        descripcion: item.descripcion,
        estado: item.estado,
        idImagen: item.idImagen
    }));
};

export const createCategoria = async (categoria: Omit<Categoria, 'id'>): Promise<Categoria> => {
    const response = await api.post('/CategoriaProductoes', {
        nombreCategoria: categoria.nombreCategoria,
        descripcion: categoria.descripcion,
        estado: categoria.estado,
        idImagen: categoria.idImagen
    });
    return response.data;
};

export const updateCategoria = async (id: number, categoria: Partial<Categoria>): Promise<Categoria> => {
    const response = await api.put(`/CategoriaProductoes/${id}`, {
        id,
        nombreCategoria: categoria.nombreCategoria,
        descripcion: categoria.descripcion,
        estado: categoria.estado,
        idImagen: categoria.idImagen
    });
    return response.data;
};

export const deleteCategoria = async (id: number): Promise<void> => {
    await api.delete(`/CategoriaProductoes/${id}`);
};

// Images Service
export const uploadImage = async (file: File): Promise<ImageneDto> => {
    const formData = new FormData();
    formData.append('imagen', file);
    // formData.append('productoId', '0'); // Optional based on our analysis

    const response = await api.post('/Imagenes/subir', formData, {
        headers: {
            'Content-Type': 'multipart/form-data',
        },
    });
    return response.data;
};

export const getImage = async (id: number): Promise<ImageneDto> => {
    const response = await api.get(`/Imagenes/${id}`);
    return response.data;
};

export const getAllImages = async (): Promise<ImageneDto[]> => {
    const response = await api.get('/Imagenes');
    return response.data;
};
