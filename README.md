# Pokemon Mobile App

Aplicação móvel desenvolvida com React Native para gerenciar uma pokedex.

## Estrutura do Projeto

```
src/
├── components/         # Componentes reutilizáveis
│   ├── AppBar.tsx
│   └── PokemonCard.tsx
├── screens/            # Telas da aplicação
│   ├── HomeScreen.tsx
│   ├── DetailsScreen.tsx
│   ├── CreateScreen.tsx
│   └── EditScreen.tsx
├── services/           # Serviços API
│   ├── api.ts
│   └── pokemonService.ts
├── interfaces/         # Tipos TypeScript
│   └── Pokemon.ts
├── config/            # Configurações
│   └── theme.ts
├── types/             # Tipos gerais
│   └── navigation.ts
├── utils/             # Funções utilitárias
│   └── formatters.ts
└── routes/            # Navegação
    └── index.tsx
```

## Funcionalidades

- ✅ Listar todos os pokémons
- ✅ Visualizar detalhes de um pokémon
- ✅ Criar novo pokémon
- ✅ Editar pokémon existente
- ✅ Deletar pokémon
- ✅ Navegação entre telas

## Instalação

```bash
npm install --legacy-peer-deps
```

## Scripts Disponíveis

```bash
# Desenvolvimento Android
npm run android

# Desenvolvimento iOS
npm run ios

# Desenvolvimento Web (Expo)
npm run web

# Iniciar servidor Metro
npm start

# Testes
npm test
```

## Dependências Principais

- **React Native**: Framework para desenvolvimento mobile
- **React Navigation**: Navegação entre telas
- **Axios**: Cliente HTTP para API
- **TypeScript**: Tipagem estática

## Configuração da API

A aplicação está configurada para conectar a um servidor backend na URL:
```
http://localhost:3333
```

Para alterar, edite `src/services/api.ts`

## Contribuindo

Faça um fork do projeto e crie uma branch para sua feature:

```bash
git checkout -b feature/MinhaFeature
git commit -m 'Adicionar MinhaFeature'
git push origin feature/MinhaFeature
```

## Licença

ISC
