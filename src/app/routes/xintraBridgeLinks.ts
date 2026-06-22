export function htmlReferenceFromHref(href: string | null): string | undefined {
  if (!href || href === '#' || href.startsWith('javascript:')) {
    return undefined;
  }

  const cleanHref = href.split('#')[0]?.split('?')[0];
  const filename = cleanHref?.split('/').filter(Boolean).pop();
  return filename?.endsWith('.html') ? filename : undefined;
}
