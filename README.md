# 🏎️ ApexF1 — Racing Intelligence Platform

Dashboard full-stack de análise e acompanhamento da **Fórmula 1**, desenvolvido com **React + TypeScript** no frontend e **Python + FastAPI** no backend, consumindo dados reais da **OpenF1 API** com cache em memória (TTL).

---

## ✨ Funcionalidades

- **Seletor multi-temporada (`2023` a `2026`)**: atualiza todas as telas dinamicamente conforme o ano escolhido.
- **Dashboard de telemetria**:
  - KPIs da temporada e da última corrida realizada (corridas, pilotos, equipes e temperatura da pista).
  - Pódio rápido (`1º`, `2º` e `3º`) com cores oficiais das equipes.
  - Widget de **clima na pista** (temperatura do ar, umidade, vento e chuva).
  - **Top 5 Pit Stops mais rápidos** com barra proporcional de duração.
  - **Estratégia de pneus** (compostos `SOFT`, `MEDIUM`, `HARD`, `INTERMEDIATE` e `WET`).
- **Pilotos & Classificação por corrida**:
  - Foto oficial dos pilotos (`headshot_url`) vinda da OpenF1 API com fallback por número.
  - Ordenação real de chegada (`1º`, `2º`, `3º`...) por Grande Prêmio.
  - Destaque visual de pódio (ouro, prata e bronze).
  - Busca por nome, sigla, número ou país, além de filtro por equipe.
  - Fallback automático de país (`country_code`) quando a API retorna nulo.
- **Equipes**: construtores e suas respectivas duplas de pilotos na sessão.
- **Corridas**: calendário de Grandes Prêmios e circuitos em ordem cronológica.
- **Análises (Inspeção por sessão)**:
  - Banner sincronizado com a temporada selecionada.
  - Clima, pit stops mais rápidos, estratégia de pneus (Top 8) e tabela completa de classificação/grid.
- **Cache em memória (TTL) no backend**: reduz chamadas repetidas à OpenF1 API e evita erros `429`/`502`.

---

## 🛠️ Tecnologias Utilizadas

### Frontend
- **React** + **TypeScript**
- **Vite**
- **Tailwind CSS**
- **Lucide React**

### Backend
- **Python 3.13+**
- **FastAPI** + **Uvicorn**
- **HTTPX** (requisições assíncronas)
- **Pydantic** (validação e schemas)
- **OpenF1 API** (dados reais gratuitos de Fórmula 1)

---

## 🔌 Endpoints da API

| Método | Rota | Descrição |
| :--- | :--- | :--- |
| `GET` | `/api/v1/sessions?year=2026` | Lista as corridas (`Race`) da temporada (`2023`–`2026`). |
| `GET` | `/api/v1/sessions/{session_key}/drivers` | Lista os pilotos participantes (incluindo `headshot_url`). |
| `GET` | `/api/v1/sessions/{session_key}/results` | Retorna a classificação final ordenada por posição. |
| `GET` | `/api/v1/sessions/{session_key}/weather` | Retorna a leitura meteorológica mais recente da pista. |
| `GET` | `/api/v1/sessions/{session_key}/pit` | Retorna os pit stops mais rápidos da corrida. |
| `GET` | `/api/v1/sessions/{session_key}/stints` | Retorna os stints e compostos de pneus por piloto. |

---

## 💻 Como Rodar o Software no Terminal

Você vai precisar de **Node.js**, **Python 3.13+** e **dois terminais abertos** ao mesmo tempo (um para o backend e outro para o frontend).

### 1. Clonar o repositório
```bash
git clone [https://github.com/Emiillyvitoria/ApexF1.git](https://github.com/Emiillyvitoria/ApexF1.git)
cd ApexF1

### 2. Terminal 1 — Backend (FastAPI)
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install fastapi uvicorn httpx pydantic
uvicorn app.main:app --reload --port 8000

### 3. Terminal 2 — Frontend (React + Vite)
cd ApexF1
npm install

### 4. Crie um arquivo .env.local na raiz do projeto (com base no .env.example):

VITE_API_BASE_URL=http://localhost:8000


### Inicie o servidor de desenvolvimento:

npm run dev

#### 👩‍💻 Autora
Desenvolvido por Emilly Vitória Oliveira da Silva

GitHub: @Emiillyvitoria