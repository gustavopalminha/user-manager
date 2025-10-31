# BackOffice: User Management

This is a [Next.js](https://nextjs.org) project v15 consuming the ReqRes mockup api. Not for production porposes.

## Getting Started

Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

... or using docker:
```bash
# build image...
docker build -t user-manager-dev .

# run it
docker run -p 3000:3000 --env NODE_ENV=development --name user-manager-dev --rm user-manager-dev

```

Both modes, leave the app running in [http://localhost:3000](http://localhost:3000), there fore open a browser pointing to this url to see the result.

## Commands

```bash
tests
```