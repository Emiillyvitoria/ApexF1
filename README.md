# ApexF1 — Racing Intelligence Platform

Plataforma web independente de análise de dados da Fórmula 1, desenvolvida para estudo e portfólio profissional. Combina uma interface moderna em dark mode com integração a dados reais da **OpenF1 API** através de um backend próprio em **FastAPI**.

## Objetivo
Construir uma aplicação full-stack organizada por módulos, evoluindo de dados demonstrativos para o consumo de dados reais de corridas e pilotos.

## Tecnologias
**Frontend:**
- React + TypeScript
- Vite
- Tailwind CSS
- Lucide React

**Backend:**
- Python + FastAPI
- Uvicorn
- HTTPX
- Pydantic

**Fonte de dados:**
- [OpenF1 API](https://openf1.org/) (dados históricos gratuitos a partir de 2023)

## Funcionalidades
- **Dashboard:** KPIs da temporada, pilotos e equipes em destaque e tabela de resultados (dados demonstrativos identificados).
- **Pilotos:** Listagem com busca por nome/número/país e filtro por equipe.
- **Equipes:** Classificação dos construtores com barras comparativas e duplas de pilotos.
- **Corridas:** Calendário de Grandes Prêmios com filtro por status (Realizadas / Próximas).
- **Análises:** Consumo de dados reais (corridas e pilotos) via backend FastAPI conectado à OpenF1 API.

## Estrutura do Projeto
```text
ApexF1/
├── backend/
│   ├── app/
│   │   ├── routers/         # Rotas da API (ex: sessions.py)
│   │   ├── services/        # Integração com a OpenF1 API
│   │   ├── main.py          # Inicialização do FastAPI e CORS
│   │   └── schemas.py       # Modelos de validação Pydantic
│   └── requirements.txt
├── src/
│   ├── components/
│   │   ├── layout/          # Sidebar, Header e AppLayout
│   │   └── ui/              # Card e StatCard
│   ├── data/                # Dados demonstrativos fictícios
│   ├── pages/               # Dashboard, Drivers, Teams, Races e Analytics
│   ├── services/            # Comunicação HTTP com o backend
│   └── types/               # Tipagens TypeScript
├── .env.example
├── package.json
└── README.md