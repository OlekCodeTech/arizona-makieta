# Arizona Barber Shop – makieta

Makieta nowej strony (React 18 + Vite 5 + react-router). Potem z tego będzie motyw WordPress.

```
npm install
npm run dev        # http://localhost:5180
```

Podgląd na GitHub Pages (gałąź `gh-pages`):
```
VITE_PREVIEW=1 npx vite build --base=/arizona-makieta/
cp dist/index.html dist/404.html
```
`VITE_PREVIEW` ustawia `noindex`, żeby makieta nie trafiła do Google.

Powered by OlekCodeTech.pl
