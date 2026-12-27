# AGUEROPAY — COMPLETE LOVABLE WEBSITE BUILD PROMPT

## 1. PROJECT OVERVIEW

Build a complete, production-quality, responsive website for **AgueroPay**.

AgueroPay is a personal crowdfunding-style campaign built around one ambitious goal: achieving my own Aguero moment.

The campaign message is simple:

**I need 1 million people to tap in.**

If one million people contribute ₦100 each, that equals ₦100 million.

The goal is to reach ₦100 million before December 31, 2026.

However, contributions are NOT fixed at ₦100. Users can enter any amount they want to contribute.

This website should communicate the ambition, excitement, simplicity and community behind the campaign.

It is not a conventional charity website, corporate fintech website or complicated financial platform. It is a personal campaign presented with the design quality, polish and user experience of a premium fintech product.

The entire experience should feel trustworthy, modern, visually memorable and incredibly easy to use.

---

# 2. MANDATORY: USE TASTE SKILL THROUGHOUT THE PROJECT

GitHub repository:

https://github.com/Leonxlnx/taste-skill.git

Official skill: `design-taste-frontend`

This is a mandatory part of the project, not an optional design reference.

Before writing any frontend code:

1. Inspect the GitHub repository.
2. Locate and read the latest `design-taste-frontend` SKILL.md and its associated writing guide.
3. Load the skill into the available coding environment if supported.
4. Understand its art direction, design selection, layout, typography, imagery, responsive design and browser-review processes.
5. Use the skill's recommendations to make the design decisions for AgueroPay.
6. Apply its principles throughout the homepage, payment page, mobile layouts, components and interactions.

Where the environment supports terminal execution, use the appropriate installation process:

`npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"`

Do not merely claim to have used the skill. Actually inspect and apply its instructions.

### Taste Skill implementation requirements

Use the available Taste Skill tools and processes where supported:

- Inspect supplied visual assets.
- Evaluate the available design directions.
- Select a suitable layout for a campaign-oriented fintech landing page.
- Establish a consistent typography and visual system.
- Study image composition and cropping at different screen sizes.
- Build the opening hero around the actual campaign message.
- Design functional buttons and interactions.
- Check layouts at desktop and mobile sizes.
- Perform browser-based visual checks.
- Refine the design based on what the browser review reveals.

Use its relevant style selection, layout, image inspection, button and browser-testing tools where applicable.

Do not blindly copy a template. Use the skill to establish an original art direction for AgueroPay.

**Important:** If Lovable cannot install or execute the external skill in its environment, do not pretend it has done so. Read the available repository instructions where possible, apply them faithfully, and clearly identify any tool that could not be executed.

---

# 3. BRAND IDENTITY

Brand name: AgueroPay

Use my attached AgueroPay logo as the official brand asset.

Do not recreate, redesign, distort or replace the logo.

Preserve its original proportions and visual identity.

### Brand colours

Build the design system around the logo:

- Primary blue: #078FF0
- Secondary blue: #159DEB
- Deep navy: #071A35
- White: #FFFFFF
- Soft blue background: #F1F8FE
- Muted text: #718096

These are starting brand references. Use the Taste Skill to establish a harmonious final palette.

### Visual direction

The website should take inspiration from the simplicity and visual quality of Wise, Stripe and other premium fintech products.

However, AgueroPay must have its own distinctive identity.

Design characteristics:

- Minimalist fintech aesthetic.
- Generous whitespace.
- Strong, confident typography.
- Beautiful blue accents.
- Clean visual hierarchy.
- Subtle gradients where appropriate.
- Soft shadows.
- Refined rounded corners.
- Elegant animations.
- High-quality imagery.
- Beautifully designed mobile layouts.

Avoid:
- Generic AI-generated landing page layouts.
- Excessive gradients.
- Too many floating cards.
- Unnecessary glassmorphism.
- Random decorative shapes.
- Excessive rounded containers.
- Cartoon illustrations.
- Emoji as interface icons.
- Generic dashboard aesthetics.

