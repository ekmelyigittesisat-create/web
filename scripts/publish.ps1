$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$distPath = Join-Path $projectRoot 'dist'
$publishPath = Join-Path $projectRoot '.publish'
if (-not (Test-Path -LiteralPath (Join-Path $distPath 'index.html'))) { throw 'Run npm run build first.' }
$remoteUrl = & git -C $projectRoot remote get-url origin
if ($LASTEXITCODE -ne 0) { throw 'Git remote origin is missing.' }
if (-not (Test-Path -LiteralPath (Join-Path $publishPath '.git'))) {
    & git clone --single-branch --branch gh-pages $remoteUrl $publishPath
    if ($LASTEXITCODE -ne 0) { throw 'Could not fetch the published branch.' }
} else {
    & git -C $publishPath pull --ff-only origin gh-pages
    if ($LASTEXITCODE -ne 0) { throw 'Could not update the published branch.' }
}
# Only generated deployment files under this exact project folder are replaced.
$resolvedPublish = [IO.Path]::GetFullPath((Resolve-Path -LiteralPath $publishPath).Path)
$expectedPublish = [IO.Path]::GetFullPath((Join-Path $projectRoot '.publish'))
if ($resolvedPublish -ne $expectedPublish) { throw 'Unexpected deployment directory.' }
Get-ChildItem -LiteralPath $resolvedPublish -Force | Where-Object { $_.Name -ne '.git' } | ForEach-Object {
    Remove-Item -LiteralPath $_.FullName -Recurse -Force
}
Get-ChildItem -LiteralPath $distPath -Force | ForEach-Object {
    Copy-Item -LiteralPath $_.FullName -Destination $resolvedPublish -Recurse -Force
}
& git -C $resolvedPublish add --all
if ($LASTEXITCODE -ne 0) { throw 'Could not stage website files.' }
$changes = & git -C $resolvedPublish status --porcelain
if ($changes) {
    & git -C $resolvedPublish commit -m 'Publish Ekmel Yigit Tesisat website'
    if ($LASTEXITCODE -ne 0) { throw 'Could not commit website files.' }
    & git -C $resolvedPublish push origin gh-pages
    if ($LASTEXITCODE -ne 0) { throw 'Could not publish website files.' }
} else {
    Write-Output 'Published files are already up to date.'
}
