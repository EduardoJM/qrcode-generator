export function injectPage(template: string, html: string, title: string) {
  return template
    .replace("<!--ssg-outlet-->", html)
    .replace(/<title>.*<\/title>/, `<title>${title}</title>`)
    .replace(
      /<meta property="og:title" content=".*" \/>/,
      `<meta property="og:title" content="${title}" />`,
    );
}
