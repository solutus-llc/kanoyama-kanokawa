export default defineEventHandler(async (event) => {
    const query = getQuery(event)
    const url = query.url as string

    if (!url) {
        throw createError({
            statusCode: 400,
            statusMessage: 'URL parameter is required',
        })
    }

    try {
        const html = await $fetch<string>(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            }
        })

        return {
            contents: html
        }
    } catch (error) {
        console.error('Scraping error:', error)
        throw createError({
            statusCode: 500,
            statusMessage: 'Failed to fetch the URL',
        })
    }
})
