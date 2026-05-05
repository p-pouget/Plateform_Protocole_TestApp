export const POST = async ({ cookies }) => {
  cookies.delete(import.meta.env.COOKIE_NAME, { path: "/" });
  
  return new Response(JSON.stringify({ success: true }), {
    status: 200,
    headers: { "Content-Type": "application/json" }
  });
};