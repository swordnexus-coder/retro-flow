# Product Requirements Document (PRD) - RetroFlow Radio

| Metadado | Detalhe |
| :--- | :--- |
| **Projeto** | RetroFlow Radio |
| **Versão** | 1.0 (MVP) |
| **Status** | Pronto para Desenvolvimento |
| **Data** | 12/01/2026 |
| **Público-Alvo** | Entusiastas de música 70s/80s/90s, audiófilos nostálgicos e usuários de setups retrô. |

## 1. Visão do Produto
Criar uma experiência de rádio web imersiva que simule a estética e a simplicidade dos aparelhos de som vintage (anos 70/80), permitindo aos usuários alternar instantaneamente entre estações curadas de alta qualidade sem distrações visuais modernas. O foco é "Click & Play" com uma interface skeuomórfica (design realista).

## 2. Canais Selecionados (Links Validado)
Abaixo estão os 5 canais selecionados cobrindo os principais gêneros "retrô", com URLs de streaming direto (Icecast/Shoutcast) prontos para integração no player HTML5.

> **⚠️ Nota Técnica Importante:** A maioria dos streams de rádio legados utiliza protocolo **HTTP**. Se hospedar sua aplicação em **HTTPS** (como Vercel/Netlify padrão), os navegadores bloquearão o áudio ("Mixed Content").
> *Solução Sugerida:* Utilize um proxy de áudio ou hospede o MVP em um ambiente HTTP para testes iniciais.

| Canal | Gênero | Nome da Estação | URL do Stream (Direct) | Protocolo |
| :--- | :--- | :--- | :--- | :--- |
| **1** | MPB/Flashback | **Rádio Saudade FM** (Santos/SP) | `https://playerservices.streamtheworld.com/api/livestream-redirect/SAUDADE_FMAAC.aac` | HTTPS (Seguro) |
| **2** | Romântica/Slow | **Só Kakarecos Light** | `http://sokakarecos.ddns.net:9020/light64` | HTTP |
| **3** | Hits 70s/80s | **Rádio Nostalgia FM** | `http://centova2.euroti.com.br:20062/;` | HTTP |
| **4** | Classic Rock | **Classic Rock Florida** | `http://198.58.98.83:8258/stream` | HTTP |
| **5** | Pop/Dance 80s | **181.fm Awesome 80s** | `http://relay.181.fm:8000/` | HTTP |

## 3. Requisitos Funcionais

### 3.1 Player de Áudio
*   **Controles Básicos:** Botão Power (Liga/Desliga o stream, não apenas pausa), Controle de Volume (Knob giratório ou slider horizontal).
*   **Seletor de Canais:** 5 botões físicos simulados (estilo rádio de carro antigo), onde apenas um pode estar pressionado por vez.
*   **State Management:** O player deve lembrar o último volume definido pelo usuário (via `localStorage`).

### 3.2 Interface Visual (UI)
*   **Display:** Um visor LCD simulado (cor âmbar ou verde fósforo) exibindo:
    *   Nome da Estação Atual.
    *   Frequência fictícia (ex: "98.5 MHZ").
    *   Efeito de "chiado" visual ou estático ao trocar de estação (opcional).
*   **Visualizer:** Um medidor VU analógico (ponteiro) que reage à amplitude do áudio em tempo real (usando Web Audio API).

### 3.3 Metadados
*   Exibir "Artist - Song Title" extraído do stream (ICY Metadata) quando disponível. Caso o CORS bloqueie a leitura dos metadados, exibir apenas o nome da estação.

## 4. Requisitos Técnicos

### 4.1 Frontend
*   **Framework:** React ou Vanilla JS (recomendado para leveza).
*   **Elemento de Áudio:** HTML5 `<audio>` tag gerenciada via JavaScript.
*   **Estilização:** CSS3 com foco em sombras (`box-shadow`), gradientes e texturas para criar o efeito de plástico/metal envelhecido.

### 4.2 Tratamento de Erros
*   Se um stream estiver offline, o player deve tentar reconectar por 10 segundos e, se falhar, reproduzir um som de "estática" (ruído branco) e exibir "NO SIGNAL" no display.

### 4.3 Arquitetura de Áudio (Snippet Sugerido)
Para lidar com os diferentes formatos (AAC/MP3), o player deve ser agnóstico:

```javascript
const stations = [
  { id: 1, name: "Saudade FM", url: "https://playerservices.streamtheworld.com/api/livestream-redirect/SAUDADE_FMAAC.aac" },
  { id: 2, name: "Só Kakarecos", url: "http://sokakarecos.ddns.net:9020/light64" },
  // ... outros canais
];

function playStation(url) {
  const audio = new Audio(url);
  audio.crossOrigin = "anonymous"; // Necessário para Visualizers
  // Tratamento para HTTP em ambiente HTTPS deve ser considerado aqui
  audio.play();
  return audio;
}
```

## 5. Critérios de Aceite (Definition of Done)
1.  Os 5 canais tocam áudio continuamente sem cortes por pelo menos 1 minuto.
2.  A troca de canais demora menos de 2 segundos para iniciar o novo áudio.
3.  O controle de volume funciona de 0 a 100%.
4.  O design é responsivo (funciona em Desktop e Mobile, mantendo a estética).

## 6. Riscos e Mitigações
*   **Risco:** Links de rádio morrem ou mudam de IP frequentemente.
*   **Mitigação:** Criar um arquivo JSON externo (config remoto) para a lista de URLs, permitindo atualizar os links sem precisar refazer o deploy do código da aplicação.
*   **Risco:** "Mixed Content" (Stream HTTP em site HTTPS).
*   **Mitigação:** Hospedar o site em HTTP ou configurar um proxy reverso (Nginx) que sirva o stream HTTP através de uma rota HTTPS.

***

### Sugestão de Estética (Design System)
*   **Paleta de Cores:** Madeira escura (Walnut), Cromo prateado, Preto fosco, Laranja Neon (para luzes).
*   **Tipografia:** Fontes digitais estilo anos 80 (ex: "Digital-7" ou "VT323") para o display.
