# Managing Oneself — Personal Inventory

A standalone guided reflection app inspired by Peter Drucker’s essay “Managing Oneself.” It helps people reflect on strengths, working style, values, where they belong, and possible contributions or next steps.

The five-part structure and prompts are original interpretations of Drucker’s ideas. The essay leaves room for different ways to organize these questions; this app is a reflection aid, not a diagnostic or an official framework. It does not reproduce essay text.

## Preview

### Guided inventory

![Guided personal inventory screen](public/screenshots/inventory-guide.png)

### Reflection summary

![Reflection summary screen](public/screenshots/reflection-summary.png)

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Notes and progress are saved in local browser storage and can be copied as a summary. They are not sent to a server.

## Checks

```sh
npm run typecheck
npm run lint
npm run build
```