The result should look like a professionally art-directed startup website.

---

# 4. WEBSITE STRUCTURE

Build two main routes:

1. `/` — AgueroPay homepage.
2. `/pay` — Contribution and payment page.

Also implement appropriate payment success, payment failure and payment verification states.

The homepage should focus on storytelling and conversion.

The payment page should focus on trust, simplicity and completing a transaction.

---

# 5. HOMEPAGE DESIGN

## A. Navigation

Create a clean, minimal navigation bar.

Left:
- AgueroPay logo.

Right:
- The mission.
- How it works.
- Contribute.

The Contribute navigation item should be a real working link to `/pay`.

On mobile, implement a polished responsive navigation experience.

The header should remain visually clean and unobtrusive.

## B. Hero section

This is the most important section of the entire website.

The first screen should immediately communicate the campaign.

Use this copy:

Eyebrow:

THE AGUERO MOMENT PROJECT · 2026

Main heading:

**1 MILLION PEOPLE.
₦100 MILLION.
MY AGUERO MOMENT.**

Supporting text:

"I'm chasing my own Aguero moment, and I need one million people to tap in.

The idea is simple. If one million people contribute just ₦100, that's ₦100 million.

Every contribution counts. Every person becomes part of the story."

Primary CTA:

**I'm Tapping In →**

This must navigate to `/pay`.

Secondary CTA:

See the mission

This should scroll to the mission section.

### Hero visual direction

Create a visually memorable hero.

Use a carefully art-directed composition rather than a generic SaaS hero.

Explore:
- A large typographic treatment of 1,000,000.
- A distinctive blue visual element inspired by the idea of reaching a winning moment.
- A subtle stadium-light atmosphere or abstract celebratory imagery.
- An editorial-quality image or original visual that represents ambition, anticipation and achievement.

You may use high-quality royalty-free images or create original abstract visual assets.

Do not use copyrighted Manchester City, Sergio Agüero or Premier League photographs without permission.

The logo must remain the actual supplied asset.

The hero must work beautifully on desktop and mobile.

## C. The mathematics of the mission

Create a visually engaging section explaining the idea.

Heading:

**The numbers are simple. The dream is big.**

Display:

| Metric | Value |
|---|---|
| People needed | 1,000,000 |
| Example contribution | ₦100 |
| Target amount | ₦100,000,000 |
| Deadline | December 31, 2026 |

Make the relationship between one million people and ₦100 million visually obvious.

Use beautiful typography and a simple visual explanation.

Make it clear that ₦100 is an example, not a mandatory contribution.

## D. Live campaign progress

Create an attractive live progress section.

Heading:

**Every tap brings me closer.**

Display three metrics:

- Verified contributors.
- Total amount raised.
- Percentage of the ₦100 million goal achieved.

Create a beautiful progress bar or progress visualization.

The progress must be calculated from verified payment records stored in the backend.

Do not invent contributors, payments or fundraising statistics.

If there are no contributions yet, show genuine zero values.

Use subtle number-counting animations when the actual values load or update.

The progress component should update when new verified payments are recorded.

The target should be configurable.

## E. How it works

Heading:

**It really is that simple.**

Create three simple steps:

01 — Tap in.

Choose how much you want to contribute.

02 — Make your contribution.

Complete your payment securely using an available payment method.

03 — Become part of the moment.

Your verified contribution moves the campaign closer to its target.

Use genuine Lucide icons, not emoji or decorative icon images.

Keep this section minimal.

## F. The mission/story section

Heading:

**Everybody deserves an Aguero moment.**

Copy:

"Sometimes, all it takes is one moment to change everything.

Mine is a million people believing in one big idea.

I'm putting this challenge out there to see what happens when people come together behind one person's dream.

It doesn't matter whether you contribute ₦100, ₦500 or something completely different.

