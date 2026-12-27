export default {
    async scheduled(_controller, env) {
        const res = await fetch(
            `${env.SUPABASE_URL}/rest/v1/tasks?select=id&limit=1`,
            {
                headers: {
                    apikey: env.SUPABASE_PUBLISHABLE_KEY,
                    Authorization: `Bearer ${env.SUPABASE_PUBLISHABLE_KEY}`,
                },
            }
        );

        if (!res.ok) {
            throw new Error(`Keep-alive ping failed: ${res.status}`)
        }
    }
}