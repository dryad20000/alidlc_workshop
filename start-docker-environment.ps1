# Docker 환경 시작 스크립트

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "Table Order Service - Docker 환경 시작" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

# Docker Desktop 실행 확인
Write-Host "1. Docker Desktop 상태 확인 중..." -ForegroundColor Yellow
$dockerRunning = $false
$maxAttempts = 30
$attempt = 0

while (-not $dockerRunning -and $attempt -lt $maxAttempts) {
    try {
        docker info | Out-Null
        $dockerRunning = $true
        Write-Host "   ✓ Docker Desktop이 실행 중입니다." -ForegroundColor Green
    }
    catch {
        $attempt++
        if ($attempt -eq 1) {
            Write-Host "   Docker Desktop이 실행되지 않았습니다." -ForegroundColor Red
            Write-Host "   Docker Desktop을 시작하는 중..." -ForegroundColor Yellow
            
            # Docker Desktop 시작 시도
            $dockerPath = "C:\Program Files\Docker\Docker\Docker Desktop.exe"
            if (Test-Path $dockerPath) {
                Start-Process $dockerPath
            }
        }
        
        Write-Host "   대기 중... ($attempt/$maxAttempts)" -ForegroundColor Gray
        Start-Sleep -Seconds 2
    }
}

if (-not $dockerRunning) {
    Write-Host ""
    Write-Host "❌ Docker Desktop을 시작할 수 없습니다." -ForegroundColor Red
    Write-Host ""
    Write-Host "수동으로 Docker Desktop을 시작해주세요:" -ForegroundColor Yellow
    Write-Host "1. 시작 메뉴에서 'Docker Desktop' 검색" -ForegroundColor White
    Write-Host "2. Docker Desktop 실행" -ForegroundColor White
    Write-Host "3. 하단 상태 표시줄에 'Docker Desktop is running' 확인" -ForegroundColor White
    Write-Host "4. 이 스크립트를 다시 실행" -ForegroundColor White
    Write-Host ""
    exit 1
}

Write-Host ""

# 기존 컨테이너 정리 (선택 사항)
Write-Host "2. 기존 컨테이너 확인 중..." -ForegroundColor Yellow
$existingContainers = docker-compose ps -q 2>$null
if ($existingContainers) {
    Write-Host "   기존 컨테이너가 발견되었습니다." -ForegroundColor Gray
    $response = Read-Host "   기존 컨테이너를 중지하고 삭제하시겠습니까? (y/n)"
    if ($response -eq 'y' -or $response -eq 'Y') {
        Write-Host "   컨테이너 중지 및 삭제 중..." -ForegroundColor Yellow
        docker-compose down -v
        Write-Host "   ✓ 완료" -ForegroundColor Green
    }
}
else {
    Write-Host "   ✓ 기존 컨테이너 없음" -ForegroundColor Green
}

Write-Host ""

# Docker Compose 빌드 및 시작
Write-Host "3. Docker 이미지 빌드 및 컨테이너 시작 중..." -ForegroundColor Yellow
Write-Host "   (최초 실행 시 5-10분 소요될 수 있습니다)" -ForegroundColor Gray
Write-Host ""

docker-compose up -d --build

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ 컨테이너가 성공적으로 시작되었습니다!" -ForegroundColor Green
    Write-Host ""
    
    # 컨테이너 상태 확인
    Write-Host "4. 컨테이너 상태 확인 중..." -ForegroundColor Yellow
    Start-Sleep -Seconds 5
    docker-compose ps
    
    Write-Host ""
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host "서비스 접속 정보" -ForegroundColor Cyan
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Frontend (고객용):" -ForegroundColor Yellow
    Write-Host "  http://localhost:3000/index.html" -ForegroundColor White
    Write-Host ""
    Write-Host "Frontend (관리자용):" -ForegroundColor Yellow
    Write-Host "  http://localhost:3000/admin.html" -ForegroundColor White
    Write-Host ""
    Write-Host "Backend API:" -ForegroundColor Yellow
    Write-Host "  http://localhost:8080/api/customer/menus" -ForegroundColor White
    Write-Host "  http://localhost:8080/actuator/health" -ForegroundColor White
    Write-Host ""
    Write-Host "MySQL:" -ForegroundColor Yellow
    Write-Host "  Host: localhost" -ForegroundColor White
    Write-Host "  Port: 3306" -ForegroundColor White
    Write-Host "  Database: tableorder" -ForegroundColor White
    Write-Host "  User: tableorder" -ForegroundColor White
    Write-Host "  Password: tableorder123" -ForegroundColor White
    Write-Host ""
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host "유용한 명령어" -ForegroundColor Cyan
    Write-Host "==================================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "로그 확인:" -ForegroundColor Yellow
    Write-Host "  docker-compose logs -f" -ForegroundColor White
    Write-Host ""
    Write-Host "특정 서비스 로그:" -ForegroundColor Yellow
    Write-Host "  docker-compose logs -f backend" -ForegroundColor White
    Write-Host "  docker-compose logs -f frontend" -ForegroundColor White
    Write-Host "  docker-compose logs -f mysql" -ForegroundColor White
    Write-Host ""
    Write-Host "컨테이너 중지:" -ForegroundColor Yellow
    Write-Host "  docker-compose stop" -ForegroundColor White
    Write-Host ""
    Write-Host "컨테이너 중지 및 삭제:" -ForegroundColor Yellow
    Write-Host "  docker-compose down" -ForegroundColor White
    Write-Host ""
    Write-Host "컨테이너 재시작:" -ForegroundColor Yellow
    Write-Host "  docker-compose restart" -ForegroundColor White
    Write-Host ""
    
    # 로그 확인 옵션
    Write-Host ""
    $viewLogs = Read-Host "로그를 확인하시겠습니까? (y/n)"
    if ($viewLogs -eq 'y' -or $viewLogs -eq 'Y') {
        Write-Host ""
        Write-Host "로그 확인 중... (Ctrl+C로 종료)" -ForegroundColor Yellow
        docker-compose logs -f
    }
}
else {
    Write-Host ""
    Write-Host "❌ 컨테이너 시작 실패" -ForegroundColor Red
    Write-Host ""
    Write-Host "문제 해결:" -ForegroundColor Yellow
    Write-Host "1. 로그 확인: docker-compose logs" -ForegroundColor White
    Write-Host "2. 포트 충돌 확인: netstat -ano | findstr :8080" -ForegroundColor White
    Write-Host "3. Docker Desktop 재시작" -ForegroundColor White
    Write-Host "4. DOCKER-SETUP-GUIDE.md 참고" -ForegroundColor White
    Write-Host ""
}
