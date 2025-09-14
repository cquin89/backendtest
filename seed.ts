// Script de seed para Chollometro
// Poblar la base de datos con datos iniciales

import { createContext } from '@keystone-6/core/context'
import config from './keystone'

async function seed() {
  console.log('🌱 Iniciando seed de datos para Chollometro...')

  try {
    const context = createContext(config)

    // Crear categorías
    console.log('📦 Creando categorías...')
    const categories = await context.query.Category.createMany({
      data: [
        {
          name: 'Electrónicos',
          slug: 'electronicos',
          description: 'Móviles, tablets, ordenadores y accesorios',
          color: '#3B82F6',
          icon: '📱',
        },
        {
          name: 'Moda y Calzado',
          slug: 'moda-calzado',
          description: 'Ropa, zapatillas y accesorios de moda',
          color: '#EF4444',
          icon: '👕',
        },
        {
          name: 'Hogar y Jardín',
          slug: 'hogar-jardin',
          description: 'Muebles, decoración y productos para el hogar',
          color: '#10B981',
          icon: '🏠',
        },
        {
          name: 'Deportes',
          slug: 'deportes',
          description: 'Equipamiento deportivo y fitness',
          color: '#F59E0B',
          icon: '⚽',
        },
        {
          name: 'Viajes',
          slug: 'viajes',
          description: 'Vuelos, hoteles y paquetes turísticos',
          color: '#8B5CF6',
          icon: '✈️',
        },
        {
          name: 'Videojuegos',
          slug: 'videojuegos',
          description: 'Juegos, consolas y accesorios gaming',
          color: '#EC4899',
          icon: '🎮',
        },
      ],
    })

    console.log(`✅ Creadas ${categories.length} categorías`)

    // Crear tiendas
    console.log('🏪 Creando tiendas...')
    const stores = await context.query.Store.createMany({
      data: [
        {
          name: 'Amazon',
          slug: 'amazon',
          website: 'https://amazon.es',
          description: 'La tienda online más grande del mundo',
        },
        {
          name: 'Samsung Store',
          slug: 'samsung-store',
          website: 'https://samsung.com',
          description: 'Tienda oficial de Samsung',
        },
        {
          name: 'Converse',
          slug: 'converse',
          website: 'https://converse.com',
          description: 'Calzado y ropa Converse',
        },
        {
          name: 'Xbox Store',
          slug: 'xbox-store',
          website: 'https://xbox.com',
          description: 'Juegos y consolas Xbox',
        },
        {
          name: 'Viajes Express',
          slug: 'viajes-express',
          website: 'https://viajesexpress.com',
          description: 'Agencia de viajes online',
        },
      ],
    })

    console.log(`✅ Creadas ${stores.length} tiendas`)

    // Crear usuarios
    console.log('👤 Creando usuarios...')
    const users = await context.query.User.createMany({
      data: [
        {
          name: 'Administrador',
          email: 'admin@chollometro.com',
          password: 'admin123',
          role: 'admin',
        },
        {
          name: 'Editor',
          email: 'editor@chollometro.com',
          password: 'editor123',
          role: 'editor',
        },
        {
          name: 'Usuario Test',
          email: 'user@chollometro.com',
          password: 'user123',
          role: 'user',
        },
      ],
    })

    console.log(`✅ Creados ${users.length} usuarios`)

    // Crear ofertas de ejemplo
    console.log('🛍️ Creando ofertas de ejemplo...')
    const deals = await context.query.Deal.createMany({
      data: [
        {
          title: 'Samsung Galaxy S24 FE - Oferta Especial',
          slug: 'samsung-galaxy-s24-fe-oferta',
          description: 'Increíble precio para este pedazo de móvil. Para conseguir el cupón 10PRCENT tienes que ser nuevo usuario.',
          originalPrice: 699.99,
          dealPrice: 599.99,
          currency: 'EUR',
          productUrl: 'https://example.com/samsung-s24',
          imageUrl: 'https://via.placeholder.com/300x300?text=Samsung+S24',
          store: 'Samsung Store',
          couponCode: '10PRCENT',
          validUntil: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
          isActive: true,
          isFeatured: true,
          tags: 'samsung, móvil, android, 5G',
          category: { connect: { where: { slug: 'electronicos' } } },
          author: { connect: { where: { email: 'editor@chollometro.com' } } },
        },
        {
          title: 'Zapatillas Converse Chuck Taylor All Star Lift',
          slug: 'converse-chuck-taylor-all-star-lift',
          description: 'Preciazo para este clásico de Converse, las All Star Lift. Unas zapatillas altas confeccionadas con lona.',
          originalPrice: 89.99,
          dealPrice: 59.99,
          currency: 'EUR',
          productUrl: 'https://example.com/converse-lift',
          imageUrl: 'https://via.placeholder.com/300x300?text=Converse+Lift',
          store: 'Converse',
          validUntil: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(),
          isActive: true,
          isFeatured: false,
          tags: 'converse, zapatillas, clásicas, lona',
          sizes: '39, 40, 41, 42, 43, 44, 45',
          category: { connect: { where: { slug: 'moda-calzado' } } },
          author: { connect: { where: { email: 'editor@chollometro.com' } } },
        },
        {
          title: 'TV Toshiba 75" QLED 4K UHD Smart TV',
          slug: 'tv-toshiba-75-qled-4k',
          description: 'El TV Toshiba 75QV3F63DG es un televisor inteligente con tecnología QLED y una pantalla de 75 pulgadas.',
          originalPrice: 1299.99,
          dealPrice: 999.99,
          currency: 'EUR',
          productUrl: 'https://example.com/toshiba-tv',
          imageUrl: 'https://via.placeholder.com/300x300?text=Toshiba+TV',
          store: 'Amazon',
          validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
          isActive: true,
          isFeatured: true,
          tags: 'tv, toshiba, qled, 4k, smart',
          category: { connect: { where: { slug: 'electronicos' } } },
          author: { connect: { where: { email: 'admin@chollometro.com' } } },
        },
        {
          title: '¡5 DÍAS en RUMANÍA! VUELOS + HOTEL + COCHE',
          slug: 'viaje-rumania-5-dias-vuelos-hotel-coche',
          description: '¡AUTÉNTICO CHOLLAZO! - Viaje de 5 días / 4 noches - Hotel incluido para 2 personas - Coche de alquiler incluido.',
          originalPrice: 299.99,
          dealPrice: 62.00,
          currency: 'EUR',
          productUrl: 'https://example.com/viaje-rumania',
          imageUrl: 'https://via.placeholder.com/300x300?text=Rumania+Viaje',
          store: 'Viajes Express',
          validUntil: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
          isActive: true,
          isFeatured: true,
          tags: 'viaje, rumania, vuelos, hotel, coche',
          category: { connect: { where: { slug: 'viajes' } } },
          author: { connect: { where: { email: 'editor@chollometro.com' } } },
        },
        {
          title: 'Lords of the Fallen (2023) - Xbox Series X|S',
          slug: 'lords-of-the-fallen-2023-xbox',
          description: 'La franquicia de videojuegos "F.E.A.R." ha dejado una huella duradera en el género de los juegos de terror y acción.',
          originalPrice: 69.99,
          dealPrice: 13.10,
          currency: 'EUR',
          productUrl: 'https://example.com/lords-fallen',
          imageUrl: 'https://via.placeholder.com/300x300?text=Lords+of+the+Fallen',
          store: 'Xbox Store',
          validUntil: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
          isActive: true,
          isFeatured: false,
          tags: 'xbox, videojuego, acción, terror',
          category: { connect: { where: { slug: 'videojuegos' } } },
          author: { connect: { where: { email: 'user@chollometro.com' } } },
        },
      ],
    })

    console.log(`✅ Creadas ${deals.length} ofertas de ejemplo`)

    // Crear algunos votos de ejemplo
    console.log('👍 Creando votos de ejemplo...')
    const votes = await context.query.Vote.createMany({
      data: [
        {
          user: { connect: { where: { email: 'user@chollometro.com' } } },
          deal: { connect: { where: { slug: 'samsung-galaxy-s24-fe-oferta' } } },
          type: 'up',
        },
        {
          user: { connect: { where: { email: 'editor@chollometro.com' } } },
          deal: { connect: { where: { slug: 'converse-chuck-taylor-all-star-lift' } } },
          type: 'up',
        },
        {
          user: { connect: { where: { email: 'admin@chollometro.com' } } },
          deal: { connect: { where: { slug: 'tv-toshiba-75-qled-4k' } } },
          type: 'up',
        },
      ],
    })

    console.log(`✅ Creados ${votes.length} votos de ejemplo`)

    console.log('🎉 ¡Seed completado exitosamente!')
    console.log('\n📋 Credenciales de acceso:')
    console.log('👤 Admin: admin@chollometro.com / admin123')
    console.log('✏️ Editor: editor@chollometro.com / editor123')
    console.log('👥 Usuario: user@chollometro.com / user123')
    console.log('\n🚀 Ve a http://localhost:3000 para acceder al admin panel')

    await context.disconnect()

  } catch (error) {
    console.error('❌ Error durante el seed:', error)
  }
}

// Ejecutar seed si se llama directamente
if (require.main === module) {
  seed()
}

export default seed