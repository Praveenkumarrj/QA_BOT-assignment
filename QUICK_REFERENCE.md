# QA Bot - Quick Reference Guide

## 🚀 Quick Start (Copy-Paste Ready)

### Step 1: Install
```bash
cd "c:\Users\Praveen Kumar R.J\Documents\Test leaf\QA_BOT"
npm install --legacy-peer-deps
```

### Step 2: Configure
Edit `.env` file, replace `sk-test` with your OpenAI API key:
```
OPENAI_API_KEY=sk-your-actual-key-here
```

### Step 3: Run
```bash
npm run dev
```

### Step 4: Access
Open browser to: **http://localhost:3000**

---

## 📋 Usage Examples

### Example 1: Upload a PDF and Ask a Question
1. Click upload area or drag & drop a PDF
2. Type question: "What are the main topics?"
3. Select response type: "Default"
4. Click "Submit"
5. Get AI-generated answer

### Example 2: Upload Multiple Files
1. Select 2-3 files at once (drag & drop all)
2. Type question: "Compare these documents"
3. Select response type: "Detailed"
4. Submit and get comparative analysis

### Example 3: Get Concise Answer
1. Upload document
2. Ask: "Summarize this in 3 points"
3. Select response type: "Concise"
4. Copy answer to clipboard

---

## 💻 API Usage

### Health Check
```bash
curl http://localhost:3000/health
```

### Query Document (JSON)
```bash
curl -X POST http://localhost:3000/search/document \
  -H "Content-Type: application/json" \
  -d '{
    "question": "What is this about?",
    "documentText": "Your document content here",
    "promptType": "default"
  }'
```

### Upload & Query (Multipart)
```bash
curl -X POST http://localhost:3000/search/upload \
  -F "files=@document.pdf" \
  -F "question=What is the main topic?" \
  -F "promptType=detailed"
```

---

## ⚙️ Configuration Reference

### Environment Variables
```bash
# Model Provider (pick one)
MODEL_PROVIDER=openai              # Default
MODEL_PROVIDER=anthropic           # Claude
MODEL_PROVIDER=groq                # Groq

# OpenAI
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o

# Anthropic
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-3-5-sonnet-20241022

# Groq
GROQ_API_KEY=gsk-...
GROQ_MODEL=mixtral-8x7b

# Settings
TEMPERATURE=0.1      # 0=deterministic, 2=creative
MAX_TOKENS=4096
PORT=3000
```

### Response Types
| Type | Use For | Character |
|------|---------|-----------|
| Default | General questions | 📝 Standard |
| Detailed | Deep analysis | 🔍 Comprehensive |
| Concise | Quick summaries | ⚡ Brief |
| Technical | Tech explanations | 🔧 Technical |

---

## 📂 File Support

### Supported Formats
- ✅ PDF (.pdf)
- ✅ Word (.docx)
- ✅ Excel (.csv)
- ✅ Text (.txt)

### Constraints
- Max 10MB per file
- Max 10 files per upload
- Total payload: 50MB

---

## 🐛 Troubleshooting

### "API Key Error"
```
✓ Check .env file has correct key
✓ Verify API key is not expired
✓ Test key on provider's website
✓ Restart server after changing .env
```

### "Server Won't Start"
```
✓ Check Node.js version: npm --version
✓ Port 3000 in use? Change PORT in .env
✓ Clear cache: rm -r dist && npm run build
✓ Reinstall: rm -r node_modules && npm install --legacy-peer-deps
```

### "File Upload Failed"
```
✓ Check file format (only PDF, DOCX, CSV, TXT)
✓ Check file size (max 10MB)
✓ Check free disk space
✓ Try smaller file first
```

### "Slow Responses"
```
✓ Try "Concise" response type
✓ Use smaller documents
✓ Try different LLM provider (Groq is fastest)
✓ Check internet connection
```

---

## 🔑 Getting API Keys

### OpenAI
1. Go to https://platform.openai.com/account/api-keys
2. Sign up or log in
3. Create new secret key
4. Paste in .env as OPENAI_API_KEY

