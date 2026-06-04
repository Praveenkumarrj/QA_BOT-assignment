Write-Host "=========================================="
Write-Host "QA Bot Application Testing"
Write-Host "========================================="
Write-Host ""

# Test Counter
$testsPassed = 0
$testsFailed = 0

# Function to check if server is running
function CheckServer {
    Write-Host "Checking if server is running..."
    try {
        $response = Invoke-WebRequest -Uri "http://localhost:3000/health" -Method Get -UseBasicParsing -TimeoutSec 5 -ErrorAction SilentlyContinue
        if ($response.StatusCode -eq 200) {
            Write-Host "✓ Server is running" -ForegroundColor Green
            return $true
        }
    }
    catch {
        Write-Host "✗ Server is not responding" -ForegroundColor Red
        return $false
    }
}

# Function to run a test
function RunTest {
    param(
        [string]$TestName,
        [string]$Method,
        [string]$Endpoint,
        [string]$Data,
        [int]$ExpectedStatus
    )
    
    Write-Host ""
    Write-Host "Test: $TestName" -ForegroundColor Yellow
    
    try {
        if ($Method -eq "GET") {
            $response = Invoke-WebRequest -Uri "http://localhost:3000$Endpoint" -Method Get -UseBasicParsing -TimeoutSec 5
        }
        else {
            $response = Invoke-WebRequest -Uri "http://localhost:3000$Endpoint" -Method Post `
                -Headers @{"Content-Type" = "application/json"} `
                -Body $Data -UseBasicParsing -TimeoutSec 5
        }
        
        $status = $response.StatusCode
        $body = $response.Content | ConvertFrom-Json
        
        Write-Host "Status: $status"
        Write-Host "Response:"
        Write-Host ($body | ConvertTo-Json -Depth 10)
        
        if ($status -eq $ExpectedStatus) {
            Write-Host "✓ PASSED" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "✗ FAILED (Expected $ExpectedStatus)" -ForegroundColor Red
            return $false
        }
    }
    catch {
        $status = $_.Exception.Response.StatusCode.Value__
        $body = $_.Exception.Response.Content.ReadAsStringAsync().Result | ConvertFrom-Json
        
        Write-Host "Status: $status"
        Write-Host "Response:"
        Write-Host ($body | ConvertTo-Json -Depth 10)
        
        if ($status -eq $ExpectedStatus) {
            Write-Host "✓ PASSED" -ForegroundColor Green
            return $true
        }
        else {
            Write-Host "✗ FAILED (Expected $ExpectedStatus)" -ForegroundColor Red
            return $false
        }
    }
}

# Main test execution
if (CheckServer) {
    # Test 1: Health Check
    if (RunTest "Health Check" "GET" "/health" "" 200) {
        $testsPassed++
    }
    else {
        $testsFailed++
    }
    
    # Test 2: Missing Question
    $data = @{
        documentText = "test"
    } | ConvertTo-Json
    
    if (RunTest "Validation - Missing Question" "POST" "/search/document" $data 400) {
        $testsPassed++
    }
    else {
        $testsFailed++
    }
    
    # Test 3: No Document
    $data = @{
        question = "test"
    } | ConvertTo-Json
    
    if (RunTest "Validation - No Document" "POST" "/search/document" $data 400) {
        $testsPassed++
    }
    else {
        $testsFailed++
    }
    
    Write-Host ""
    Write-Host "⚠ Note: Full API tests require a valid OpenAI API key in .env" -ForegroundColor Yellow
}
else {
    Write-Host "Cannot run tests - server is not running"
    exit 1
}

# Summary
Write-Host ""
Write-Host "=========================================="
Write-Host "Test Summary"
Write-Host "=========================================="
Write-Host "Passed: $testsPassed" -ForegroundColor Green
Write-Host "Failed: $testsFailed" -ForegroundColor Red
Write-Host "=========================================="

if ($testsFailed -eq 0) {
    Write-Host "All tests passed!" -ForegroundColor Green
    exit 0
}
else {
    exit 1
}
