
import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Manually load .env.local
const envLocalPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envLocalPath)) {
    const envConfig = dotenv.parse(fs.readFileSync(envLocalPath));
    for (const k in envConfig) {
        process.env[k] = envConfig[k];
    }
}

async function testConnection() {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
        console.error('Error: Missing Supabase environment variables in .env.local');
        return;
    }

    console.log('Supabase URL:', supabaseUrl);

    // Test basic internet connectivity
    try {
        console.log('Testing connectivity to google.com...');
        await fetch('https://www.google.com', { method: 'HEAD' });
        console.log('Google is reachable.');
    } catch (e: any) {
        console.error('Failed to reach google.com:', e.message);
    }

    // Test Supabase URL reachability
    try {
        console.log(`Testing reachability of ${supabaseUrl}...`);
        const res = await fetch(supabaseUrl, { method: 'HEAD' });
        console.log(`Supabase URL returned status: ${res.status}`);
    } catch (e: any) {
        console.error(`Failed to reach Supabase URL ${supabaseUrl}:`, e.message);
        if (e.cause) console.error('Cause:', e.cause);
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    console.log('Testing connection to "Questions" table...');

    try {
        const { count, error } = await supabase
            .from('Questions')
            .select('*', { count: 'exact', head: true });

        if (error) {
            console.error('Supabase query failed:', error.message);
            console.error('Details:', error);
        } else {
            console.log('Supabase connection successful! Row count:', count);

            const { data } = await supabase.from('Questions').select('id').limit(1);
            console.log('Sample data check:', data && data.length > 0 ? 'Data exists' : 'Table empty');
        }

    } catch (err: any) {
        console.error('Unexpected error during test:', err);
        if (err.cause) console.error('Cause:', err.cause);
    }
}

testConnection();