It's about being part of the journey.

One million people. One hundred million naira. One unforgettable moment."

Give this section a more emotional editorial treatment.

## G. Final CTA

Heading:

**Be part of my Aguero moment.**

Supporting copy:

"One tap might seem small. One million taps could change everything."

CTA:

**Count Me In →**

Navigate to `/pay`.

## H. Footer

Include:

- AgueroPay logo.
- Short campaign description.
- Home.
- The Mission.
- Contribute.
- Contact.
- Privacy Policy.
- Terms of Service.

Include:

"Built around one big dream. Powered by a million people."

Display copyright year dynamically.

---

# 6. PAYMENT PAGE — /pay

This page is extremely important.

It should feel like a premium modern fintech checkout experience inspired by Wise, Stripe and contemporary digital banking applications.

The payment page should be visually distinct from the homepage while retaining the same AgueroPay identity.

Prioritise clarity, trust, excellent spacing and a frictionless payment experience.

### Page layout

Desktop:

Use a polished two-column layout.

Left column:
- AgueroPay branding.
- A short campaign message.
- A compact summary of the mission.
- The ₦100 million target.

Right column:
- The actual payment form inside a beautifully designed checkout surface.

Mobile:

- Single-column layout.
- Payment form should be immediately accessible.
- Comfortable input sizes.
- Proper spacing.
- No horizontal overflow.
- CTA should be easy to reach.

### Payment page heading

**Make your contribution.**

Supporting copy:

"Every contribution brings the Aguero moment closer. Choose an amount that works for you."

### Form fields

Create the following functional fields:

**1. Full name**
- Text input.
- Required.

**2. Email address**
- Email input.
- Required.
- Validate email format.

**3. Contribution amount**
- Numeric currency input.
- Required.
- Currency: NGN (₦).
- Allow users to enter their own amount.
- Do not lock the contribution to ₦100.
- Display the amount in properly formatted Nigerian naira.
- Prevent invalid, zero or negative values.
- Make any minimum contribution configurable rather than hardcoding an arbitrary restriction.

Optionally provide quick-select contribution amounts:

₦100
₦500
₦1,000
₦5,000

These must be functional amount selectors, not decorative buttons.

When selected, they must update the amount input.

Users must always retain the ability to enter a custom amount.

### Payment summary

Display a live payment summary:

- Contributor name.
- Contribution amount.
- Currency.
- Total payable.

Update the summary immediately when the amount changes.

Do not add hidden charges or fees to the contribution amount.

If a payment provider charges processing fees, handle that transparently according to the configured payment arrangement.

### Payment methods

Provide two payment provider options:

1. Paystack.
2. OPay.

Display their actual official brand marks where permitted.

Do not create fake payment provider logos.

Allow the user to select a payment method.

The selected method should have a clear visual active state.

The payment flow must use real provider integrations, not simulated payment screens.

---

# 7. PAYMENT INTEGRATION

Integrate Paystack and OPay securely.

### Paystack

Use the official Paystack integration and documentation.

Requirements:

- Create payment initialization on the server.
- Use the user's submitted name, email and amount.
- Convert NGN into the correct smallest currency unit expected by the provider.
- Generate a unique transaction reference.
- Redirect to the official Paystack checkout.
- Handle successful and unsuccessful payment returns.
- Verify every transaction server-side.
- Never trust a frontend success response.
- Use secure webhook verification.
- Prevent duplicate payment records.
- Store verified transactions in the database.

### OPay

Implement OPay as a separate payment provider integration.

Use official OPay merchant API documentation and credentials.

Requirements:

- Secure server-side payment initialization.
- Unique transaction references.
- Correct amount and currency handling.
- Server-side payment verification.
- Secure callback/webhook handling.
- Duplicate transaction prevention.
- Proper payment status management.

Do not fabricate an OPay API endpoint or assume that Paystack credentials work with OPay.

