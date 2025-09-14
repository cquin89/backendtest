// Esquemas para Chollometro - Plataforma de Ofertas
// Basado en https://www.chollometro.com/

import { list } from '@keystone-6/core'
import { allowAll, allOperations } from '@keystone-6/core/access'
import {
  text,
  relationship,
  password,
  timestamp,
  select,
  integer,
  float,
  checkbox,
} from '@keystone-6/core/fields'

import { type Lists } from '.keystone/types'

export const lists = {
  // Usuario del sistema
  User: list({
    access: allowAll,
    fields: {
      name: text({ validation: { isRequired: true } }),
      email: text({ 
        validation: { isRequired: true },
        isIndexed: 'unique',
      }),
      password: password({ validation: { isRequired: true } }),
      role: select({
        options: [
          { label: 'Admin', value: 'admin' },
          { label: 'Editor', value: 'editor' },
          { label: 'Usuario', value: 'user' },
        ],
        defaultValue: 'user',
        validation: { isRequired: true },
      }),
      isActive: checkbox({ defaultValue: true }),
      lastLogin: timestamp(),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
      
      // Relaciones
      deals: relationship({ ref: 'Deal.author', many: true }),
      votes: relationship({ ref: 'Vote.user', many: true }),
      alerts: relationship({ ref: 'Alert.user', many: true }),
    },
    ui: {
      listView: {
        initialColumns: ['name', 'email', 'role', 'isActive', 'lastLogin'],
      },
    },
  }),

  // Categorías de ofertas
  Category: list({
    access: allowAll,
    fields: {
      name: text({ validation: { isRequired: true } }),
      slug: text({ 
        validation: { isRequired: true },
        isIndexed: 'unique',
      }),
      description: text({ multiline: true }),
      color: text({ 
        defaultValue: '#3B82F6',
        ui: { displayMode: 'input' }
      }),
      icon: text({ 
        defaultValue: '📦',
        ui: { displayMode: 'input' }
      }),
      isActive: checkbox({ defaultValue: true }),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
      
      // Relaciones
      deals: relationship({ 
        ref: 'Deal.category', 
        many: true,
        ui: { displayMode: 'count' }
      }),
    },
    ui: {
      listView: {
        initialColumns: ['name', 'slug', 'color', 'icon', 'isActive', 'deals'],
      },
    },
  }),

  // Ofertas/Chollos principales
  Deal: list({
    access: allowAll,
    fields: {
      title: text({ validation: { isRequired: true } }),
      slug: text({ 
        validation: { isRequired: true },
        isIndexed: 'unique',
      }),
      description: text({ multiline: true, validation: { isRequired: true } }),
      originalPrice: float({ validation: { isRequired: true } }),
      dealPrice: float({ validation: { isRequired: true } }),
      discount: float({ 
        ui: { 
          createView: { fieldMode: 'hidden' },
          itemView: { fieldMode: 'read' }
        }
      }),
      currency: select({
        options: [
          { label: 'EUR (€)', value: 'EUR' },
          { label: 'USD ($)', value: 'USD' },
        ],
        defaultValue: 'EUR',
        validation: { isRequired: true },
      }),
      productUrl: text({ validation: { isRequired: true } }),
      imageUrl: text(),
      store: text({ validation: { isRequired: true } }),
      couponCode: text(),
      validUntil: timestamp(),
      isActive: checkbox({ defaultValue: true }),
      isFeatured: checkbox({ defaultValue: false }),
      votes: integer({ defaultValue: 0 }),
      views: integer({ defaultValue: 0 }),
      tags: text(),
      sizes: text(),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
      updatedAt: timestamp({ defaultValue: { kind: 'now' } }),
      
      // Relaciones
      category: relationship({ 
        ref: 'Category.deals',
        many: false,
        validation: { isRequired: true }
      }),
      author: relationship({ 
        ref: 'User.deals',
        many: false,
        validation: { isRequired: true }
      }),
      votesList: relationship({ ref: 'Vote.deal', many: true }),
    },
    ui: {
      listView: {
        initialColumns: ['title', 'store', 'originalPrice', 'dealPrice', 'votes', 'isActive', 'isFeatured', 'createdAt'],
      },
    },
    hooks: {
      resolveInput: async ({ resolvedData, operation }) => {
        if (operation === 'create' || operation === 'update') {
          // Calcular descuento automáticamente
          if (resolvedData.originalPrice && resolvedData.dealPrice) {
            const discount = ((resolvedData.originalPrice - resolvedData.dealPrice) / resolvedData.originalPrice) * 100;
            resolvedData.discount = Math.round(discount * 100) / 100;
          }
          
          // Actualizar updatedAt
          if (operation === 'update') {
            resolvedData.updatedAt = new Date().toISOString();
          }
        }
        return resolvedData;
      },
    },
  }),

  // Sistema de votación
  Vote: list({
    access: allowAll,
    fields: {
      user: relationship({ 
        ref: 'User.votes',
        many: false,
        validation: { isRequired: true }
      }),
      deal: relationship({ 
        ref: 'Deal.votesList',
        many: false,
        validation: { isRequired: true }
      }),
      type: select({
        options: [
          { label: 'Me gusta', value: 'up' },
          { label: 'No me gusta', value: 'down' },
        ],
        defaultValue: 'up',
        validation: { isRequired: true },
      }),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
    },
    ui: {
      listView: {
        initialColumns: ['user', 'deal', 'type', 'createdAt'],
      },
    },
  }),

  // Sistema de alertas
  Alert: list({
    access: allowAll,
    fields: {
      user: relationship({ 
        ref: 'User.alerts',
        many: false,
        validation: { isRequired: true }
      }),
      keywords: text(),
      priceRangeMin: float(),
      priceRangeMax: float(),
      categories: relationship({ 
        ref: 'Category',
        many: true 
      }),
      isActive: checkbox({ defaultValue: true }),
      telegramEnabled: checkbox({ defaultValue: false }),
      emailEnabled: checkbox({ defaultValue: true }),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
    },
    ui: {
      listView: {
        initialColumns: ['user', 'keywords', 'priceRangeMin', 'priceRangeMax', 'isActive', 'createdAt'],
      },
    },
  }),

  // Newsletter
  Newsletter: list({
    access: allowAll,
    fields: {
      title: text({ validation: { isRequired: true } }),
      content: text({ multiline: true, validation: { isRequired: true } }),
      isPublished: checkbox({ defaultValue: false }),
      publishedAt: timestamp(),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
      
      // Relaciones
      deals: relationship({ 
        ref: 'Deal',
        many: true 
      }),
    },
    ui: {
      listView: {
        initialColumns: ['title', 'isPublished', 'publishedAt', 'createdAt'],
      },
    },
  }),

  // Tiendas/Stores
  Store: list({
    access: allowAll,
    fields: {
      name: text({ validation: { isRequired: true } }),
      slug: text({ 
        validation: { isRequired: true },
        isIndexed: 'unique',
      }),
      website: text(),
      logo: text(),
      description: text({ multiline: true }),
      isActive: checkbox({ defaultValue: true }),
      createdAt: timestamp({ defaultValue: { kind: 'now' } }),
      
      // Relaciones
      deals: relationship({ 
        ref: 'Deal',
        many: true 
      }),
    },
    ui: {
      listView: {
        initialColumns: ['name', 'slug', 'website', 'isActive', 'deals'],
      },
    },
  }),

} satisfies Lists