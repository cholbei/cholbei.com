// Static preview headers are configured in _headers; cover rendered resources here.
export async function onRequest(context) {
  const response = await context.next();
  const url = new URL(context.request.url);
  const privateVariant = url.searchParams.has('item') || url.searchParams.has('q');
  if (!url.hostname.endsWith('.pages.dev') && !privateVariant && context.env?.RESOURCES_INDEXING !== 'false') return response;
  const preview = new Response(response.body, response);
  preview.headers.set('X-Robots-Tag', 'noindex');
  return preview;
}
