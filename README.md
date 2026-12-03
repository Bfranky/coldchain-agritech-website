# Solar Cold Chain Landing Page

A conversion-focused landing page and mini blog for a solar-powered cold chain company that fights post-harvest loss. It serves farmers, food businesses and health providers who need reliable cold storage and cooling logistics.

Built by [Nexus Digital](https://github.com/your-username).

Live demo: https://your-demo-link.netlify.app

[Hero section](https://claude.ai/chat/docs/screenshot-hero.png) | [Quote form](https://claude.ai/chat/docs/screenshot-quote-form.png)

## The Problem

In Nigeria, a large share of fresh produce is lost between harvest and market because it spoils in the heat. Farmers lose income, businesses face unstable supply, and temperature-sensitive health products need reliable cold storage. This site presents a clear solution and makes it easy for each type of customer to ask for it.

## What the Site Does

- Explains the offer in seconds: solar cold storage, cooling logistics, and custom-built cold rooms and cooling vans.
- Speaks to three audiences: farmers, business owners, and health and pharmaceutical providers.
- Lets visitors request a quote through one adaptive form.
- Educates visitors through a mini blog on post-harvest loss and cold storage.
- Moves visitors straight to WhatsApp after they submit, so the team can follow up.

## Features

- **Adaptive quote form.** The visitor picks who they are (farmer, business owner, health related or other), and the form shows only the questions that apply, such as business type, goods to store, quantity and required temperature.
- **WhatsApp follow-up.** A thank-you message with a button that continues the conversation on WhatsApp.
- **Mini blog.** Agro-education posts written in MDX, with featured images and a call to action under every post.
- **Mobile first.** Designed for phones first, with a sticky "Get a Quote" button.
- **Soft light-green design.** A calm palette of mint green, leaf green and warm white, with elegant serif headings.
- **SEO basics.** Page titles, meta descriptions, Open Graph images, sitemap and optimised images.
- **Accessible and fast.** Semantic HTML, alt text on images, lazy-loaded pictures and compressed assets.

## Tech Stack

| Area | Tool |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Forms | React Hook Form and Zod |
| Blog | MDX |
| Hosting | Netlify or Cloudflare Pages (free tiers) |

## Project Structure

```text
.
├── app/            # Pages and layouts
├── components/     # Reusable UI sections (Hero, Services, QuoteForm, etc.)
├── content/blog/   # MDX blog posts
├── public/images/  # Optimised images
├── docs/           # Screenshots for this README
└── README.md
```

## Getting Started

Requirements: Node.js 18 or newer and npm.

```bash
# 1. Clone the repository
git clone https://github.com/your-username/solar-cold-chain-landing-page.git
cd solar-cold-chain-landing-page

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env.local

# 4. Start the development server
npm run dev
```

Open http://localhost:3000 in your browser.

## Environment Variables

Create a `.env.local` file in the project root. Never commit this file.

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=234XXXXXXXXXX
NEXT_PUBLIC_FORM_ENDPOINT=https://your-form-service-endpoint
```

- `NEXT_PUBLIC_WHATSAPP_NUMBER`: the number used for the WhatsApp button, in international format without the plus sign.
- `NEXT_PUBLIC_FORM_ENDPOINT`: the endpoint that receives quote requests (for example a free form service) and emails them to the team.

## Deployment

The site runs on free hosting that allows commercial use.

1. Push the repository to GitHub.
2. Connect it to Netlify or Cloudflare Pages.
3. Add the environment variables in the hosting dashboard.
4. Deploy. Every push to the `main` branch redeploys the site.

> Note: Vercel's free Hobby plan is limited to non-commercial use, so it is only suitable for personal demos, not for a client's business site.

## Adding a Blog Post

1. Create a new `.mdx` file in `content/blog/`.
2. Add the title, date, description and featured image at the top of the file.
3. Write the post, save, and the blog list updates automatically.

## Design Notes

- **Colours:** mint green `#E6F4EA`, leaf green `#6DB57F`, warm white `#FCFBF7`, with dark green-black `#12281C` for text.
- **Typography:** an elegant serif for headings and a clean sans-serif for body text.
- **Buttons:** leaf green with dark text for strong contrast.

## Roadmap

- [ ] Admin dashboard for managing enquiries and blog posts
- [ ] Enquiries saved to a database
- [ ] Online storage booking
- [ ] Case study pages
- [ ] Multi-language support

## Image Credits

Photos are free stock images used under their licences. Add each credit here, for example:

- "Photo title" by Photographer Name on Unsplash

## About This Project

This is a portfolio sample showing a client-style landing page build, from audience research and page structure to design, forms and deployment. The brand name and content are placeholders.

## Licence

Released under the MIT Licence.

## Contact

Built by Your Name, Nexus Digital.
Email: your-email@example.com
Portfolio: https://your-portfolio-link
