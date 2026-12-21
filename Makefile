COMPOSE := docker compose
PORT ?= 3000
export PORT

.PHONY: help build up down stop restart logs ps shell clean

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "%-10s %s\n", $$1, $$2}'

build: ## Build the Docker image
	$(COMPOSE) build

up: ## Build and run the container (detached)
	$(COMPOSE) up -d --build

down: ## Stop and remove the container
	$(COMPOSE) down

stop: ## Stop the container (keep it)
	$(COMPOSE) stop

restart: ## Restart the container
	$(COMPOSE) restart

logs: ## Follow container logs
	$(COMPOSE) logs -f

ps: ## Show container status
	$(COMPOSE) ps

shell: ## Open a shell in the running container
	docker exec -it tmdb-dashboard sh

clean: ## Stop container and remove image
	$(COMPOSE) down --rmi all
