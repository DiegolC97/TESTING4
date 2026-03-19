.PHONY: help build up down logs restart clean test

help:
	@echo "Available commands:"
	@echo "  make build     - Build Docker containers"
	@echo "  make up        - Start all services"
	@echo "  make down      - Stop all services"
	@echo "  make logs      - View logs"
	@echo "  make restart   - Restart all services"
	@echo "  make clean     - Remove containers and volumes"
	@echo "  make test      - Run backend tests"
	@echo "  make migrate   - Run database migrations"
	@echo "  make shell-be  - Open backend shell"
	@echo "  make shell-fe  - Open frontend shell"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

restart:
	docker-compose restart

clean:
	docker-compose down -v
	rm -rf frontend/.next
	find . -type d -name __pycache__ -exec rm -rf {} +
	find . -type f -name "*.pyc" -delete

test:
	docker-compose exec backend pytest

migrate:
	docker-compose exec backend alembic upgrade head

shell-be:
	docker-compose exec backend /bin/bash

shell-fe:
	docker-compose exec frontend /bin/sh

dev-be:
	cd backend && uvicorn app.main:app --reload

dev-fe:
	cd frontend && npm run dev
