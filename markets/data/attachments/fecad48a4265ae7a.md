# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> commodities page | heroBanner | signupBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://capital.com/fr-fr/markets/commodities", waiting until "domcontentloaded"

```

# Test source

```ts
  1  | import { CTAComponent } from "../components/cta.component";
  2  | import { ctaRegistry } from "../test_data/CTA/pages.cta.registry";
  3  | import { PopupManager } from "../components/popups/popup.manager";
  4  | 
  5  | export class Page {
  6  |   constructor(page, pageKey, options = {}) {
  7  |     this.page = page;
  8  |     this.pageKey = pageKey;
  9  |     this.license = options.license;
  10 |     this.scope = options.scope ?? "page";
  11 |     this.popups = new PopupManager(page);
  12 | 
  13 |     const pageData = ctaRegistry[this.pageKey];
  14 | 
  15 |     if (!pageData) {
  16 |       throw new Error(
  17 |         `No pageData found for key="${this.pageKey}" scope="${this.scope}"`,
  18 |       );
  19 |     }
  20 |     this.pageData = pageData;
  21 |     this.pagePath = pageData.path;
  22 |     this.cta = {};
  23 | 
  24 |     if (pageData.config) {
  25 |       for (const sectionName of Object.keys(pageData.config)) {
  26 |         this.cta[sectionName] = new CTAComponent(
  27 |           page,
  28 |           pageData.config[sectionName],
  29 |         );
  30 |       }
  31 |     }
  32 |   }
  33 | 
  34 |   async open(baseURL) {
  35 |     if (this.pageData.urls) {
  36 |       await this.page.goto(this.pageData?.urls?.[this.license], {
  37 |         waitUntil: "domcontentloaded",
  38 |       });
  39 |     } else {
> 40 |       await this.page.goto(`${baseURL}/${this.pagePath}`, {
     |                       ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  41 |         waitUntil: "domcontentloaded",
  42 |       });
  43 |     }
  44 |     await this.popups.dismissAll();
  45 | 
  46 |     if (!this.page.isClosed()) {
  47 |       await this.page.waitForLoadState("domcontentloaded").catch(() => {});
  48 |     }
  49 |   }
  50 | }
  51 | 
```