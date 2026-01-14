# Langfuse UI Federation

Federated UI integration for Langfuse using React + Rspack + Module Federation.

## Installation

```bash
# Clone with submodules
git clone --recurse-submodules <your-repo-url>

# Or initialize submodules after clone
git submodule update --init --recursive

# Install dependencies
pnpm install

# Install Langfuse web dependencies
cd vendor/langfuse/web && pnpm install && cd ../../..
```

## Development

```bash
# Start all services (host, remote, BFF)
pnpm dev

# Or start individually
pnpm --filter host dev
pnpm --filter langfuse-remote dev
pnpm --filter bff-server dev
```

## Production Build

```bash
# Build all packages
pnpm build

# Start production servers
pnpm start
```

## Upgrading Langfuse

```bash
# Update to latest Langfuse
pnpm update-langfuse

# Or manually
git submodule update --remote vendor/langfuse

# Reinstall dependencies if needed
cd vendor/langfuse/web && pnpm install
```