# Minty - Your Wealth Launchpad

This is a full-stack web application consisting of a Django backend and a React (Vite) frontend.

## Project Structure

- **Backend**: Django (`Landing` folder, `manage.py`)
- **Frontend**: React + TypeScript + Vite (`minty-your-wealth-launchpad` folder)

## Prerequisites

- [Python 3.x](https://www.python.org/downloads/)
- [Node.js](https://nodejs.org/) (Latest LTS recommended)

---

## Backend Setup (Django)

1.  **Navigate to the project root**:
    ```bash
    cd c:\Users\SARTHAK\Desktop\APPLICATION\landing_page
    ```

2.  **Create and activate a virtual environment** (optional but recommended):
    ```bash
    # Windows
    python -m venv venv
    .\venv\Scripts\activate

    # macOS/Linux
    python3 -m venv venv
    source venv/bin/activate
    ```

3.  **Install dependencies**:
    ```bash
    pip install -r requirements.txt
    ```

4.  **Run migrations**:
    ```bash
    python manage.py migrate
    ```

5.  **Start the backend server**:
    ```bash
    python manage.py runserver
    ```
    The backend will run at `http://localhost:8000`.

---

## Frontend Setup (React + Vite)

1.  **Navigate to the frontend directory**:
    ```bash
    cd minty-your-wealth-launchpad
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Configure Environment Variables**:
    Create a `.env` file in the `minty-your-wealth-launchpad` directory with the following content (if it doesn't exist):
    ```env
    VITE_API_URL=http://127.0.0.1:8000
    ```

4.  **Start the development server**:
    ```bash
    npm run dev
    ```
    The frontend will run at `http://localhost:8080` (or another available port).

## Technology Stack

- **Backend**: Django, Python
- **Frontend**: React, TypeScript, Vite, Tailwind CSS, Shadcn/UI
