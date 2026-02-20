import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role, Permission, AuthContextType, RegisterData, UserRole } from '../types';

// Datos simulados de permisos
const permissions: Permission[] = [
  // Permisos de Sistema y Administración
  { id: '1', name: 'Gestionar Usuarios', description: 'Crear, editar, eliminar y gestionar usuarios del sistema', module: 'Usuarios' },
  { id: '2', name: 'Gestionar Roles', description: 'Crear, editar roles y permisos', module: 'Roles' },
  { id: '3', name: 'Ver Dashboard', description: 'Acceso al panel administrativo y métricas', module: 'Dashboard' },
  { id: '4', name: 'Ver Perfil', description: 'Ver y editar perfil personal', module: 'Perfil' },
  
  // Permisos de Productos e Inventario
  { id: '5', name: 'Gestionar Productos', description: 'Crear, editar, eliminar productos del catálogo', module: 'Productos' },
  { id: '6', name: 'Gestionar Categorías', description: 'Crear, editar, eliminar categorías de productos', module: 'Categorías' },
  { id: '7', name: 'Gestionar Proveedores', description: 'Crear, editar, eliminar proveedores', module: 'Proveedores' },
  
  // Permisos de Ventas y Clientes
  { id: '8', name: 'Gestionar Ventas', description: 'Realizar, editar y gestionar ventas', module: 'Ventas' },
  { id: '9', name: 'Gestionar Clientes', description: 'Crear, editar, eliminar clientes', module: 'Clientes' },
  { id: '10', name: 'Gestionar Cotizaciones', description: 'Crear, editar, aprobar cotizaciones', module: 'Cotizaciones' },
  
  // Permisos de Pedidos y Compras
  { id: '11', name: 'Gestionar Pedidos', description: 'Crear, editar, procesar pedidos de clientes', module: 'Pedidos' },
  { id: '12', name: 'Gestionar Compras', description: 'Crear, editar y gestionar órdenes de compra', module: 'Compras' },
  
  // Permisos de Devoluciones y Abonos
  { id: '13', name: 'Gestionar Devoluciones', description: 'Procesar, aprobar y gestionar devoluciones', module: 'Devoluciones' },
  { id: '14', name: 'Gestionar Abonos', description: 'Registrar, editar y gestionar abonos de pagos', module: 'Abonos' }
];

// Datos simulados de roles
const roles: Role[] = [
  {
    id: '1',
    name: 'Administrador',
    permissions: permissions, // Todos los permisos
    description: 'Acceso completo al sistema con todos los permisos administrativos',
    isActive: true
  },
  {
    id: '2',
    name: 'Empleado',
    permissions: [
      permissions[2], // Ver Dashboard
      permissions[3], // Ver Perfil
      permissions[4], // Gestionar Productos
      permissions[5], // Gestionar Categorías
      permissions[7], // Gestionar Ventas
      permissions[8], // Gestionar Clientes
      permissions[9], // Gestionar Cotizaciones
      permissions[10], // Gestionar Pedidos
      permissions[12], // Gestionar Devoluciones
      permissions[13]  // Gestionar Abonos
    ],
    description: 'Acceso operativo completo para gestión de ventas, productos, pedidos y clientes',
    isActive: true
  },
  {
    id: '3',
    name: 'Cliente',
    permissions: [
      permissions[3] // Ver Perfil
    ],
    description: 'Acceso básico para compras y gestión de cuenta personal',
    isActive: true
  }
];

