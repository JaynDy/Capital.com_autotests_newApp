import { expect } from "@playwright/test";

// The tooltip opens below the row and is taller than the space left under a low row:
// scroll first, then hover, so the mouse never leaves the tooltip
async function openTooltip(row, button) {
  await row.evaluate((el) => {
    const headerBottom =
      document.querySelector("#header")?.getBoundingClientRect().bottom ?? 0;
    window.scrollBy({
      top: el.getBoundingClientRect().top - headerBottom - 10,
      behavior: "instant",
    });
  });
  await row.hover();
  await expect(button).toBeVisible();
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

      setup: async ({ getHelper, locator }) => {
        await openTooltip(getHelper("longPositionToolTip"), locator);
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

      setup: async ({ getHelper, locator }) => {
        await openTooltip(getHelper("shortPositionToolTip"), locator);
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
