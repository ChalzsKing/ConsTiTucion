import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://constimaster.vercel.app' // Cambiar por dominio real

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        // Podríamos añadir entradas dinámicas para el blog en el futuro
    ]
}
