# 🚀 Como Visualizar a Aplicação

## Opção 1: WEB (Mais Fácil) ⭐ RECOMENDADO

```bash
cd /workspaces/pokemon-mobile
npm run web
```

**O que acontece:**
- ✅ Abre automaticamente no navegador
- ✅ Sem precisar de emulador
- ✅ Hot reload (muda o código e a página atualiza sozinha)
- ✅ Funciona em qualquer browser

**Requisitos:**
- ✅ Expo CLI (já instalado)
- ✅ Navegador web

---

## Opção 2: ANDROID

```bash
npm run android
```

**Requisitos:**
- Android Studio instalado
- Emulador Android configurado
- SDK Android instalado

---

## Opção 3: iOS (Apenas Mac)

```bash
npm run ios
```

**Requisitos:**
- Mac com macOS
- Xcode instalado

---

## Opção 4: Servidor Metro (Manual)

```bash
npm start
```

Depois conecte um dispositivo ou emulador via USB.

---

## 📱 O Que Você Verá

A aplicação terá:

### Home Screen
- Lista de pokémons (vazia se não houver servidor)
- Botão para criar novo pokémon
- Carregamento com spinner

### Details Screen
- Informações do pokémon (nome, tipo, nível)
- Botão "Editar"
- Botão "Deletar"

### Create Screen
- Formulário para criar novo pokémon
- Campos: Nome, Tipo, Nível
- Botão "Criar"

### Edit Screen
- Formulário para editar pokémon
- Campos pré-preenchidos
- Botão "Salvar"

---

## ⚙️ Configurar API Backend

Para ver a aplicação com dados reais, configure o backend:

1. Edite `src/services/api.ts`
2. Altere a URL base:

```typescript
const api = axios.create({
  baseURL: "http://seu-ip:3333", // Mude aqui
});
```

3. Certifique-se de que o servidor está rodando

---

## 🐛 Troubleshooting

### Porta 19006 já em uso
```bash
# Matar processo na porta
lsof -ti:19006 | xargs kill -9
npm run web
```

### Cache corrompido
```bash
npm cache clean --force
rm -rf node_modules
npm install --legacy-peer-deps
npm run web
```

### Metro/Expo não inicia
```bash
npm start -- --reset-cache
```

---

## ✅ Validação Antes de Rodar

```bash
# Verificar erros TypeScript
npm run type-check

# Verificar linting
npm run lint

# Formatar código
npm run format

# Tudo OK? Aí sim...
npm run web
```

---

**Comece agora:**
```bash
npm run web
```