If OPay credentials or API access are unavailable, prepare the integration architecture and clearly mark the provider as awaiting configuration.

Never display a payment method as operational when it has not actually been connected and tested.

### Backend and database

Use Supabase if a backend is not already configured.

Create an appropriate data structure for:

**Contributors**
- id
- full_name
- email
- created_at

**Payments**
- id
- contributor_id
- provider
- transaction_reference
- amount
- currency
- payment_status
- provider_reference
- verified_at
- created_at

Payment statuses should include:
- pending
- successful
- failed
- abandoned

Only verified successful transactions should count toward campaign progress.

Use secure Supabase Edge Functions or equivalent server-side functionality for payment initialization and verification.

Security requirements:

- Never expose secret API keys in frontend code.
- Use environment variables.
- Validate all submitted information server-side.
- Verify provider signatures.
- Apply database access controls and Row Level Security.
- Prevent users from modifying verified payment records.
- Make webhook processing idempotent.

Do not store card details.

---

# 8. PAYMENT RESULT EXPERIENCE

Create dedicated payment result states.

### Successful payment

Heading:

**You're officially part of the moment!**

Message:

"Your contribution has been received and verified. Thank you for tapping in and becoming part of my Aguero moment."

Display:
- Contributor's name.
- Contribution amount.
- Transaction reference.
- Payment method.
- Date.

Add:
- Back to homepage.
- Share the mission.

Only display this success state after the backend has verified the transaction.

### Failed payment

Heading:

**That didn't go through.**

Message:

"Your payment could not be completed. Don't worry, you can try again."

Provide a functional Retry Payment action.

### Pending payment

Clearly communicate that verification is still in progress.

Never incorrectly report an unverified payment as successful.

---

# 9. SHARING AND VIRALITY

The campaign is designed to spread through X (Twitter), so sharing is important.

Implement:

- Share on X.
- Copy campaign link.
- Native mobile sharing where supported.

Use a prewritten sharing message:

"I'm helping @AgueroPay reach 1 million people and ₦100 million. Every contribution counts. I'm tapping in. Join the movement: [campaign URL]"

Ensure the share actions actually work.

Create proper Open Graph metadata so the homepage generates an attractive preview when shared on X, WhatsApp and other platforms.

The preview should include:
- AgueroPay logo.
- Campaign title.
- Campaign description.
- An attractive campaign visual.

---

# 10. ICONS, IMAGERY AND VISUAL ASSETS

This is a strict requirement.

I do not want fake UI elements, generated button graphics, random emoji or generic AI interface components.

### Icons

Use real icons from `lucide-react`.

Examples:
- ArrowRight
- ArrowUpRight
- CheckCircle2
- ShieldCheck
- Users
- Target
- Heart
- Copy
- Share2
- ChevronDown
- Wallet
- CreditCard

Use consistent icon sizes and stroke weights.

Icons must be implemented as actual functional interface elements where appropriate.

Do not use emoji as replacements for interface icons.

Do not draw fake icons using text characters.

### Images

Use real, high-quality visual assets.

Use the supplied AgueroPay logo.

Use images that communicate:
- Ambition.
- Community.
- Achievement.
- Celebration.
- The excitement of reaching an important milestone.

Do not fill every section with images.

Images should be purposeful and art-directed according to Taste Skill principles.

Use suitable image cropping, aspect ratios and responsive image behaviour.

Avoid broken external image links.

---

# 11. ANIMATIONS AND MICROINTERACTIONS

Use Framer Motion where appropriate.

The site should feel alive but not distracting.

Include:

- Smooth entrance animations.
- Subtle hero animation.
- Gentle progress-bar animation.
- Number transitions for campaign statistics.
- Refined button hover states.
- Smooth section scrolling.
- Elegant form focus states.
- Payment loading indicators.
- Clear success-state transitions.

Respect `prefers-reduced-motion`.

Do not animate everything.

Motion should reinforce the campaign story and improve the user experience.

