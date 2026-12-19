# ApxCore — Apex Product Management Panel

Public catalog at `/` and admin workspace at `/Admin`.

## Frontend

```bash
npm install
npm run dev
```

The Next.js app reads the backend URL and Cloudinary settings from `.env.local`.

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
