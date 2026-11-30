import { expect, test } from '@playwright/test'
import { PASSWORD_HASH } from '../src/password'

// Låge 1: den lange besked skal kunne læses i popup'en på alle skærme.
test('d. 1. dec: låge 1 viser hele beskeden, og popup passer på skærmen', async ({ page }) => {
  await page.addInitScript((h) => localStorage.setItem('julekalender2026-access', h), PASSWORD_HASH)
  await page.clock.install({ time: new Date('2026-12-01T00:00:05+01:00') })
  await page.goto('./')

  const door = page.getByRole('button', { name: /^Åbn Låge 1$/ })
  if (test.info().project.use.hasTouch) await door.tap()
  else await door.click()

  const dialog = page.getByRole('dialog')
  await expect(dialog).toContainText('Hjerternes fest')
  await expect(dialog).toContainText(
    'Glædelig 1. december skat. Julen er hjerternes fest. Du kan derfor forvente søde noter, tjenester, minder og spiselige ting de næste 24 dage ❤️',
  )

  const broken = await page.evaluate(() => window.innerWidth !== window.screen.width)
  if (!broken || !test.info().project.use.isMobile) {
    const fits = await dialog.evaluate((el) => {
      const r = el.getBoundingClientRect()
      return r.top >= 0 && r.bottom <= window.innerHeight && el.scrollHeight <= el.clientHeight + 1
    })
    expect(fits, 'popup passer på skærmen').toBe(true)
  }
  await page.screenshot({ path: `tmp/screens/${test.info().project.name.replace(/\s+/g, '-')}-laage-1.png` })
})
