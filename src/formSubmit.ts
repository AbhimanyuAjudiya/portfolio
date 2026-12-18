export const recipient = 'abhimanyuajudiya@gmail.com';
export const endpoint = `https://formsubmit.co/ajax/${recipient}`;

type Message = { name: string; email: string; message: string };

export function formBody(fields: Message, page: Pick<Location, 'origin' | 'pathname'>) {
  // Keep the real host and route even with a restricted Referer. Never forward query parameters or fragments.
  return new URLSearchParams({
    ...fields,
    _url: page.origin + page.pathname,
    _subject: `Portfolio contact from ${fields.name}`,
    _template: 'table',
    _captcha: 'false',
  });
}

export async function submissionResult(response: Response) {
  if (response.status === 429) return 'busy';
  if (response.status >= 500) return 'unavailable';

  // FormSubmit can return HTTP 200 for an inactive form and string values for success.
  const data = await response.json().catch(() => null);
  const message = typeof data?.message === 'string' ? data.message : '';
  if (/activat|actived|confirmation (?:e-?mail|link)|(?:confirm|verify) (?:your|the) (?:form|e-?mail)/i.test(message)) {
    return 'activation';
  }
  if (!response.ok || data?.success === false || data?.success === 'false') return 'rejected';
  if (data?.success === true || data?.success === 'true') return 'success';
  return 'unconfirmed';
}
