export default { async fetch(req, env) { return new Response("ok kv=" + typeof env.KV + " admin=" + typeof env.ADMIN); } };
