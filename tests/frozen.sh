# Builds the current code into the frozen copy that screenshot scripts use (served on port 5180).
npx tsc --noEmit | head -20; npx vite build --outDir node_modules/.frozen --emptyOutDir 2>&1 | grep -iE "error|built"
