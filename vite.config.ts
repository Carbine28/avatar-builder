import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'

function unityBrotliHeaders(): Plugin
{
    return {
        name: "unity-brotli-headers",

        configureServer(server)
        {
            server.middlewares.use((req, res, next) =>
            {
                const path = (req.url ?? "").split("?")[0];

                if (path.endsWith(".data.br"))
                {
                    res.setHeader("Content-Encoding", "br");
                    res.setHeader("Content-Type", "application/octet-stream");
                }
                else if (path.endsWith(".wasm.br"))
                {
                    res.setHeader("Content-Encoding", "br");
                    res.setHeader("Content-Type", "application/wasm");
                }
                else if (path.endsWith(".framework.js.br"))
                {
                    res.setHeader("Content-Encoding", "br");
                    res.setHeader("Content-Type", "application/javascript");
                }

                next();
            });
        }
    };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    unityBrotliHeaders()
  ],
})


