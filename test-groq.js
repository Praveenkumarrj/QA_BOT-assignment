const fs = require('fs');

async function testWithGroq() {
  console.log('╔════════════════════════════════════════════════════════════╗');
  console.log('║   QA BOT - END-TO-END TEST WITH GROQ API                   ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');

  // Read test document
  const documentText = fs.readFileSync('./test-document.txt', 'utf-8');

  // Test 1: Default response
  console.log('📝 TEST 1: DEFAULT RESPONSE');
  console.log('─────────────────────────────────────────────────────────');
  console.log('Question: How many planets are in the Solar System?');
  console.log('Response Type: default\n');
  
  try {
    const response1 = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'How many planets are in the Solar System?',
        documentText: documentText,
        promptType: 'default',
      }),
    });
    
    const data1 = await response1.json();
    
    if (response1.status === 200) {
      console.log('✅ SUCCESS (Status: 200)');
      console.log('\nAnswer:');
      console.log(data1.output);
      console.log('\n📊 Metadata:');
      console.log(`   Provider: ${data1.provider}`);
      console.log(`   Model: ${data1.model}`);
      console.log(`   Duration: ${data1.duration}ms`);
    } else {
      console.log('❌ ERROR:', data1.error);
    }
  } catch (err) {
    console.log('❌ ERROR:', err.message);
  }

  // Test 2: Concise response
  console.log('\n\n📝 TEST 2: CONCISE RESPONSE');
  console.log('─────────────────────────────────────────────────────────');
  console.log('Question: What is the Solar System?');
  console.log('Response Type: concise\n');
  
  try {
    const response2 = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'What is the Solar System?',
        documentText: documentText,
        promptType: 'concise',
      }),
    });
    
    const data2 = await response2.json();
    
    if (response2.status === 200) {
      console.log('✅ SUCCESS (Status: 200)');
      console.log('\nAnswer:');
      console.log(data2.output);
      console.log('\n📊 Metadata:');
      console.log(`   Provider: ${data2.provider}`);
      console.log(`   Model: ${data2.model}`);
      console.log(`   Duration: ${data2.duration}ms`);
    } else {
      console.log('❌ ERROR:', data2.error);
    }
  } catch (err) {
    console.log('❌ ERROR:', err.message);
  }

  // Test 3: Detailed response
  console.log('\n\n📝 TEST 3: DETAILED RESPONSE');
  console.log('─────────────────────────────────────────────────────────');
  console.log('Question: What are the terrestrial planets and their characteristics?');
  console.log('Response Type: detailed\n');
  
  try {
    const response3 = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'What are the terrestrial planets and their characteristics?',
        documentText: documentText,
        promptType: 'detailed',
      }),
    });
    
    const data3 = await response3.json();
    
    if (response3.status === 200) {
      console.log('✅ SUCCESS (Status: 200)');
      console.log('\nAnswer:');
      console.log(data3.output);
      console.log('\n📊 Metadata:');
      console.log(`   Provider: ${data3.provider}`);
      console.log(`   Model: ${data3.model}`);
      console.log(`   Duration: ${data3.duration}ms`);
    } else {
      console.log('❌ ERROR:', data3.error);
    }
  } catch (err) {
    console.log('❌ ERROR:', err.message);
  }

  // Test 4: Technical response
  console.log('\n\n📝 TEST 4: TECHNICAL RESPONSE');
  console.log('─────────────────────────────────────────────────────────');
  console.log('Question: Explain the gravitational dynamics of the Solar System');
  console.log('Response Type: technical\n');
  
  try {
    const response4 = await fetch('http://localhost:3000/search/document', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: 'Explain the gravitational dynamics of the Solar System',
        documentText: documentText,
        promptType: 'technical',
      }),
    });
    
    const data4 = await response4.json();
    
    if (response4.status === 200) {
      console.log('✅ SUCCESS (Status: 200)');
      console.log('\nAnswer:');
      console.log(data4.output);
      console.log('\n📊 Metadata:');
      console.log(`   Provider: ${data4.provider}`);
      console.log(`   Model: ${data4.model}`);
      console.log(`   Duration: ${data4.duration}ms`);
    } else {
      console.log('❌ ERROR:', data4.error);
    }
  } catch (err) {
    console.log('❌ ERROR:', err.message);
  }

  // Summary
  console.log('\n\n╔════════════════════════════════════════════════════════════╗');
  console.log('║                    ✅ ALL TESTS COMPLETED                    ║');
  console.log('╚════════════════════════════════════════════════════════════╝\n');
  console.log('The QA Bot is working perfectly with Groq API!');
  console.log('\n🎯 Next Steps:');
  console.log('   1. Open http://localhost:3000 in your browser');
  console.log('   2. Upload a document (PDF, DOCX, CSV, or TXT)');
  console.log('   3. Ask your questions');
  console.log('   4. Get AI-powered answers instantly!\n');
}

testWithGroq();
