echo "Starting Backend..."
(cd backend && python3 app.py) &

echo "Starting Frontend..."
(cd frontend && npm run dev) &

wait