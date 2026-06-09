import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Model proxy endpoint
  // This takes subpaths under "/api/proxy-model/*" and forwards them to
  // Supabase's public model storage but with CORS headers properly handled and bypassed server-side.
  app.get("/api/proxy-model/*", async (req, res) => {
    const subpath = req.params[0];
    const targetHost = "https://vazxmixjsiawhamofees.supabase.co/storage/v1/object/public/models/";
    const finalUrl = `${targetHost}${subpath}`;
    
    try {
      console.log(`Proxying request for model asset: ${finalUrl}`);
      const response = await fetch(finalUrl);
      if (!response.ok) {
        const errorContent = `Fetch failed for ${finalUrl} with status ${response.status} ${response.statusText}`;
        console.error(errorContent);
        try {
          const fs = await import("fs");
          fs.writeFileSync("src/proxy-error.log", errorContent + "\n" + new Date().toISOString());
        } catch (e) {}
        return res.status(response.status).send(`Failed to fetch model asset: ${response.statusText}`);
      }
      const contentType = response.headers.get("content-type");
      if (contentType) res.setHeader("Content-Type", contentType);
      res.setHeader("Access-Control-Allow-Origin", "*");
      
      const buffer = await response.arrayBuffer();
      res.send(Buffer.from(buffer));
    } catch (error: any) {
      console.error(`Error proxying asset ${finalUrl}:`, error);
      try {
        const fs = await import("fs");
        fs.writeFileSync("src/proxy-error.log", `Error: ${error.message}\nStack: ${error.stack}\n${new Date().toISOString()}`);
      } catch (e) {}
      res.status(500).send("Error proxying asset: " + error.message + "\nStack: " + error.stack);
    }
  });

  // API health routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
