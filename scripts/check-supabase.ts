import { createClient } from '@supabase/supabase-js'
import dotenv from 'dotenv'

dotenv.config({ path: '.env.local' })

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseKey) {
  console.error('Error: Missing Supabase credentials in .env.local')
  process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseKey)

async function testConnection() {
  console.log('Testing Supabase connection...')
  
  try {
    const { data: { session }, error: sessionError } = await supabase.auth.getSession()
    
    if (sessionError) {
      console.error(' Supabase Auth connection failed:', sessionError.message)
    } else {
      console.log(' Supabase Auth connection successful.')
    }

    const tables = ['profiles', 'users', 'posts', 'todos']
    
    for (const table of tables) {
        const { error } = await supabase.from(table).select('count', { count: 'exact', head: true })
        if (!error) {
            console.log(` Table "${table}" access successful.`)
            break
        } else {
            console.log(` Table "${table}" check: ${error.message} (Code: ${error.code})`)
        }
    }
  } catch (err) {
      console.error('Unexpected error:', err)
  }
}

testConnection()
