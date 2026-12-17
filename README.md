# Real-estate-website

**Aurum Residences**, a luxury real-estate website for India built with plain HTML, CSS and JavaScript, with no build step.

## Run
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

## Sections
Hero with search (city, residence type and budget) · stats · featured residences with filters and a details pop-up · cities · services · about · testimonials · enquiry form · floating WhatsApp button · footer with RERA disclaimer.

## Customise
- **Listings:** edit the `LISTINGS` array at the top of `js/main.js`.
- **Brand, phone, WhatsApp, email, RERA number:** search for `Aurum`, `910000000000`, `example.com` and `A00000000000` in `index.html`.
- **Colours and fonts:** CSS variables at the top of `css/style.css`.
- **Enquiry form:** it checks the fields and shows a confirmation only. Connect it to a backend such as Formspree, Google Sheets or a CRM in `js/main.js`.
- **Images:** Unsplash placeholders; replace them with photos of the real properties.
