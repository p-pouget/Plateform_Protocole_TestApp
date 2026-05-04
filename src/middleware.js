import { defineMiddleware } from "astro:middleware";

export const onRequest = defineMiddleware((context, next) => {
  const { url, cookies, redirect } = context;
  console.log("tests");

  // 1. On laisse passer UNIQUEMENT la page d'accueil (le login)
  if (url.pathname === "/") {
    return next();
  }

  // 2. On vérifie le cookie pour tout le reste (pages ET api)
const authCookie = cookies.get(import.meta.env.COOKIE_NAME);
const isConnected = authCookie && authCookie.value === import.meta.env.COOKIE_VALUE;

  // 3. Si le mec n'est PAS connecté
  if (!isConnected) {
    if (url.pathname.startsWith("/api/")) {
      return new Response(JSON.stringify({ error: "Accès refusé. Non authentifié." }), {
        status: 401,
        headers: { "Content-Type": "application/json" }
      });
    }
    
    return redirect("/");
  }

  return next();
});