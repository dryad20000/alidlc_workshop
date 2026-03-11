# Frontend 컨테이너 재빌드 및 재시작
Write-Host "Frontend 컨테이너 중지 중..." -ForegroundColor Yellow
docker compose stop frontend

Write-Host "Frontend 컨테이너 재빌드 중..." -ForegroundColor Yellow
docker compose build frontend

Write-Host "Frontend 컨테이너 시작 중..." -ForegroundColor Yellow
docker compose up -d frontend

Write-Host "Frontend 컨테이너 로그 확인 중..." -ForegroundColor Yellow
docker compose logs --tail=50 frontend

Write-Host "`n완료! 브라우저에서 http://localhost:3000/index.html 을 열어서 테스트하세요." -ForegroundColor Green