### Anthropic
1. Go to https://docs.anthropic.com/
2. Get API access
3. Copy key to .env as ANTHROPIC_API_KEY
4. Set MODEL_PROVIDER=anthropic

### Groq
1. Go to https://console.groq.com/
2. Create account
3. Generate API key
4. Paste in .env as GROQ_API_KEY
5. Set MODEL_PROVIDER=groq

---

## 🧪 Testing

### Run Tests
```bash
powershell -ExecutionPolicy Bypass -File test.ps1
```

### Expected Output
```
✓ Test 1: Health Check - PASSED
✓ Test 2: Frontend HTML - PASSED
✓ Test 3: Validation - Missing Question - PASSED
✓ Test 4: Validation - No Document - PASSED

Passed: 4
Failed: 0
```

---

## 📊 File Locations

| Purpose | Location |
|---------|----------|
| Config | `.env` |
| Frontend | `public/index.html` |
| Backend | `src/server.ts` |
| Types | `src/types.ts` |
| Models | `src/model.ts` |
| Loaders | `src/loaders.ts` |
| Chain | `src/chain.ts` |
| Compiled | `dist/` |
| Tests | `test.ps1`, `test.sh` |

---

## 💾 File Size Reference

| File | Size | Purpose |
|------|------|---------|
| package.json | 1 KB | Dependencies |
| src/server.ts | 8 KB | Main application |
| src/model.ts | 3 KB | LLM integration |
| src/chain.ts | 3 KB | QA logic |
| public/index.html | 19 KB | Frontend UI |
| node_modules | ~500 MB | Dependencies |
| dist | ~50 KB | Compiled code |

---

## 🚀 Common Commands

```bash
# Start development (auto-reload)
npm run dev

# Build for production
npm run build

# Run production
npm start

# Type checking
npm run typecheck

# Run tests
powershell -ExecutionPolicy Bypass -File test.ps1

# View server logs
npm run dev 2>&1 | tee server.log
```

---

## 🎯 Best Practices

### For Best Results
1. **Use clear questions:** "What is this document about?"
2. **Set temperature:** Keep at 0.1 for Q&A (deterministic)
3. **Use prompt types:** Choose "Concise" for speed
4. **Smaller documents:** Better for accuracy
5. **Clear requests:** "Summarize" vs "Analyze"

### For Production
1. **Use .env.example:** Never commit .env
2. **Set TEMPERATURE=0.1:** For consistent answers
3. **Add rate limiting:** In production
4. **Use HTTPS:** Always in production
5. **Monitor logs:** Track errors

---

## 🔗 Useful Links

- [OpenAI API Keys](https://platform.openai.com/account/api-keys)
- [Anthropic Docs](https://docs.anthropic.com/)
- [Groq Console](https://console.groq.com/)
- [LangChain JS](https://js.langchain.com/)
- [Express Docs](https://expressjs.com/)

---

## 📞 Support

### Check These First
1. ✓ Verify .env file has API key
2. ✓ Check Node.js installation
3. ✓ Restart server
4. ✓ Clear browser cache
5. ✓ Check console logs

### Error Messages
| Error | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install --legacy-peer-deps` |
| "API key invalid" | Update OPENAI_API_KEY in .env |
| "Port already in use" | Change PORT in .env |
| "File too large" | Use file < 10MB |
| "Unsupported format" | Use PDF, DOCX, CSV, or TXT |

---

## ✅ Checklist

Before going live:
- [ ] Add real API key to .env
- [ ] Test with sample document
- [ ] Verify responses are correct
- [ ] Check error handling
- [ ] Test with different file types
- [ ] Test all prompt types
- [ ] Check browser compatibility
- [ ] Test on mobile device

---

## 🎓 Learning Path

1. **Day 1:** Setup and run application
2. **Day 2:** Understand project structure
3. **Day 3:** Explore API endpoints
4. **Day 4:** Modify prompt templates
5. **Day 5:** Add new features
6. **Day 6:** Deploy to cloud
7. **Day 7:** Optimize and scale

---

**Version:** 1.0.0  
**Last Updated:** June 2026  
**Status:** Ready to Use ✅

For detailed info, see: README.md, SETUP_GUIDE.md, IMPLEMENTATION_SUMMARY.md
