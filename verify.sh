#!/bin/bash

BASE_URL="http://localhost:3000"

echo "Creating users..."
curl -X POST $BASE_URL/users -H "Content-Type: application/json" -d '{"id": "user-101", "name": "User 101"}'
curl -X POST $BASE_URL/users -H "Content-Type: application/json" -d '{"id": "user-102", "name": "User 102"}'
curl -X POST $BASE_URL/users -H "Content-Type: application/json" -d '{"id": "user-103", "name": "User 103"}'
echo -e "\n"

echo "Adding funds..."
# User 101: 10.0 (Enough for all)
curl -X PATCH $BASE_URL/wallets/user-101/add -H "Content-Type: application/json" -d '{"amount": 10.0}'
# User 102: 0.5 (Not enough for 1.20)
curl -X PATCH $BASE_URL/wallets/user-102/add -H "Content-Type: application/json" -d '{"amount": 0.5}'
# User 103: 5.0 (Enough for all)
curl -X PATCH $BASE_URL/wallets/user-103/add -H "Content-Type: application/json" -d '{"amount": 5.0}'
echo -e "\n"

echo "Running hourly billing..."
curl -X POST $BASE_URL/billing/run-hourly
echo -e "\n"

echo "Checking billing records..."
curl $BASE_URL/billing
echo -e "\n"
