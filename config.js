// ============================================================================
// CONFIG.JS · M&P PUBLICIDAD Y SERVICIOS
// Configuración de Servidor, Supabase (Tiempo Real) y Local Comercial
// ============================================================================
window.MYP_CONFIG = {
  // Teléfono oficial de WhatsApp para recepción de pedidos
  WHATSAPP: '51987838613',

  // Configuración de Supabase (Base de datos PostgreSQL en tiempo real)
  // Al crear tu proyecto gratuito en https://supabase.com, pega aquí tu URL y anon key
  // Si se dejan vacíos, el sistema funciona automáticamente con almacenamiento local resiliente.
  SUPABASE_URL: 'https://jfhbhhayoezvdjelewfd.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpmaGJoaGF5b2V6dmRqZWxld2ZkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5MjM2MDYsImV4cCI6MjEwNzQ5OTYwNn0.gM4lverLbkrFWkZqpZgJgqgNwYOjsXMQtx9Gqa6QlCo',

  // Datos del establecimiento comercial (Modificables en tiempo real por el Administrador)
  DIRECCION_LOCAL: 'CENTRO COMERCIAL LA GRAN VIA / STAND 12',
  CIUDAD: 'Moquegua, Perú',
  COORDENADAS: {
    lat: -17.191528,
    lng: -70.938778,
    texto: '17°11\'29.5"S 70°56\'19.6"W'
  },
  COOLDOWN_SEGUNDOS: 12
};
