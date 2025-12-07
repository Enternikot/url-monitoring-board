import puppeteer from "puppeteer";

export const createCrawling = async (url: string) => {
  const browser = await puppeteer.launch({
    headless: true,
  });
  const page = await browser.pages();
  await page[0].goto(url);
  const extractedText = await page[0].$eval("*", (el) => el.innerText);
  const linebreakesremoved = extractedText.replace(/\n/g, "");
  return await linebreakesremoved.replace(/^\s+|\s+$/g, "");
};
