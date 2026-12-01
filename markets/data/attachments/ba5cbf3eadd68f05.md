# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cta/generated.cta.spec.js >> indices page | tradingInstrument | tradedBtn
- Location: tests/cta/generated.cta.spec.js:37:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: page.waitForURL: net::ERR_ABORTED; maybe frame was detached?
=========================== logs ===========================
waiting for navigation until "load"
============================================================
```

# Test source

```ts
  31  |         authorised: "redirects to platform",
  32  |         unauthorised: "shows signup form",
  33  |         unregistered: "shows signup form",
  34  |       },
  35  |     },
  36  | 
  37  |     shortPositionGoToPlatformBtn: {
  38  |       locator: (page) =>
  39  |         page
  40  |           .locator("tbody > tr")
  41  |           .nth(5)
  42  |           .locator('[data-type="market_go_to_platform_btn"]'),
  43  | 
  44  |       setup: async ({ getHelper, page }) => {
  45  |         const row = getHelper("shortPositionToolTip");
  46  |         await row.scrollIntoViewIfNeeded();
  47  |         await page.mouse.wheel(0, 450);
  48  |         await row.hover();
  49  |       },
  50  | 
  51  |       expectation: {
  52  |         authorised: "redirects to platform",
  53  |         unauthorised: "shows signup form",
  54  |         unregistered: "shows signup form",
  55  |       },
  56  |     },
  57  | 
  58  |     viewDetailedChartBtn: {
  59  |       locator: `[data-type="market_view_chart"]`,
  60  |       optional: true,
  61  |       expectation: {
  62  |         authorised: "redirects to platform",
  63  |         unauthorised: "shows signup form", // "shows login form" (in Checklist)
  64  |         unregistered: "shows signup form",
  65  |       },
  66  |     },
  67  |     sellBtn: {
  68  |       locator: `[data-type="market_sell_btn"]`,
  69  |       optional: true,
  70  |       expectation: {
  71  |         authorised: "redirects to platform",
  72  |         unauthorised: "shows login form",
  73  |         unregistered: "shows login form", // "shows signup form" (in Checklist)
  74  |       },
  75  |     },
  76  |     buyBtn: {
  77  |       locator: `[data-type="market_buy_btn"]`,
  78  |       optional: true,
  79  |       expectation: {
  80  |         authorised: "redirects to platform",
  81  |         unauthorised: "shows login form",
  82  |         unregistered: "shows login form", // "shows signup form" (in Checklist)
  83  |       },
  84  |     },
  85  |     alertBtn: {
  86  |       locator: `[data-type="market_alerts"]`,
  87  |       optional: true,
  88  |       expectation: {
  89  |         authorised: "redirects to platform",
  90  |         unauthorised: "shows signup form", // "shows login form" (in Checklist)
  91  |         unregistered: "shows signup form",
  92  |       },
  93  |     },
  94  |     tradedBtn: {
  95  |       locator: `[data-type="wdg_most_traded_btn"]`,
  96  |       locatorIndex: 0,
  97  |       licenses: ["ASIC", "SCB", "CySEC", "CMA"],
  98  |       expectation: {
  99  |         authorised: "redirects to platform",
  100 |         unauthorised: "shows signup form", // "shows login form" (in Checklist)
  101 |         unregistered: "shows signup form",
  102 |       },
  103 |     },
  104 |     readyToJoinSignUpBtn: {
  105 |       locator: `[data-type="banner_with_steps"]`,
  106 |       expectation: {
  107 |         authorised: "redirects to platform",
  108 |         unauthorised: "shows signup form",
  109 |         unregistered: "shows signup form",
  110 |       },
  111 |     },
  112 |   },
  113 | 
  114 |   helpers: {
  115 |     marketLink: `[data-type="markets_list_deep"]`, // On the market page
  116 | 
  117 |     longPositionToolTip: (page) =>
  118 |       page.locator("tbody tr").nth(2).locator("td").first(), //  On the trading instrument page
  119 | 
  120 |     shortPositionToolTip: (page) =>
  121 |       page.locator("tbody tr").nth(5).locator("td").first(), //  On the trading instrument page
  122 | 
  123 |     relatedMarketWidget: `[data-type="wdg_most_traded"]`, //  On the trading instrument page
  124 |   },
  125 | 
  126 |   // Redirect to the first trading instrument page
  127 |   setup: async ({ getHelper, page }) => {
  128 |     const link = getHelper("marketLink").first();
  129 |     const href = await link.getAttribute("href");
  130 | 
> 131 |     await Promise.all([page.waitForURL(new RegExp(href)), link.click()]);
      |                             ^ Error: page.waitForURL: net::ERR_ABORTED; maybe frame was detached?
  132 | 
  133 |     await expect(page).toHaveURL(
  134 |       new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
  135 |     );
  136 |   },
  137 | };
  138 | 
```