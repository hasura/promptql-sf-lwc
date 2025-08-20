# PromptQL Playground Lightning Web Components

This directory contains Lightning Web Components (LWC) for integrating PromptQL playground into Salesforce applications.

## Components Overview

### promptQLIframe
An iframe-based component that embeds the existing web playground:
- Embeds the full web playground via iframe
- Secure cross-origin communication
- Fullscreen support
- Loading and error states
- Configurable security sandbox

## Installation and Deployment

1. **Deploy to Salesforce Org**:
   ```bash
   sf project deploy start --source-dir force-app/main/default/lwc

2. **Add to Lightning Pages**:
   - Go to Setup → Lightning App Builder
   - Edit or create a Lightning page
   - Drag the component `promptQLIframe` from the Custom Components section
   - Configure the component properties as below

## Configuration

```xml
// Go to PromptQL project and copy the URL
<property name="url" value="https://acme.ql.app/project/<project-name>" />

// Height of the iframe (e.g., 600px, 50vh)
<property name="height" value="600px" />
```