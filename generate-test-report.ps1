$date = Get-Date -Format "yyyy-MM-dd_HH-mm"
$reportDir = "test-reports"
$reportName = "coverage-report_$date"

# Create reports directory if it doesn't exist
if (-not (Test-Path $reportDir)) {
    New-Item -ItemType Directory -Path $reportDir
}

# Run tests and generate coverage report
npm run test:report

# Copy coverage report to dated folder
if (Test-Path "coverage") {
    Copy-Item -Path "coverage" -Destination "$reportDir\$reportName" -Recurse
    Write-Host "Test coverage report has been generated at: $reportDir\$reportName"
    Write-Host "Open $reportDir\$reportName\index.html in your browser to view the detailed report"
} else {
    Write-Host "Error: Coverage report was not generated successfully"
}