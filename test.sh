#!/bin/bash

# QA Bot Testing Script

echo "=========================================="
echo "QA Bot Application Testing"
echo "=========================================="

# Color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test Counter
TESTS_PASSED=0
TESTS_FAILED=0

# Function to check if server is running
check_server() {
    echo "Checking if server is running..."
    response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/health)
    if [ "$response" = "200" ]; then
        echo -e "${GREEN}✓ Server is running${NC}"
        return 0
    else
        echo -e "${RED}✗ Server is not responding${NC}"
        return 1
    fi
}

# Function to run a test
run_test() {
    local test_name=$1
    local method=$2
    local endpoint=$3
    local data=$4
    local expected_status=$5
    
    echo -e "\n${YELLOW}Test: $test_name${NC}"
    
    if [ "$method" = "GET" ]; then
        response=$(curl -s -w "\n%{http_code}" -X GET "http://localhost:3000$endpoint")
    else
        response=$(curl -s -w "\n%{http_code}" -X POST "http://localhost:3000$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data")
    fi
    
    status=$(echo "$response" | tail -n 1)
    body=$(echo "$response" | head -n -1)
    
    echo "Status: $status"
    echo "Response:"
    echo "$body" | jq . 2>/dev/null || echo "$body"
    
    if [ "$status" = "$expected_status" ]; then
        echo -e "${GREEN}✓ PASSED${NC}"
        ((TESTS_PASSED++))
    else
        echo -e "${RED}✗ FAILED (Expected $expected_status)${NC}"
        ((TESTS_FAILED++))
    fi
}

# Main test execution
if check_server; then
    # Test 1: Health Check
    run_test "Health Check" "GET" "/health" "" "200"
    
    # Test 2: Missing Question
    run_test "Validation - Missing Question" "POST" "/search/document" \
        '{"documentText": "test"}' "400"
    
    # Test 3: No Document
    run_test "Validation - No Document" "POST" "/search/document" \
        '{"question": "test"}' "400"
    
    # Note: Real API tests would require a valid OpenAI API key
    echo -e "\n${YELLOW}Note: Full API tests require a valid OpenAI API key in .env${NC}"
else
    echo "Cannot run tests - server is not running"
    exit 1
fi

# Summary
echo -e "\n=========================================="
echo "Test Summary"
echo "=========================================="
echo -e "${GREEN}Passed: $TESTS_PASSED${NC}"
echo -e "${RED}Failed: $TESTS_FAILED${NC}"
echo "=========================================="

if [ $TESTS_FAILED -eq 0 ]; then
    exit 0
else
    exit 1
fi
