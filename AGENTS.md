# Project architecture
- Use TanStack Start file routes with shared campaign UI in src/components; this preserves native routing and SSR.
- Keep private contributor/payment records locked by RLS; expose only aggregate campaign_stats to public readers, so progress never reveals contributor details.
- Payment providers stay unavailable until connected and tested; no simulated payment success.
