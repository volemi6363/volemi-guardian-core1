VOLEMI Guardian Core — Minimal Render App
=========================================

1) Render Settings
   - Build Command: npm ci
   - Start Command: npm start
   - Health Check Path: /readyz
   - (Optional) Environment: NODE_ENV=production, NODE_VERSION=18

2) Endpoints
   - /           -> { app: 'VOLEMI Guardian Core', ok: true }
   - /healthz    -> { status: 'ok' }
   - /readyz     -> { ready: true }
   - /metrics    -> "guardian_up 1"

3) Deploy via "Manual Deploy > Upload files" using the ZIP provided.
