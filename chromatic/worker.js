const page = "<!doctype html>\n<html lang=\"en\">\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>Hello, world.</title>\n  <style>\n    *{box-sizing:border-box}\n    html,body{min-height:100%;margin:0}\n    body{display:grid;place-items:center;background:#fff;color:#111;font-family:Arial,Helvetica,sans-serif}\n    h1{margin:0;font-size:clamp(2.5rem,8vw,6rem);font-weight:500;letter-spacing:-.065em}\n  </style>\n</head>\n<body>\n  <main><h1>Hello, world.</h1></main>\n</body>\n</html>\n";

export default {
  async fetch() {
    return new Response(page, {
      headers: {
        "content-type": "text/html; charset=utf-8",
        "cache-control": "no-store"
      }
    });
  }
};
