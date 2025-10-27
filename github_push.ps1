param(
  [Parameter(Mandatory=$false)][string]$RepoUrl = "https://github.com/<YOUR_USERNAME>/health-diet-chart.git"
)
Set-Location -Path $PSScriptRoot
$git = (Get-Command git -ErrorAction SilentlyContinue).Source
if (-not $git) { throw "git not found in PATH. Install Git and reopen terminal." }
& $git remote remove origin 2>$null
& $git remote add origin $RepoUrl
& $git push -u origin main
