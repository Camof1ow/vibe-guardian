# Contributing to Vibe-Guardian

Thank you for your interest in contributing to Vibe-Guardian!

## Ways to Contribute

### 🐛 Report Bugs
- Open an issue with a clear description
- Include steps to reproduce
- Add code samples if possible

### 💡 Suggest Features
- Open an issue with the "enhancement" label
- Describe the feature and why it's useful

### 🔧 Submit Pull Requests
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Adding New Vulnerability Patterns

To add a new vulnerability detection pattern:

1. Add the pattern to `SKILL.md` under the appropriate category
2. Add a test case in `examples/` folder
3. Update the expected detection in the examples

### Pattern Format

```markdown
### [Vulnerability Name]

**Pattern:** Description of the pattern to detect

**Example (Vulnerable):**
```language
// vulnerable code
```

**Example (Secure):**
```language
// secure code
```

**Fix:** How to fix it
```

## Code Style

- Use clear, descriptive names
- Add comments for complex logic
- Follow existing patterns

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make AI-generated code more secure! 🛡️
