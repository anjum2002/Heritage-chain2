#!/bin/bash

# Quick development server startup script

echo "🚀 Starting Heritage Chain Development Servers..."
echo ""

# Check if servers are already running
if lsof -Pi :3001 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️ Backend already running on port 3001"
else
    echo "Starting backend on port 3001..."
    cd backend
    npm run dev &
    BACKEND_PID=$!
    cd ..
    sleep 2
    echo "✅ Backend started (PID: $BACKEND_PID)"
fi

echo ""

if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null ; then
    echo "⚠️ Frontend already running on port 3000"
else
    echo "Starting frontend on port 3000..."
    cd frontend
    npm run dev &
    FRONTEND_PID=$!
    cd ..
    sleep 2
    echo "✅ Frontend started (PID: $FRONTEND_PID)"
fi

echo ""
echo "=================================="
echo "✅ Development servers running!"
echo ""
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:3001"
echo "API:      http://localhost:3001/api"
echo ""
echo "Press Ctrl+C to stop all servers"
echo "=================================="
echo ""

wait
