import { injectPage } from "./inject-page";

const template = `<html><head><title>Old</title>
<meta property="og:title" content="Old" /></head>
<body><div id="root"><!--ssg-outlet--></div></body></html>`;

describe("injectPage", () => {
  test("should inject the html and replace the titles", () => {
    const page = injectPage(template, "<main>app</main>", "New");

    expect(page).toContain('<div id="root"><main>app</main></div>');
    expect(page).toContain("<title>New</title>");
    expect(page).toContain('<meta property="og:title" content="New" />');
    expect(page).not.toContain("Old");
  });
});
