# QA Bot - Complete Setup Guide

## 📋 Overview

The QA Bot is a full-stack web application that combines document analysis with AI-powered question answering. Users can upload various document formats and ask intelligent questions about their content.

## 🚀 Quick Start (5 minutes)

### Prerequisites
- Node.js 16 or higher
- npm or yarn
- A valid API key from one of these providers:
  - OpenAI (recommended for beginners)
  - Anthropic Claude
  - Groq

### Step 1: Install Dependencies
```bash
cd "c:\Users\Praveen Kumar R.J\Documents\Test leaf\QA_BOT"
npm install --legacy-peer-deps
```

### Step 2: Configure API Key
1. Open `.env` file in your text editor
2. Replace `sk-test` with your actual OpenAI API key:
   ```
   OPENAI_API_KEY=sk-your-actual-key-here
   ```
3. Save the file

### Step 3: Build and Run
```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm run build
npm start
```

### Step 4: Access the Application
Open your browser and visit: **http://localhost:3000**

## 📁 Project Structure

```
QA_BOT/
├── src/
│   ├── types.ts              # TypeScript type definitions
│   ├── model.ts              # LLM provider factory
│   ├── loaders.ts            # Document file loaders
│   ├── chain.ts              # LangChain QA chain
│   └── server.ts             # Express.js server
├── public/
│   └── index.html            # Frontend UI
├── uploads/                  # Temporary uploaded files
├── dist/                     # Compiled JavaScript (generated)
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── .env                      # Environment variables (local)
├── .env.example              # Template for environment
├── README.md                 # Project documentation
└── SETUP_GUIDE.md           # This file
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file with the following variables:

```bash
# Model Provider (openai, anthropic, groq)
MODEL_PROVIDER=openai

# OpenAI Configuration
OPENAI_API_KEY=sk-your-key-here
OPENAI_MODEL=gpt-4o

# Anthropic/Claude Configuration (optional)
ANTHROPIC_API_KEY=sk-ant-your-key-here
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022

# Groq Configuration (optional)
GROQ_API_KEY=gsk-your-key-here
GROQ_MODEL=mixtral-8x7b

# General Settings
TEMPERATURE=0.1
MAX_TOKENS=4096
PORT=3000
```

### Temperature Setting

- **0.1** (Recommended for Q&A): Deterministic, factual answers
- **0.5-0.7**: Balanced creativity and accuracy
- **1.0+**: More creative, varied responses

## 📖 How to Use

### For Users

1. **Open the Application**
   - Visit http://localhost:3000 in your browser

2. **Upload Documents**
   - Click the upload area or drag & drop files
   - Supported formats: PDF, DOCX, CSV, TXT
   - Maximum 10MB per file

3. **Ask a Question**
   - Type your question in the text area
   - Select response type:
     - **Default**: Standard answer
     - **Detailed**: Comprehensive analysis
     - **Concise**: Brief answer
     - **Technical**: Technical perspective

4. **View Results**
   - Get AI-generated answer
   - See which model was used
   - View processing duration
   - Copy answer to clipboard

### For Developers

#### Running Tests
```bash
# Run validation tests
powershell -ExecutionPolicy Bypass -File test.ps1

# Or manually test with curl
curl -X GET http://localhost:3000/health
```

#### Using the API Programmatically

**Example: Query a document**
```javascript
const response = await fetch('http://localhost:3000/search/document', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    question: 'What is the main topic?',
    documentText: 'Document content here...',
    promptType: 'default'
  })
});
const data = await response.json();
console.log(data.output);
```

**Example: Upload and query**
```javascript
const formData = new FormData();
formData.append('files', fileInput.files[0]);
formData.append('question', 'Your question here');
formData.append('promptType', 'detailed');

const response = await fetch('http://localhost:3000/search/upload', {
  method: 'POST',
  body: formData
});
const data = await response.json();
console.log(data.output);
```

## 🔑 Getting API Keys

### OpenAI
1. Visit https://platform.openai.com/account/api-keys
2. Sign up or log in
3. Click "Create new secret key"
4. Copy the key to your `.env` file

### Anthropic
1. Visit https://docs.anthropic.com/
2. Sign up for API access
3. Get your API key from the dashboard
4. Set `MODEL_PROVIDER=anthropic` in `.env`

### Groq
1. Visit https://console.groq.com/
2. Create an account
3. Generate API key
4. Set `MODEL_PROVIDER=groq` in `.env`

## 🛠️ Building for Production

### 1. Build Optimized JavaScript
```bash
npm run build
```

### 2. Set Environment to Production
```bash
# Windows
$env:NODE_ENV = "production"

