# ApxCore — Apex Product Management Panel

Public catalog at `/` and admin workspace at `/Admin`.

## Frontend

```bash
npm install
npm run dev
```

The Next.js app reads the backend URL and Cloudinary settings from `.env.local`.

Local testing uses `http://localhost:8000`.

## Environments

Testing:

- Frontend: `https://apxcore.vercel.app`
- Backend: `https://apxcore-backend.vercel.app`
- Database: the testing database in `BackEnd/.env`, and the same testing database settings in the Vercel backend environment

Production, on the Hostinger VPS:

- Frontend: `https://apxcore.io`
- Backend: `https://backend.apxcore.io`
- Database: the production database settings in the Hostinger backend environment

The Vercel frontend must set `NEXT_PUBLIC_API_URL=https://apxcore-backend.vercel.app`. The Hostinger frontend must set `NEXT_PUBLIC_API_URL=https://backend.apxcore.io`.

## Databases

`BackEnd/.env` is the testing database. Production database settings stay on the Hostinger backend and are not copied into the testing file.

`python manage.py migrate` updates whichever database the current environment points at. Running it on your computer uses `BackEnd/.env`, so it migrates the testing database. Running it inside the Hostinger backend uses the production database settings.

Schema changes move in one direction:

1. Change models and run `python manage.py migrate` locally against the testing database.
2. Check the admin catalog, public catalog, and portfolio pages on the testing data.
3. Deploy the same backend code to the Hostinger production backend.
4. Let the production container run migrate, or run `python manage.py migrate` inside that production backend. That command uses the Hostinger production database settings.

Product and portfolio rows are not copied from testing to production. Live catalog content is created in the production admin.

Production data may be copied to the testing database when a realistic test is needed:

1. Export the production database.
2. Import that export into the testing database.
3. Test against the copied data.
4. Leave production unchanged.

Do not import testing data into production.

## Backend

```bash
cd BackEnd
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Create the admin username and password with `createsuperuser`. Then open `http://localhost:3000/Admin`.
