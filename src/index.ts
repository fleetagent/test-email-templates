import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { renderTemplate } from "./render";

const app = new Hono();

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/templates", (c) => {
  return c.json({ templates: ["welcome", "order-confirmation", "password-reset", "shipping-update"] });
});

app.post("/render", async (c) => {
  const { templateId, variables } = await c.req.json();
  try {
    const html = renderTemplate(templateId, variables);
    return c.json({ html });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return c.json({ error: message }, 400);
  }
});

app.post("/render/preview", async (c) => {
  const { templateId, variables } = await c.req.json();
  const html = renderTemplate(templateId, variables);
  return c.html(html);
});

const PORT = Number(process.env.PORT) || 3005;
serve({ fetch: app.fetch, port: PORT });
console.log(`Email template service on port ${PORT}`);

export { app };
