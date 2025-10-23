# Harness Additional Info Plugin

A custom Backstage plugin for Harness IDP that renders object metadata as expandable, user-friendly cards. This plugin solves the issue where `additionalInfoCard` shows "[object Object]" by providing a structured view of nested metadata.

## Features

- 🔍 **Object Rendering**: Properly displays nested object metadata instead of "[object Object]"
- 🎛️ **Configurable Path**: Target specific metadata paths (e.g., `metadata.sonarqube`)
- 📊 **Structured Display**: Uses accordions for nested objects and chips for arrays
- 🎨 **Backstage UI**: Seamlessly integrates with Backstage design system
- ⚙️ **Customizable**: Configure title, max nesting levels, and metadata paths

## Installation

### Step 1: Build the Plugin

```bash
# Install dependencies
npm install

# Build the plugin
npm run build
```

### Step 2: Upload to Harness IDP

1. Create a ZIP file containing the plugin:
```bash
zip -r harness-additional-info-plugin.zip . -x "node_modules/*" ".git/*"
```

2. Upload the ZIP to your Harness IDP plugins directory

### Step 3: Add to Entity Page

In your entity YAML, add the plugin card to your layout:

```yaml
# In your software catalog entity
apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: my-service
  sonarqube:
    scans: 2
    quality_gate: "passed"
    coverage: 85.4
    bugs: 0
    vulnerabilities: 1
    code_smells: 12
    duplicated_lines: 245
spec:
  type: service
  lifecycle: production
  owner: team-backend
```

Add to your entity page layout:

```typescript
// In your Backstage app configuration
<Grid item md={6}>
  <HarnessAdditionalInfoCard 
    metadataPath="sonarqube"
    title="SonarQube Metrics"
    maxLevel={2}
  />
</Grid>
```

## Configuration Options

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `metadataPath` | string | undefined | Specific metadata path to render (e.g., "sonarqube", "customData.metrics") |
| `title` | string | "Additional Information" | Card title |
| `maxLevel` | number | 3 | Maximum nesting level for objects |

## Example Usage

### Basic Usage (All Metadata)
```typescript
<HarnessAdditionalInfoCard />
```

### Specific Metadata Path
```typescript
<HarnessAdditionalInfoCard 
  metadataPath="sonarqube"
  title="Code Quality Metrics"
/>
```

### Custom Configuration
```typescript
<HarnessAdditionalInfoCard 
  metadataPath="customData.deployments"
  title="Deployment History"
  maxLevel={2}
/>
```

## Data Structure Support

The plugin handles various data types:

- **Objects**: Rendered as expandable accordions
- **Arrays**: Displayed as chips
- **Primitives**: Shown as key-value pairs
- **Nested Objects**: Recursively rendered up to `maxLevel`

### Example Metadata Structure

```yaml
metadata:
  sonarqube:
    scans: 2
    quality_gate: "passed"
    metrics:
      coverage: 85.4
      bugs: 0
      vulnerabilities: 1
    tags: ["backend", "critical", "monitored"]
  deployment:
    environments: ["dev", "staging", "prod"]
    last_deploy: "2024-01-15T10:30:00Z"
    configs:
      replicas: 3
      resources:
        cpu: "500m"
        memory: "1Gi"
```

This structure will be rendered as:
- SonarQube section with expandable metrics
- Deployment section with environment chips
- Nested configuration objects

## Development

### Local Development
```bash
# Watch mode for development
npm run dev

# Clean build artifacts
npm run clean

# Build for production
npm run build
```

### File Structure
```
src/
├── components/
│   └── HarnessAdditionalInfoCard.tsx  # Main card component
├── plugin.ts                          # Plugin definition
└── index.ts                          # Exports
```

## Troubleshooting

### Common Issues

1. **"[object Object]" still showing**: Ensure you're using `HarnessAdditionalInfoCard` instead of the default `additionalInfoCard`

2. **No data displayed**: Check that your metadata path is correct and the entity has the expected data structure

3. **Plugin not loading**: Verify the plugin is properly uploaded and the ZIP contains all necessary files

### Debug Tips

- Use browser DevTools to inspect the entity object structure
- Check console for any import/dependency errors
- Verify the `metadataPath` matches your actual metadata structure

## Contributing

1. Make changes to the source code
2. Test locally with `npm run build`
3. Create a new ZIP file for deployment
4. Upload to your Harness IDP instance

## License

Internal use for Harness IDP implementations.