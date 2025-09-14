// Autenticación para Chollometro
// Sistema de autenticación con roles de usuario

import { randomBytes } from 'node:crypto'
import { createAuth } from '@keystone-6/auth'
import { statelessSessions } from '@keystone-6/core/session'

// Configuración de autenticación
const { withAuth } = createAuth({
  listKey: 'User',
  identityField: 'email',
  secretField: 'password',

  // Datos que se incluyen en la sesión
  sessionData: 'id name email role isActive createdAt',

  // Configuración para crear el primer usuario admin
  initFirstItem: {
    fields: ['name', 'email', 'password', 'role'],
    itemData: {
      role: 'admin',
      isActive: true,
    },
  },
})

// Configuración de sesiones
const sessionMaxAge = 60 * 60 * 24 * 30 // 30 días

const session = statelessSessions({
  maxAge: sessionMaxAge,
  secret: process.env.SESSION_SECRET || 'your-session-secret-change-this-in-production',
})

export { withAuth, session }