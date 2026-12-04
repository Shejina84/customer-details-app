# Customer Details Application

A simple full-stack application to add, view, and delete customer details (name and address).

## Technology
- Frontend: React + Vite
- Backend: Python + Flask REST API
- Containers: Docker
- Deployment support: Docker Compose, GitHub Actions, GHCR, AWS EC2

## Project structure
```text
customer-details-app/
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── nginx.conf
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   └── Dockerfile
├── .github/workflows/ci-cd.yml
└── docker-compose.yml
```

## Run locally without Docker

### Backend
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python app.py
```
API: http://localhost:5000  
Health check: http://localhost:5000/api/health

### Frontend (open a second terminal)
```bash
cd frontend
npm install
npm run dev
```
Open the local URL printed by Vite, usually http://localhost:5173.

The frontend uses `http://localhost:5000` as its local API URL by default.

## Run the full application with Docker Compose
From the project root:
```bash
docker compose up --build -d
```
Open http://localhost. View logs with:
```bash
docker compose logs -f
```
Stop the application:
```bash
docker compose down
```

## API endpoints
- `GET /` — API welcome message
- `GET /api/health` — health status
- `GET /api/customers` — list customers
- `POST /api/customers` — add a customer; JSON body: `{"name":"Anu","address":"Kozhikode"}`
- `DELETE /api/customers/<id>` — delete a customer

## Important: data storage
This assignment version uses in-memory sample data, as allowed by the supplied submission guidelines. New entries are lost when the backend restarts. No database is configured.

## GitHub Actions / GHCR / EC2
The workflow builds and pushes both images to GHCR on pushes to `main`. To enable its EC2 deployment step, configure these GitHub repository Actions secrets:
- `EC2_HOST`: EC2 public IPv4 address or DNS name
- `EC2_USER`: usually `ubuntu` for Ubuntu EC2
- `EC2_SSH_KEY`: complete private SSH key text (store only in GitHub Secrets; never commit it)
- `GHCR_TOKEN`: GitHub personal access token with permission to read packages

The EC2 instance must have Docker Engine and the Docker Compose plugin installed. Allow inbound TCP port 80 in its security group. For a private GHCR package, ensure the EC2 host can authenticate using the supplied token. Keep all credentials out of source code.

## Note
This is a starter project. Before public production use, add authentication, authorization, HTTPS, persistent storage, and stricter security controls.
