#!/usr/bin/env node

/**
 * Script para verificar y corregir las claves de Supabase
 * Verifica que las claves anon y service_role sean diferentes
 */

const fs = require('fs')
const path = require('path')

console.log('🔍 VERIFICANDO CONFIGURACIÓN DE SUPABASE...')
console.log('=' .repeat(50))

// Leer archivo .env.local
const envPath = path.join(process.cwd(), '.env.local')

if (!fs.existsSync(envPath)) {
  console.error('❌ Error: No se encontró .env.local')
  console.log('📝 Crea el archivo .env.local con las variables de Supabase')
  process.exit(1)
}

const envContent = fs.readFileSync(envPath, 'utf8')

// Extraer las claves
const supabaseUrl = envContent.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/)?.[1]
const anonKey = envContent.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/)?.[1]
const serviceKey = envContent.match(/SUPABASE_SERVICE_ROLE_KEY=(.*)/)?.[1]

console.log('\n📋 CONFIGURACIÓN ACTUAL:')
console.log('─'.repeat(30))

if (supabaseUrl) {
  console.log('✅ URL:', supabaseUrl.substring(0, 30) + '...')
} else {
  console.log('❌ URL: No encontrada')
}

if (anonKey) {
  console.log('✅ Anon Key:', anonKey.substring(0, 20) + '...')
} else {
  console.log('❌ Anon Key: No encontrada')
}

if (serviceKey) {
  console.log('✅ Service Key:', serviceKey.substring(0, 20) + '...')
} else {
  console.log('❌ Service Key: No encontrada')
}

console.log('\n🔍 VERIFICANDO CLAVES DUPLICADAS...')
console.log('─'.repeat(40))

if (!anonKey || !serviceKey) {
  console.log('❌ Error: Faltan claves de Supabase')
  console.log('\n📝 Asegúrate de tener estas variables en .env.local:')
  console.log('   NEXT_PUBLIC_SUPABASE_URL=...')
  console.log('   NEXT_PUBLIC_SUPABASE_ANON_KEY=...')
  console.log('   SUPABASE_SERVICE_ROLE_KEY=...')
  process.exit(1)
}

// Verificar si las claves son iguales
if (anonKey === serviceKey) {
  console.log('🚨 PROBLEMA DETECTADO: Las claves son idénticas!')
  console.log('   Anon Key:    ', anonKey.substring(0, 30) + '...')
  console.log('   Service Key: ', serviceKey.substring(0, 30) + '...')
  console.log('\n❌ Esto causará problemas con el registro de usuarios')
  
  console.log('\n🔧 SOLUCIÓN:')
  console.log('1. Ve a tu proyecto en Supabase Dashboard')
  console.log('2. Settings → API')
  console.log('3. Copia la clave correcta para cada variable:')
  console.log('   - NEXT_PUBLIC_SUPABASE_ANON_KEY: Clave "anon" (pública)')
  console.log('   - SUPABASE_SERVICE_ROLE_KEY: Clave "service_role" (privada)')
  console.log('\n⚠️  IMPORTANTE: Estas claves deben ser DIFERENTES')
  
} else {
  console.log('✅ Las claves son diferentes - Configuración correcta!')
  console.log('   Anon Key:    ', anonKey.substring(0, 30) + '...')
  console.log('   Service Key: ', serviceKey.substring(0, 30) + '...')
}

console.log('\n📊 RESUMEN:')
console.log('─'.repeat(20))

if (supabaseUrl && anonKey && serviceKey && anonKey !== serviceKey) {
  console.log('✅ Configuración correcta - El registro debería funcionar')
} else {
  console.log('❌ Configuración incorrecta - Revisa las claves')
}

console.log('\n💡 TIP: Después de corregir las claves, reinicia el servidor:')
console.log('   npm run dev')

