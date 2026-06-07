npm install prisma @types/pg --save-dev
npm install @prisma/client @prisma/adapter-pg pg dotenv
npx prisma init --output ../generated/prisma
npx create-db

This will create a project for you on console.prisma.io and requires you to be authenticated.
$ npx prisma init --db