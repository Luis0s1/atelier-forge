# SKILL: UX, RADICAL CONVERSION (CRO), AND SMART FORMS

Load for landing pages, pricing, checkout, forms, copywriting, and any conversion-focused work.

## 1. Copywriting and Page Architecture

- **No empty slogans** ("Transform your journey"). Use the formula **what it is + clear benefit + numeric proof**, and use literal button labels that name the result ("Start free trial", "Download the report").
- **Spatial flow of a page:**
  1. Decompression zone (hero: one idea, one action)
  2. Impact wall (the strongest proof or demonstration)
  3. Zigzag flow (alternating feature and visual blocks)
  4. Focal points (guide the eye to key moments)
  5. Interactive proof (demo, calculator, live example, testimonials with real names)
  6. Impulse zone at checkout (reassurance: guarantee, security, refund terms)
  7. Quick rear guard (FAQ with 5 real questions, contact, legal links)
- Every claim needs support. Do not invent statistics, testimonials, logos, or user counts. Use placeholders clearly marked for the owner to replace only when the user has asked for a mockup.

## 2. Pricing Psychology, Plans, and Cards

- **Prices:** drop cents (`1499` rather than `1499.90`) in editorial or luxury contexts, and consider omitting the currency symbol there. Show the promotional price in a font **smaller** than the struck-through original. Keep legal clarity: show the real total and billing period where the law or platform requires it.
- **Plan tables:** highlight **only one recommended plan** with the accent color (the 10% in 60-30-10) and a solid button. Other plans use `outline` or `ghost`.
- **Button pairs:** the primary button is wide and filled. The secondary (Cancel or Back) has the same height but is narrower and neutral. Never vivid red for Cancel.
- **Cards and galleries:** wide photo -> title and price on one line -> metrics on one line (`tabular-nums`) -> one CTA at `width: 100%`. For galleries use a **thumbnail strip plus a short video**. Do not use pagination dots, except `8px` dots in onboarding.

## 3. Cognitive Laws

| Law | Rule |
| :--- | :--- |
| **Fitts's Law** | Clickable targets are at least `44x44px`, even for `24px` icons (extend the hit area with padding). Place primary actions where the thumb or pointer already is. |
| **Hick's Law** | More choices means slower decisions. Reduce options and highlight a default. |
| **Miller's Law** | Group lists longer than about 7 options into labeled chunks. |
| **Jakob's Law** | Users expect your site to work like the ones they already know. Keep navigation and form patterns conventional. |
| **Postel's Law** | Accept CPF, phone, and card numbers with or without punctuation and format them automatically. |
| **Zeigarnik Effect and Goal-Gradient** | Show progress on multi-step flows. People finish what looks nearly done. |

## 4. Forms: Reward Early, Punish Late

- Never show an error while the user is typing for the first time. Validate on `blur` with a **specific** message ("Missing the @ symbol", not "Invalid input"), and clear the error instantly on `input` once the value becomes valid.
- Ask for the minimum fields. Mark optional fields rather than required ones when most are required.
- Use correct `type`, `inputmode`, and `autocomplete` attributes. Every input has a visible `<label>`. Placeholders are examples, never labels.
- **Clean password field:** no "Confirm password" field. Provide a show/hide toggle, a strength meter on the input edge, and a one-click strong-password generator. Allow paste and password managers.
- Submit buttons are never disabled without explanation. Show the result state (loading, success, error) inside the button area.
- Error summary for screen readers: `aria-live="polite"` region, and move focus to the first invalid field on failed submit.

```javascript
field.addEventListener('blur', () => validate(field));
field.addEventListener('input', () => { if (field.dataset.invalid && isValid(field)) clearError(field); });
```
