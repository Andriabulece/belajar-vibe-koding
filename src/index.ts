import { Elysia } from "elysia";

const app = new Elysia()
  .get("/", () => ({ status: "OK", message: "Server is running" }))
  .listen(3000);

console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`);