---

# 12. RESPONSIVE DESIGN AND AUTO LAYOUT

This is non-negotiable.

The entire website must automatically adapt to every screen on which it is opened.

Test and optimise for:

- 320px mobile screens.
- 375px mobile screens.
- 390px mobile screens.
- 430px mobile screens.
- Tablets.
- Small laptops.
- 1440px desktop.
- Large desktop displays.

Use:

- Responsive CSS Grid.
- Flexbox.
- Fluid typography.
- Relative sizing.
- Proper container widths.
- Responsive images.
- Consistent spacing variables.
- Mobile-first component behaviour.

No fixed desktop-only dimensions.

No horizontal scrolling.

No clipped text.

No overflowing buttons.

No distorted logo.

No broken navigation.

No payment forms extending beyond the screen.

The mobile experience must be treated as a first-class design, not a compressed desktop version.

---

# 13. TECHNOLOGY AND CODE QUALITY

Use the existing Lovable project stack where possible.

Preferred tools:

- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui where appropriate.
- Lucide React.
- Framer Motion.
- Supabase for backend functionality if required.
- Paystack integration.
- OPay integration.

Build reusable, maintainable components.

Keep the code organised.

Separate:
- Homepage components.
- Payment form components.
- Payment provider logic.
- Backend functions.
- Database interactions.
- Shared design tokens.

Avoid unnecessary dependencies.

All navigation, forms, buttons, links, selectors and payment interactions must actually work.

Do not use placeholder buttons that do nothing.

Do not create static mock payment flows and present them as completed integrations.

---

# 14. SEO, ACCESSIBILITY AND TRUST

Implement:

- Proper page titles and descriptions.
- Open Graph metadata.
- Semantic HTML.
- Accessible form labels.
- Keyboard navigation.
- Visible focus states.
- Good colour contrast.
- Appropriate image alt text.
- Responsive and descriptive error messages.

Include appropriate privacy and terms pages or clearly structured content.

Explain that contributions are voluntary and that AgueroPay is a personal campaign, not a charitable organisation unless legally established as one.

Do not make unsupported claims about tax deductibility, guarantees or financial returns.

---

# 15. FINAL QUALITY ASSURANCE

After building the website, do not stop at the first implementation.

Use the Taste Skill browser-review process where available.

Inspect the actual rendered website.

Review:

1. Homepage desktop layout.
2. Homepage mobile layout.
3. Hero typography and visual balance.
4. Image quality and cropping.
5. Navigation and scrolling.
6. Payment page desktop layout.
7. Payment page mobile layout.
8. Input validation.
9. Custom amount selection.
10. Payment provider selection.
11. Payment success and failure states.
12. Share functionality.
13. Accessibility.
14. Responsive breakpoints.
15. Console errors and broken assets.

Fix visual problems rather than simply reporting them.

Test actual payment integrations in sandbox/test mode before treating them as operational.

Never claim that a payment has been successfully processed without a verified provider response.

---

# 16. FINAL CREATIVE DIRECTION

I want the finished AgueroPay website to feel like a real fintech product with a powerful personal story behind it.

Think:

- Wise-level simplicity.
- Stripe-level polish.
- Premium fintech checkout.
- Strong editorial storytelling.
- A distinctive sky-blue visual identity.
- Beautiful, purposeful imagery.
- Real icons.
- Excellent typography.
- Smooth interactions.
- Exceptional mobile responsiveness.

The homepage should make someone understand the mission within five seconds.

The payment page should make someone comfortable contributing within seconds.

The entire journey should be:

**Discover AgueroPay → Understand the mission → Get excited → Tap in → Contribute → Share the campaign.**

Do not overcomplicate the product.

Do not turn it into a banking dashboard.

Do not invent unnecessary features.

Keep the website focused on one goal: getting one million people to tap in.

**Build the complete working website now. Use the Taste Skill throughout the design and implementation process, not just as inspiration.**