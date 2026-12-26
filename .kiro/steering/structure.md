# Project Structure

## Directory Layout

```
.
├── src/                    # Source code
│   └── index.ts           # Main construct implementation
├── test/                   # Vitest tests
│   ├── index.test.ts      # Template assertions for the construct
│   └── tsconfig.json      # Type-check config for tests (generated)
├── .projen/               # Projen metadata (generated)
├── .github/               # GitHub workflows and configuration
├── .kiro/                 # Kiro AI assistant configuration
│   └── steering/          # AI steering documents
├── .vscode/               # VS Code settings (generated)
├── .projenrc.ts           # Projen configuration (source of truth)
├── package.json           # Package metadata (generated)
├── biome.jsonc            # Biome configuration (generated)
├── tsconfig.json          # TypeScript configuration (generated)
├── pnpm-workspace.yaml    # pnpm settings (generated)
├── mise.toml              # Node.js version for local development (generated)
├── vitest.config.ts       # Vitest configuration (generated)
├── API.md                 # API documentation (generated)
└── README.md              # Project documentation
```

## Source Organization

### `src/index.ts`

The main entry point containing:

- **Interface**: `CodebuildHostedGitHubActionsRunnerProps` - Configuration properties for the construct
- **Class**: `CodebuildHostedGitHubActionsRunner` - The main CDK construct

## Architecture Patterns

### CDK Construct Pattern

- Extends `Construct` from the `constructs` library
- Accepts props interface for configuration
- Exposes public readonly properties (e.g., `project`)
- Uses composition to create AWS resources

### Resource Naming

- Default project names follow pattern: `${repositoryOwner}-${repositoryName}`
- Allow optional override via `codeBuildProjectName` prop

### Conditional Resource Creation

- GitHub source credentials are only created when `tokenSecretArn` is provided
- Supports both public and private repository scenarios

## Generated Files

**DO NOT manually edit these files** - they are managed by Projen:

- `package.json`
- `tsconfig.json`, `test/tsconfig.json`
- `pnpm-workspace.yaml`, `mise.toml`, `vitest.config.ts`
- `biome.jsonc`
- `.projen/**`
- `.github/workflows/**`
- API.md

To modify these, edit `.projenrc.ts` and run `pnpm exec projen`.

## Import Conventions

- Use named imports from `aws-cdk-lib` submodules (e.g., `aws_codebuild`, `aws_secretsmanager`)
- Import `Construct` from `constructs` package
- Keep imports organized and minimal
