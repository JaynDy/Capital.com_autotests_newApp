import { expect } from "@playwright/test";

// The tooltip is taller than the viewport: scroll with the wheel so the mouse stays inside it
async function scrollTooltipButtonIntoView(page, button) {
  const { height } = page.viewportSize();
  for (let i = 0; i < 10; i++) {
    const box = await button.boundingBox();
    if (box && box.y + box.height < height - 20) return;
    await page.mouse.wheel(0, 150);
    await page.waitForTimeout(100);
  }
  throw new Error("Go to platform button did not scroll into view");
}

export const tradingInstrument = {
  root: `[data-type="markets_list"]`,

  actions: {
    addToFavouriteBtn: {
      locator: `[data-type="market_add_fav"]`,
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form", // "shows login form" (in Checklist)
        unregistered: "shows signup form",
      },
    },

    longPositionGoToPlatformBtn: {
      locator: (page) =>
        page
          .locator("tbody tr")
          .nth(2)
          .locator('[data-type="market_go_to_platform_btn"]'),

      setup: async ({ getHelper, page, locator }) => {
        const row = getHelper("longPositionToolTip");
        await row.hover();
        await expect(locator).toBeVisible();
        await scrollTooltipButtonIntoView(page, locator);
      },

      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form",
        unregistered: "shows signup form",
      },
    },

    shortPositionGoToPlatformBtn: {
      locator: (page) =>
        page
          .locator("tbody > tr")
          .nth(5)
          .locator('[data-type="market_go_to_platform_btn"]'),

      setup: async ({ getHelper, page, locator }) => {
        const row = getHelper("shortPositionToolTip");
        await row.hover();
        await expect(locator).toBeVisible();
        await scrollTooltipButtonIntoView(page, locator);
      },

      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form",
        unregistered: "shows signup form",
      },
    },

    viewDetailedChartBtn: {
      locator: `[data-type="market_view_chart"]`,
      optional: true,
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form", // "shows login form" (in Checklist)
        unregistered: "shows signup form",
      },
    },
    sellBtn: {
      locator: `[data-type="market_sell_btn"]`,
      optional: true,
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows login form",
        unregistered: "shows login form", // "shows signup form" (in Checklist)
      },
    },
    buyBtn: {
      locator: `[data-type="market_buy_btn"]`,
      optional: true,
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows login form",
        unregistered: "shows login form", // "shows signup form" (in Checklist)
      },
    },
    alertBtn: {
      locator: `[data-type="market_alerts"]`,
      optional: true,
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form", // "shows login form" (in Checklist)
        unregistered: "shows signup form",
      },
    },
    tradedBtn: {
      locator: `[data-type="wdg_most_traded_btn"]`,
      locatorIndex: 0,
      licenses: ["ASIC", "SCB", "CySEC", "CMA"],
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form", // "shows login form" (in Checklist)
        unregistered: "shows signup form",
      },
    },
    readyToJoinSignUpBtn: {
      locator: `[data-type="banner_with_steps"]`,
      expectation: {
        authorised: "redirects to platform",
        unauthorised: "shows signup form",
        unregistered: "shows signup form",
      },
    },
  },

  helpers: {
    marketLink: `[data-type="markets_list_deep"]`, // On the market page

    longPositionToolTip: (page) =>
      page.locator("tbody tr").nth(2).locator("td").first(), //  On the trading instrument page

    shortPositionToolTip: (page) =>
      page.locator("tbody tr").nth(5).locator("td").first(), //  On the trading instrument page

    relatedMarketWidget: `[data-type="wdg_most_traded"]`, //  On the trading instrument page
  },

  // Redirect to the first trading instrument page
  setup: async ({ getHelper, page }) => {
    const link = getHelper("marketLink").first();
    const href = await link.getAttribute("href");

    await Promise.all([page.waitForURL(new RegExp(href)), link.click()]);

    await expect(page).toHaveURL(
      new RegExp(href.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  },
};