# Or in .env
NODE_ENV=production
```

### 3. Start Server
```bash
npm start
```

### 4. Verify Health
```bash
curl http://localhost:3000/health
```

## 🧪 Testing

### Unit/Integration Tests

Test endpoints with provided test script:
```bash
powershell -ExecutionPolicy Bypass -File test.ps1
```

Expected output:
```
✓ Test 1: Health Check - PASSED
✓ Test 2: Frontend HTML - PASSED
✓ Test 3: Validation - Missing Question - PASSED
✓ Test 4: Validation - No Document - PASSED
========================================
Passed: 4
Failed: 0
========================================
```

### Manual Testing Checklist

- [ ] Health endpoint returns 200
- [ ] Frontend HTML loads without errors
- [ ] File upload accepts PDF, DOCX, CSV, TXT
- [ ] File upload rejects .exe, .zip, etc.
- [ ] File upload rejects files > 10MB
- [ ] Question validation works (empty questions rejected)
- [ ] Different prompt types return different responses
- [ ] Copy button works
- [ ] Error messages display clearly
- [ ] Loading indicator shows during processing

## 🐛 Troubleshooting

### "Cannot find module" Error
```bash
# Reinstall dependencies
rm -r node_modules package-lock.json
npm install --legacy-peer-deps
```

### "API key is invalid" Error
1. Verify API key in `.env` file
2. Check key is not expired
3. Confirm correct model provider is set
4. Test key on provider's website

### Server Won't Start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Use different port
PORT=3001 npm start
```

### TypeScript Compilation Error
```bash
# Clear and rebuild
rm -r dist
npm run build
```

### Frontend Not Loading
1. Verify `public/index.html` exists
2. Check server logs for errors
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try incognito/private window

## 📊 Performance Tips

1. **Use Concise responses** for faster processing
2. **Split large documents** into smaller parts
3. **Increase temperature slightly** (0.2-0.3) if responses are too repetitive
4. **Use local models** (with Groq) for faster responses
5. **Cache frequently asked questions** in your frontend

## 🔒 Security Best Practices

1. **Never commit `.env` file** to version control
2. **Use environment-specific keys** (dev/prod)
3. **Rotate API keys regularly**
4. **Validate file uploads** (already implemented)
5. **Use HTTPS in production**
6. **Implement rate limiting** for production
7. **Add authentication** if needed

## 📚 Learning Resources

- [LangChain JS Documentation](https://js.langchain.com/)
- [Express.js Guide](https://expressjs.com/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [OpenAI API Docs](https://platform.openai.com/docs/)
- [Anthropic Claude Docs](https://docs.anthropic.com/)
- [Groq API Docs](https://console.groq.com/docs)

## 🚀 Deployment

### Deploy to Heroku
```bash
# Install Heroku CLI
# https://devcenter.heroku.com/articles/heroku-cli

heroku login
heroku create your-app-name
git push heroku main
heroku config:set OPENAI_API_KEY=sk-your-key
heroku open
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

vercel
# Follow prompts
```

### Deploy to Docker
```bash
# Build Docker image
docker build -t qa-bot .

# Run container
docker run -p 3000:3000 -e OPENAI_API_KEY=sk-your-key qa-bot
```

## 📞 Support & FAQ

**Q: Can I use this offline?**
A: No, you need internet connection for LLM API calls.

**Q: What file formats are supported?**
A: PDF, DOCX, CSV, and TXT files up to 10MB each.

**Q: How long do questions take to answer?**
A: Typically 2-10 seconds depending on document size and model.

**Q: Can I process multiple documents at once?**
A: Yes, upload multiple files in one request.

**Q: Is my data stored?**
A: No, files are deleted after processing. Only check your LLM provider's data retention policy.

**Q: Can I host this privately?**
A: Yes, deploy to your own server or cloud provider (AWS, GCP, Azure, etc.).

## 📝 License

MIT License - Feel free to use and modify for your needs.

---

**Last Updated:** June 2026
**Version:** 1.0.0
