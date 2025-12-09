# Guia de Desenvolvimento

## Estrutura do Projeto

Este projeto segue uma arquitetura bem organizada em camadas:

### 📁 Diretórios

- **`components/`** - Componentes reutilizáveis da UI
- **`screens/`** - Telas da aplicação
- **`services/`** - Comunicação com API (axios)
- **`interfaces/`** - Definições de tipos TypeScript
- **`config/`** - Configurações globais (tema, etc)
- **`types/`** - Tipos adicionais (navegação, API)
- **`utils/`** - Funções utilitárias
- **`routes/`** - Configuração de navegação
- **`hooks/`** - Hooks customizados
- **`__tests__/`** - Testes unitários

## Padrões de Código

### Componentes

```typescript
import { View, Text, StyleSheet } from "react-native";

interface ComponentProps {
  title: string;
}

export default function Component({ title }: ComponentProps) {
  return (
    <View style={styles.container}>
      <Text>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
```

### Serviços

Sempre use tipos nas funções:

```typescript
import api from "./api";

export async function fetchData(): Promise<DataType> {
  const response = await api.get("/endpoint");
  return response.data;
}
```

### Telas

Use `NativeStackScreenProps` para tipagem de props:

```typescript
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../types/navigation";

type ScreenProps = NativeStackScreenProps<RootStackParamList, "Home">;

export default function Screen({ navigation, route }: ScreenProps) {
  // ...
}
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm start

# Executar no Android
npm run android

# Executar no iOS
npm run ios

# Executar na Web
npm run web

# Testes
npm test

# Linting
npm run lint

# Formatação de código
npm run format

# Verificar tipos
npm run type-check
```

## Configuração da API

Edite `src/services/api.ts` para configurar a URL base:

```typescript
const api = axios.create({
  baseURL: "http://seu-backend:3333",
});
```

## Boas Práticas

1. ✅ Sempre use TypeScript com tipos explícitos
2. ✅ Organize imports em: React, Third-party, Local
3. ✅ Use nomes descritivos para variáveis e funções
4. ✅ Adicione comentários para lógica complexa
5. ✅ Trate erros adequadamente com try-catch
6. ✅ Use o linter antes de fazer commit
7. ✅ Escreva testes para funções utilitárias

## Git Workflow

```bash
# Criar feature branch
git checkout -b feature/nome-feature

# Fazer commits descritivos
git commit -m "feat: adicionar nova funcionalidade"

# Push e criar pull request
git push origin feature/nome-feature
```

## Troubleshooting

### Erro de módulos não encontrados
```bash
# Limpar cache
npm cache clean --force
rm -rf node_modules package-lock.json

# Reinstalar
npm install --legacy-peer-deps
```

### Erro de tipos TypeScript
```bash
npm run type-check
```

### Erro de linting
```bash
npm run format  # Corrigir automaticamente
npm run lint    # Verificar erros
```

## Recursos

- [React Native Docs](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [Axios](https://axios-http.com/)
- [TypeScript](https://www.typescriptlang.org/)
