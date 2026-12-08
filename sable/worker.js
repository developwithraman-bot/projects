export default {
 async fetch(request) {
  const url=new URL(request.url);
  return Response.redirect("https://soryvan.ramans.workers.dev"+url.pathname+url.search,308);
 }
};