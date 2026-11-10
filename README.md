# template-react-backend

Backend template in react

The build expects `tiogars/template-react-api-client` cloned next to this repository
(`../template-react-api-client`).

## Docker image

`ghcr.io/tiogars/template-react-backend` serves the console with Nginx on port `8080`.
`/config.js` is generated at container start from these environment variables, so the
same image works in every environment (empty values fall back to the build-time `VITE_*` values):

| Variable          | Purpose                              |
| ----------------- | ------------------------------------ |
| `API_BASE_URL`    | Public API URL used by the console   |
| `DOCS_BASE_URL`   | Documentation link                   |
| `GITHUB_BASE_URL` | Repository link                      |

The publishing workflow embeds the assets of the latest `tiogars/template-flutter`
release under `/releases/` for the download page.
