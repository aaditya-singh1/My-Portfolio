# Aaditya Singh — Portfolio

Personal portfolio for Aaditya Singh, a final-year Computer Science and Engineering student interested in data analytics and practical software projects.

**Live site:** https://aaditya-singh1.github.io/My-Portfolio/

## Featured projects

- [StudyMate — AI Study Assistant](https://github.com/aaditya-singh1/ai-study-assistant)
- [Customer Behaviour Analysis](https://github.com/aaditya-singh1/Customer-Behaviour-Analysis)
- [Data Storytelling & Statistical Validation](https://github.com/aaditya-singh1/Data-Storytelling-and-Statistical-Validation)

## Run locally

```bash
npm ci
npm run dev
```

## Publish to GitHub Pages

GitHub Pages serves the static export from the repository root. Build with the project Pages path, then copy the generated files to the root:

```bash
GITHUB_ACTIONS=true npm run build
cp -R out/. .
```

Commit the updated root export and source files to `main`. The `Aaditya.jpg` and `Resume.pdf` files are retained in the repository.
