Mama — The Family Restaurant
============================

What's included
- index.html (Homepage with enhanced gallery)
- menu.html, about.html, contact.html, reservation.html
- assets/css/styles.css (custom styles)
- assets/js/main.js (lightbox + dummy forms)
- assets/images/mama_day.png (your uploaded daytime photo)
- assets/images/mama_night.png (your uploaded nighttime photo)
- External images are hotlinked from Unsplash for additional gallery/menu visuals.

Preview locally
---------------
1. Unzip the archive.
2. Open index.html in a browser to preview, OR run a static server:
   - `python3 -m http.server 8000` (from the project folder)
   - Visit http://localhost:8000

Hosting on GitHub Pages (free)
------------------------------
1. Create a new public repository on GitHub.
2. Upload all files (drag-and-drop or push with git).
3. In the repository, go to Settings → Pages, set Source to `main` branch and folder `/ (root)`. Save.
4. GitHub will publish the site to `https://<your-username>.github.io/<repo-name>/` within a minute.

Make the "Book a Table" form live
---------------------------------
- Currently forms are dummy client-side only.
- For simple email form without server code use Formspree:
  1. Sign up at https://formspree.io/.
  2. Get your form endpoint URL.
  3. Replace `<form class="simulate-submit">` with:
     `<form action="https://formspree.io/f/XXXXXXXX" method="POST">`
  4. Remove the `simulate-submit` class or keep to preserve client alert.

SEO, Analytics & Extras
-----------------------
- Add `<meta name="description" content="Mama — The Family Restaurant in Bhopal. Home-style North Indian, South Indian and Indo-Chinese dishes.">` in each page head.
- Add Open Graph tags for better sharing.
- Add Google Analytics / GA4 snippet into `<head>` for tracking.
- Replace hotlinked Unsplash images with locally hosted optimized photos for performance.

Image Credits & Licensing
-------------------------
- Your provided photos are included (placed in `assets/images/`).
- Unsplash images are hotlinked; they are free to use but review Unsplash license if you plan commercial use.

Next steps & recommendations
----------------------------
1. Replace hotlinked images with high-resolution photos of your dishes and interior to increase conversions.
2. Connect to a booking provider or Formspree to receive reservation emails.
3. Add structured data (JSON-LD) for Restaurant and LocalBusiness for better visibility.
4. Consider adding an Order/Takeaway page or integrate with local delivery platforms.

-- End of README