// Datos simulados de usuarios
const mockUsers: User[] = [
  {
    id: '1',
    username: 'admin',
    email: 'admin@vaperonemedellín.com',
    password: 'admin123',
    role: roles[0],
    firstName: 'Administrador',
    lastName: 'Principal',
    isActive: true,
    createdAt: new Date('2024-01-01'),
    lastLogin: new Date()
  },
  {
    id: '2',
    username: 'empleado1',
    email: 'empleado@vaperonemedellín.com',
    password: 'emp123',
    role: roles[1],
    firstName: 'Juan',
    lastName: 'Pérez',
    isActive: true,
    createdAt: new Date('2024-01-15'),
    lastLogin: new Date()
  },
  {
    id: '3',
    username: 'cliente1',
    email: 'cliente@email.com',
    password: 'cliente123',
    role: roles[2],
    firstName: 'María',
    lastName: 'García',
    isActive: true,
    createdAt: new Date('2024-02-01')
  }
];

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>(mockUsers);

  // Cargar usuario del localStorage al iniciar
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      // Convertir fechas de string a Date si es necesario
      if (parsedUser.createdAt && typeof parsedUser.createdAt === 'string') {
        parsedUser.createdAt = new Date(parsedUser.createdAt);
      }
      if (parsedUser.lastLogin && typeof parsedUser.lastLogin === 'string') {
        parsedUser.lastLogin = new Date(parsedUser.lastLogin);
      }
      setUser(parsedUser);
    }
  }, []);

  const login = async (username: string, password: string): Promise<boolean> => {
    const foundUser = users.find(u => 
      (u.username === username || u.email === username) && 
      u.password === password && 
      u.isActive
    );

    if (foundUser) {
      const updatedUser = { ...foundUser, lastLogin: new Date() };
      setUser(updatedUser);
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      
      // Actualizar en la lista de usuarios
      setUsers(prev => prev.map(u => u.id === foundUser.id ? updatedUser : u));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  const register = async (userData: RegisterData): Promise<boolean> => {
    // Verificar si ya existe el usuario
    const existingUser = users.find(u => 
      u.username === userData.username || u.email === userData.email
    );

    if (existingUser) {
      return false;
    }

    const role = roles.find(r => r.name === userData.role) || roles[2]; // Default: Cliente
    
    const newUser: User = {
      id: (users.length + 1).toString(),
      ...userData,
      role,
      isActive: true,
      createdAt: new Date()
    };

    setUsers(prev => [...prev, newUser]);
    return true;
  };

  const isAuthenticated = !!user;

  const value: AuthContextType = {
    user,
    isAuthenticated,
    login,
    logout,
    register
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook para acceder a la lista de usuarios (para admin)
export const useUsers = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const [availableRoles, setAvailableRoles] = useState<Role[]>(roles);

  return {
    users,
    roles: availableRoles,
    permissions,
    updateUser: (updatedUser: User) => {
      setUsers(prev => prev.map(u => u.id === updatedUser.id ? updatedUser : u));
    },
    deleteUser: (userId: string) => {
      setUsers(prev => prev.filter(u => u.id !== userId));
    },
    createUser: (userData: Omit<User, 'id' | 'createdAt'>) => {
      const newUser: User = {
        ...userData,
        id: (users.length + 1).toString(),
        createdAt: new Date()
      };
      setUsers(prev => [...prev, newUser]);
    },
    // Funciones para gestión de roles
    createRole: (roleData: Omit<Role, 'id'>) => {
      const newRole: Role = {
        ...roleData,
        id: (availableRoles.length + 1).toString()
      };
      setAvailableRoles(prev => [...prev, newRole]);
      return newRole;
    },
    updateRole: (updatedRole: Role) => {
      setAvailableRoles(prev => prev.map(r => r.id === updatedRole.id ? updatedRole : r));
      // Actualizar usuarios que tengan este rol
      setUsers(prevUsers => prevUsers.map(user => 
        user.role.id === updatedRole.id ? { ...user, role: updatedRole } : user
      ));
    },
    deleteRole: (roleId: string) => {
      // Verificar que no haya usuarios con este rol
      const usersWithRole = users.filter(u => u.role.id === roleId);
      if (usersWithRole.length > 0) {
        throw new Error('No se puede eliminar un rol que está siendo usado por usuarios');
      }
      setAvailableRoles(prev => prev.filter(r => r.id !== roleId));
    },
    toggleRoleStatus: (roleId: string) => {
      setAvailableRoles(prev => prev.map(r => 
        r.id === roleId ? { ...r, isActive: !r.isActive } : r
      ));
    }
  };
};
