# Kaven Web Studio: portfolio

Plain static site (HTML, CSS, JS). No build step, no dependencies.

- Preview locally: `python3 -m http.server 8000` then open http://localhost:8000
- Deploy: `vercel --prod` from this folder (framework preset: Other, no build command, output directory `.`)
- Edit prices and text directly in `index.html`.
- Replace `work/gym-desktop.webp` and `work/gym-mobile.webp` with fresh screenshots of https://ironpeak-gym-demo.vercel.app/ (the current ones still show the old Noida text and the 4.9 rating).
