# CI/CD Integration Guide for Vibe-Guardian

> Integrate security scanning into your continuous integration pipeline.

---

## Overview

Vibe-Guardian can be integrated into CI/CD pipelines to automatically scan code for security vulnerabilities before deployment.

---

## GitHub Actions

### Basic Integration

Create `.github/workflows/security-scan.yml`:

```yaml
name: Security Scan

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main]

jobs:
  security-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Run Security Scan
        run: |
          echo "🛡️ Running Vibe-Guardian Security Scan..."
          # Add your scan command here
          # For Claude Code CLI integration:
          # claude-code /vibe-guardian --full --format json > security-report.json

      - name: Check Security Threshold
        run: |
          # Fail if critical issues found
          if grep -q '"critical": [1-9]' security-report.json; then
            echo "❌ Critical security issues found!"
            exit 1
          fi
          echo "✅ No critical security issues found"

      - name: Upload Security Report
        uses: actions/upload-artifact@v4
        with:
          name: security-report
          path: security-report.json
```

### Advanced Integration with PR Comments

```yaml
name: Security Scan with PR Comment

on:
  pull_request:
    branches: [main]

jobs:
  security-scan:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Run Security Scan
        id: scan
        run: |
          # Run scan and capture output
          echo "scan_output<<EOF" >> $GITHUB_OUTPUT
          # claude-code /vibe-guardian --full >> $GITHUB_OUTPUT
          echo "EOF" >> $GITHUB_OUTPUT

      - name: Comment on PR
        uses: actions/github-script@v7
        with:
          script: |
            const output = `${{ steps.scan.outputs.scan_output }}`;
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: `## 🛡️ Vibe-Guardian Security Report\n\n\`\`\`\n${output}\n\`\`\``
            });
```

---

## GitLab CI

Create `.gitlab-ci.yml`:

```yaml
stages:
  - security

security-scan:
  stage: security
  image: node:20
  script:
    - echo "🛡️ Running Vibe-Guardian Security Scan..."
    # claude-code /vibe-guardian --full --format json > security-report.json
    - |
      if grep -q '"critical": [1-9]' security-report.json; then
        echo "❌ Critical security issues found!"
        exit 1
      fi
  artifacts:
    reports:
      dotenv: security-report.json
    expire_in: 1 week
  only:
    - merge_requests
    - main
```

---

## Jenkins

Create `Jenkinsfile`:

```groovy
pipeline {
    agent any

    stages {
        stage('Security Scan') {
            steps {
                sh '''
                    echo "🛡️ Running Vibe-Guardian Security Scan..."
                    # claude-code /vibe-guardian --full --format json > security-report.json
                '''
            }
            post {
                failure {
                    archiveArtifacts artifacts: 'security-report.json', fingerprint: true
                    echo "❌ Security scan found critical issues!"
                }
                success {
                    archiveArtifacts artifacts: 'security-report.json', fingerprint: true
                    echo "✅ Security scan passed"
                }
            }
        }
    }
}
```

---

## CircleCI

Create `.circleci/config.yml`:

```yaml
version: 2.1

jobs:
  security-scan:
    docker:
      - image: cimg/node:20.0
    steps:
      - checkout
      - run:
          name: Run Security Scan
          command: |
            echo "🛡️ Running Vibe-Guardian Security Scan..."
            # claude-code /vibe-guardian --full --format json > security-report.json
      - store_artifacts:
          path: security-report.json
      - run:
          name: Check Threshold
          command: |
            if grep -q '"critical": [1-9]' security-report.json; then
              echo "❌ Critical security issues found!"
              exit 1
            fi

workflows:
  version: 2
  security:
    jobs:
      - security-scan
```

---

## Pre-commit Hook

Create `.git/hooks/pre-commit`:

```bash
#!/bin/bash

echo "🛡️ Running Vibe-Guardian Security Scan..."

# Run security scan on staged files
STAGED_FILES=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(ts|js|tsx|jsx)$')

if [ -z "$STAGED_FILES" ]; then
    echo "No JavaScript/TypeScript files to scan."
    exit 0
fi

# Scan staged files
for FILE in $STAGED_FILES; do
    echo "Scanning $FILE..."
    # claude-code /vibe-guardian "$FILE"
done

echo "✅ Security scan complete"
```

Make executable:
```bash
chmod +x .git/hooks/pre-commit
```

---

## Scan Configuration

### Threshold Configuration

Create `vibe-guardian.config.json`:

```json
{
  "thresholds": {
    "critical": 0,
    "warning": 5,
    "info": -1
  },
  "failOn": ["critical"],
  "output": {
    "format": "json",
    "file": "security-report.json"
  },
  "exclude": [
    "node_modules/**",
    "dist/**",
    "**/*.test.ts"
  ]
}
```

### Output Formats

| Format | Flag | Use Case |
|--------|------|----------|
| JSON | `--format json` | CI/CD parsing |
| Markdown | `--format markdown` | PR comments |
| HTML | `--format html` | Reports |
| Console | (default) | Local development |

---

## Best Practices

### 1. Scan Frequency
- **Every PR**: Full scan before merge
- **Main branch**: Full scan on every push
- **Scheduled**: Weekly full project scan

### 2. Failure Thresholds
```yaml
# Recommended thresholds
critical: 0     # Fail on any critical
warning: 10     # Allow up to 10 warnings
info: -1        # No limit on info
```

### 3. Scan Scope
```bash
# Full project
/vibe-guardian --full

# Specific directories
/vibe-guardian src/api src/auth

# Exclude patterns
/vibe-guardian --full --exclude "node_modules" --exclude "*.test.ts"
```

### 4. Artifact Retention
- Keep security reports for 30+ days
- Include reports in release notes
- Track security score trends over time

---

## Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| Scan timeout | Increase CI timeout, scan smaller chunks |
| False positives | Add to exclude list, update rules |
| Permission denied | Check file permissions, use correct user |
| Missing dependencies | Install Claude Code in CI environment |

### Debug Mode

```bash
/vibe-guardian --full --verbose --debug
```

---

*Vibe-Guardian CI/CD Integration Guide v1.0*
