# Edit files under src/ and run this script to regenerate the static entrypoints.
$ErrorActionPreference = 'Stop'

$root = $PSScriptRoot
$sourceRoot = Join-Path $root 'src'
$encoding = [System.Text.UTF8Encoding]::new($false)

function Read-SourceFile([string]$relativePath) {
  $path = Join-Path $sourceRoot $relativePath
  if (-not (Test-Path -LiteralPath $path -PathType Leaf)) {
    throw "Required source file not found: $path"
  }
  return [System.IO.File]::ReadAllText($path)
}

function Join-SourceFiles([string[]]$relativePaths) {
  $builder = [System.Text.StringBuilder]::new()
  foreach ($relativePath in $relativePaths) {
    [void]$builder.Append((Read-SourceFile $relativePath))
  }
  return $builder.ToString()
}

$templateContent = Read-SourceFile 'index.template.html'
$sharedComponents = @(
  'components\preloader.html',
  'components\header.html',
  'components\footer.html',
  'components\overlays.html'
)

$pages = @(
  @{ File = 'index.html'; Page = 'home'; Title = 'SkyElite: Journeys worth remembering'; Components = @('components\hero.html') },
  @{ File = 'destinations.html'; Page = 'destinations'; Title = 'Destinations | SkyElite'; Components = @('components\explorer.html') },
  @{ File = 'destination-details.html'; Page = 'destination-details'; Title = 'Destination details | SkyElite'; Components = @('components\destination-details.html') },
  @{ File = 'experiences.html'; Page = 'experiences'; Title = 'Experiences | SkyElite'; Components = @('components\stories.html') },
  @{ File = 'about.html'; Page = 'about'; Title = 'About | SkyElite'; Components = @('components\about.html') },
  @{ File = 'contact.html'; Page = 'contact'; Title = 'Contact | SkyElite'; Components = @('components\contact.html') }
)

foreach ($page in $pages) {
  $pageContent = Join-SourceFiles $page.Components
  $pageHtml = $templateContent.Replace('{{page-id}}', $page.Page).Replace('{{page-title}}', $page.Title).Replace('{{page-content}}', $pageContent)

  foreach ($component in $sharedComponents) {
    $token = '{{include:' + $component.Replace('\', '/') + '}}'
    if (-not $pageHtml.Contains($token)) {
      throw "Include token not found in page template: $token"
    }
    $componentContent = Read-SourceFile $component
    if ($pageHtml.Contains($token + "`r`n")) {
      $pageHtml = $pageHtml.Replace($token + "`r`n", $componentContent)
    } elseif ($pageHtml.Contains($token + "`n")) {
      $pageHtml = $pageHtml.Replace($token + "`n", $componentContent)
    } else {
      $pageHtml = $pageHtml.Replace($token, $componentContent)
    }
  }

  if ($pageHtml -match '\{\{(?:include:|page-|page-content)') {
    throw "The generated page contains unresolved template tokens: $($page.File)"
  }
  [System.IO.File]::WriteAllText((Join-Path $root $page.File), $pageHtml, $encoding)
}

$styleContent = Join-SourceFiles @(
  'styles\01-foundation.css',
  'styles\02-components.css',
  'styles\04-light-theme.css',
  'styles\05-controls.css'
)
$responsiveContent = Read-SourceFile 'styles\03-responsive.css'
$animationContent = Read-SourceFile 'styles\06-motion.css'

# Keep these classic-script fragments ordered for their shared globals and inline handlers.
$mainScripts = @(
  'scripts\01-localization-and-theme.js',
  'scripts\02-destination-data.js',
  'scripts\03-app-state.js',
  'scripts\04-bootstrap-and-search.js',
  'scripts\07-contact-and-account.js'
)
$searchScripts = @('scripts\05-destination-explorer.js')
$destinationScripts = @(
  'scripts\06-destination-details.js'
)

$mainContent = Join-SourceFiles $mainScripts
$searchContent = Join-SourceFiles $searchScripts
$destinationContent = Join-SourceFiles $destinationScripts

New-Item -ItemType Directory -Force -Path (Join-Path $root 'css') | Out-Null
New-Item -ItemType Directory -Force -Path (Join-Path $root 'js') | Out-Null
[System.IO.File]::WriteAllText((Join-Path $root 'css\style.css'), $styleContent, $encoding)
[System.IO.File]::WriteAllText((Join-Path $root 'css\responsive.css'), $responsiveContent, $encoding)
[System.IO.File]::WriteAllText((Join-Path $root 'css\animations.css'), $animationContent, $encoding)
[System.IO.File]::WriteAllText((Join-Path $root 'js\main.js'), $mainContent, $encoding)
[System.IO.File]::WriteAllText((Join-Path $root 'js\search.js'), $searchContent, $encoding)
[System.IO.File]::WriteAllText((Join-Path $root 'js\destinations.js'), $destinationContent, $encoding)

Write-Host 'Built six HTML pages and the css/ and js/ asset bundles from src/.'
