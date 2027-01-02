import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

/** Runs the functions in /api during `npm run dev`, the way Vercel runs them when deployed. */
function localApi() {
  return {
    name: 'local-api',
    configureServer(server) {
      // Forget the last values, so keys changed in .env.local are picked up without a restart.
      for (const k of Object.keys(process.env)) if (/^(RAZORPAY|BILLING|MAGNIFIC)_/.test(k)) delete process.env[k];
      const env = loadEnv(server.config.mode, server.config.root, ['VITE_', 'RAZORPAY_', 'BILLING_', 'MAGNIFIC_']);
      server.middlewares.use('/api', async (req, res) => {
        Object.assign(process.env, env);
        res.setHeader('Content-Type', 'application/json');
        const name = req.url.split('?')[0].slice(1);
        const mod = /^(checkout|verify|webhook|create|stock)$/.test(name) && (await server.ssrLoadModule(`/api/${name}.js`));
        const handler = mod && mod[req.method];
        if (!handler) return res.writeHead(404).end('{}');
        const chunks = [];
        for await (const c of req) chunks.push(c);
        const out = await handler(
          new Request(`http://localhost${req.originalUrl}`, {
            method: req.method,
            headers: { 'Content-Type': 'application/json', 'X-Razorpay-Signature': req.headers['x-razorpay-signature'] || '' },
            body: chunks.length ? Buffer.concat(chunks) : undefined,
          })
        );
        res.writeHead(out.status).end(await out.text());
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), localApi()],
});
