# FINSAAM website

The FINSAAM website: income tax, GST, professional tax, company registration and
loan services for businesses in Hyderabad. Built with React, React Router and Vite.

## What you need

- [Node.js](https://nodejs.org) 22.22 or newer (npm comes with it)
- [Git](https://git-scm.com)

Check your Node version with `node -v`.

## Run it on your computer

1. Download the project and open its folder:

   ```
   git clone https://github.com/MAAD-IoT-Solutions/Finsaam-frontend.git
   cd Finsaam-frontend
   ```

2. Install the packages (first time only):

   ```
   npm install
   ```

3. Create your settings file from the example:

   ```
   cp .env.example .env
   ```

   In the Windows Command Prompt, use `copy .env.example .env` instead.

4. Start the site:

   ```
   npm run dev
   ```

5. Open <http://localhost:5180>. The page updates as you save changes.
   Press `Ctrl + C` in the terminal to stop it.

## Settings (.env)

| Name | What it is | Example |
| --- | --- | --- |
| `VITE_PHONE` | Phone number shown on the site | `"+91 98765 43210"` |
| `VITE_WHATSAPP` | WhatsApp number, digits only with country code | `"919876543210"` |
| `VITE_EMAIL` | Email address | `"hello@yourdomain.com"` |
| `VITE_ADDRESS` | Office address | `"12, Main Road, Hyderabad 500001"` |
| `VITE_HOURS` | Opening hours | `"Monday to Saturday, 10 am to 7 pm"` |
| `VITE_FACEBOOK_URL` | Facebook page address | |
| `VITE_TWITTER_URL` | Twitter page address | |
| `VITE_YOUTUBE_URL` | YouTube channel address | |

- Restart `npm run dev` after changing `.env`.
- The enquiry form opens WhatsApp, or email if no WhatsApp number is set. With
  neither set, it tells the visitor that nothing was sent.
- These values appear on the public website. Never put passwords or secret keys here.
- `.env` is not uploaded to Git, so set the same names in your hosting provider's
  environment variables before building there.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for development on port 5180 |
| `npm run build` | Creates the final site in `dist` |
| `npm run preview` | Shows the built site on your computer |

## Folders

```
public/            favicon
src/
  content.js       all wording, services and FAQs
  styles.css       colours, fonts and layout
  App.jsx          page addresses (routes)
  components/      header, footer, enquiry form, calculators and shared parts
  pages/           one file per page type
.env.example       blank settings file to copy
```

To change wording or services, edit `src/content.js`.

## Putting it online

Run `npm run build` and upload the `dist` folder, or connect this repository to a
host such as Netlify or Vercel (build command `npm run build`, output folder `dist`).

Set the host to send every address to `index.html`. Without this, opening or
refreshing a page such as `/gst` directly shows a "not found" error.

## Common problems

- **"Port 5180 is already in use":** the site is already running. Open
  <http://localhost:5180>, or stop the other one first.
- **"npm is not recognized":** install Node.js, then reopen the terminal.
- **A change in `.env` does not show:** stop the site and run `npm run dev` again.
