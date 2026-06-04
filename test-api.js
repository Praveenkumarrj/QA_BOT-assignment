const fs = require('fs');

async function testAPI() {
  // Read test document
  const documentText = fs.readFileSync('./test-document.txt', 'utf-8');

  // Test 1: Health endpoint
  console.log('\n=== Test 1: Health Endpoint ===');
  try {
    const healthResponse = await fetch('http://localhost:3000/health');
    const healthData = await healthResponse.json();
    console.log('Status:', healthResponse.status);
    console.log('Response:', JSON.stringify(healthData, null, 2));
  } catch (err) {
    console.error('Error:', err.message);
  }

  // Test 2: Search/document endpoint
  console.log('\n=== Test 2: Search/Document Endpoint ===');
  try {
    const searchResponse = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question: 'How many planets are in the Solar System and which one is the largest?',
        documentText: documentText,
        promptType: 'default',
      }),
    });
    const searchData = await searchResponse.json();
    console.log('Status:', searchResponse.status);
    console.log('Question: How many planets are in the Solar System and which one is the largest?');
    console.log('Response Type: default');
    console.log('Answer:', searchData.output);
    console.log('Model:', searchData.model);
    console.log('Provider:', searchData.provider);
    console.log('Duration:', searchData.duration, 'ms');
  } catch (err) {
    console.error('Error:', err.message);
  }

  // Test 3: Search/document with detailed response
  console.log('\n=== Test 3: Search/Document - Detailed Response ===');
  try {
    const searchResponse = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question: 'What are the terrestrial planets?',
        documentText: documentText,
        promptType: 'detailed',
      }),
    });
    const searchData = await searchResponse.json();
    console.log('Status:', searchResponse.status);
    console.log('Question: What are the terrestrial planets?');
    console.log('Response Type: detailed');
    console.log('Answer:', searchData.output);
    console.log('Duration:', searchData.duration, 'ms');
  } catch (err) {
    console.error('Error:', err.message);
  }

  // Test 4: Search/document with concise response
  console.log('\n=== Test 4: Search/Document - Concise Response ===');
  try {
    const searchResponse = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question: 'What is the Solar System?',
        documentText: documentText,
        promptType: 'concise',
      }),
    });
    const searchData = await searchResponse.json();
    console.log('Status:', searchResponse.status);
    console.log('Question: What is the Solar System?');
    console.log('Response Type: concise');
    console.log('Answer:', searchData.output);
    console.log('Duration:', searchData.duration, 'ms');
  } catch (err) {
    console.error('Error:', err.message);
  }

  // Test 5: Validation error - missing question
  console.log('\n=== Test 5: Validation Error - Missing Question ===');
  try {
    const searchResponse = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        documentText: documentText,
        promptType: 'default',
      }),
    });
    const searchData = await searchResponse.json();
    console.log('Status:', searchResponse.status);
    console.log('Error:', searchData.error);
    console.log('Details:', searchData.details);
  } catch (err) {
    console.error('Error:', err.message);
  }

  // Test 6: Validation error - no document
  console.log('\n=== Test 6: Validation Error - No Document ===');
  try {
    const searchResponse = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        question: 'What is this about?',
        promptType: 'default',
      }),
    });
    const searchData = await searchResponse.json();
    console.log('Status:', searchResponse.status);
    console.log('Error:', searchData.error);
    console.log('Details:', searchData.details);
  } catch (err) {
    console.error('Error:', err.message);
  }

  console.log('\n=== All Tests Completed ===');
}

testAPI();
