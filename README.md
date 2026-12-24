# Social Studio (Social Media Admin)

## Run (Node 22.12+ ya 24)
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run dev
Demo login: koi bhi email + 6 character password.

## Real API
.env me VITE_USE_MOCK=false aur VITE_API_URL set karo, phir dev server restart karo.
Services ye maanti hain: response { success, message, data }, list me data array,
post shape { id, title, caption, mediaUrl, scheduledAt, status, platforms:[{id,platform,status,error}] }.
Backend alag bheje to sirf services/ badlo.
Login: data { token, user:{name,email} }. Connect: data { url } (OAuth page).

## Abhi baaki
Draft delete, schedule cancel, pagination, account-wise selection, Google Drive picker,
per-platform caption, roles, socket. Dashboard chart sample data hai.

## Background
Colors aur background: src/index.css. Apni image ho to src/assets/backgrounds me rakho.
