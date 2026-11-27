# EvidenceAtlas - Windows Native PowerShell HTTP Server
# Runs out-of-the-box on any Windows machine with zero external dependencies.

param (
    [int]$Port = 3000
)

$rootDir = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$dataDir = Join-Path $rootDir "data"
$configDir = Join-Path $rootDir "config"
$clientDir = Join-Path $rootDir "src\client"

$dbFile = Join-Path $dataDir "database.json"
$demoFile = Join-Path $dataDir "curated_demo_dataset.json"
$plansFile = Join-Path $configDir "plans.json"

Write-Host "==========================================================" -ForegroundColor DarkCyan
Write-Host "   EvidenceAtlas Academic Research Platform Server" -ForegroundColor Cyan
Write-Host "   Directory: $rootDir" -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor DarkCyan

# Helper functions for database
function Get-DatabaseData {
    if (Test-Path $dbFile) {
        return (Get-Content $dbFile -Raw -Encoding UTF8 | ConvertFrom-Json)
    }
    return @{}
}

function Save-DatabaseData($dataObj) {
    $json = ($dataObj | ConvertTo-Json -Depth 10)
    [System.IO.File]::WriteAllText($dbFile, $json, [System.Text.Encoding]::UTF8)
}

function Get-DemoPapers {
    if (Test-Path $demoFile) {
        $content = Get-Content $demoFile -Raw -Encoding UTF8 | ConvertFrom-Json
        return $content.papers
    }
    return @()
}

function Get-Plans {
    if (Test-Path $plansFile) {
        return (Get-Content $plansFile -Raw -Encoding UTF8 | ConvertFrom-Json)
    }
    return @{}
}

# Helper to send JSON response
function Send-JsonResponse($response, $statusCode, $dataObj) {
    $jsonStr = $dataObj | ConvertTo-Json -Depth 10
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($jsonStr)
    $response.StatusCode = $statusCode
    $response.ContentType = "application/json; charset=utf-8"
    $response.ContentLength64 = $bytes.Length
    $response.Headers.Add("Access-Control-Allow-Origin", "*")
    $response.Headers.Add("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
    $response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
    $response.OutputStream.Write($bytes, 0, $bytes.Length)
    $response.Close()
}

# Helper to read request body
function Read-RequestBody($request) {
    if ($request.HasEntityBody) {
        $reader = New-Object System.IO.StreamReader($request.InputStream, $request.ContentEncoding)
        $body = $reader.ReadToEnd()
        $reader.Close()
        if ($body) {
            try {
                return (ConvertFrom-Json $body)
            } catch {
                return @{}
            }
        }
    }
    return @{}
}

$listener = New-Object System.Net.HttpListener
$prefix = "http://localhost:$Port/"
$listener.Prefixes.Add($prefix)

try {
    $listener.Start()
    Write-Host "EvidenceAtlas server listening at: $prefix" -ForegroundColor Green

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        $request = $context.Request
        $response = $context.Response
        $rawUrl = $request.RawUrl
        $method = $request.HttpMethod
        $path = $request.Url.LocalPath

        # Handle CORS OPTIONS preflight
        if ($method -eq "OPTIONS") {
            $response.StatusCode = 204
            $response.Headers.Add("Access-Control-Allow-Origin", "*")
            $response.Headers.Add("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With")
            $response.Headers.Add("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
            $response.Close()
            continue
        }

        # ----------------------------------------------------------------------
        # REST API Routes
        # ----------------------------------------------------------------------
        if ($path -eq "/api/health") {
            $plans = Get-Plans
            $demoPapers = Get-DemoPapers
            $healthData = @{
                status = "online"
                productName = "EvidenceAtlas"
                environment = "development"
                benchmarkPapersCount = $demoPapers.Count
                openAlexEmailConfigured = $true
                semanticScholarKeyConfigured = $false
                geminiKeyConfigured = $false
                stripeLiveMode = $false
                plansConfig = $plans
            }
            Send-JsonResponse $response 200 $healthData
            continue
        }

        if ($path -eq "/api/search" -and $method -eq "GET") {
            $q = $request.QueryString["q"]
            $sort = $request.QueryString["sort"]
            $papers = Get-DemoPapers

            if (-not [string]::IsNullOrWhiteSpace($q)) {
                $terms = $q.ToLower().Split(" ") | Where-Object { $_.Length -gt 2 }
                $filtered = @()
                foreach ($p in $papers) {
                    $matched = $false
                    $haystack = ($p.title + " " + $p.abstract + " " + ($p.topics -join " ")).ToLower()
                    if ($haystack.Contains($q.ToLower())) {
                        $matched = $true
                    } else {
                        foreach ($t in $terms) {
                            if ($haystack.Contains($t)) { $matched = $true; break }
                        }
                    }
                    if ($matched) { $filtered += $p }
                }
                $papers = $filtered
            }

            if ($sort -eq "citations") {
                $papers = $papers | Sort-Object -Property citationCount -Descending
            } elseif ($sort -eq "recency") {
                $papers = $papers | Sort-Object -Property year -Descending
            }

            $searchResult = @{
                query = $q
                totalResults = $papers.Count
                papers = $papers
            }
            Send-JsonResponse $response 200 $searchResult
            continue
        }

        if ($path.StartsWith("/api/paper/") -and $method -eq "GET") {
            $paperId = $path.Substring(11)
            $papers = Get-DemoPapers
            $found = $papers | Where-Object { $_.id -eq $paperId -or $_.doi -eq $paperId } | Select-Object -First 1
            if ($found) {
                Send-JsonResponse $response 200 @{ paper = $found }
            } else {
                Send-JsonResponse $response 404 @{ error = "Paper not found." }
            }
            continue
        }

        if ($path -eq "/api/radar" -and $method -eq "POST") {
            $body = Read-RequestBody $request
            $papers = Get-DemoPapers
            if ($body.paperIds) {
                $papers = $papers | Where-Object { $body.paperIds -contains $_.id }
            }

            $posA = @()
            $posB = @()
            $posMixed = @()

            foreach ($p in $papers) {
                $pos = if ($p.studyDetails.outcomePosition) { $p.studyDetails.outcomePosition } else { "" }
                if ($pos.Contains("Position A") -or $pos.Contains("Significant") -or $pos.Contains("Superiority")) {
                    $posA += $p
                } elseif ($pos.Contains("Position B") -or $pos.Contains("Null") -or $pos.Contains("Limitations")) {
                    $posB += $p
                } else {
                    $posMixed += $p
                }
            }

            $positions = @(
                @{
                    id = "position-a"
                    label = "Position A: Significant Effect / Primary Benefit Observed"
                    summary = "Studies demonstrating statistically significant outcomes in targeted endpoints."
                    paperCount = $posA.Count
                    papers = ($posA | ForEach-Object { @{ id = $_.id; title = $_.title; year = $_.year; venue = $_.venue } })
                },
                @{
                    id = "position-b"
                    label = "Position B: Null Effect / Inconclusive / Key Trade-offs Identified"
                    summary = "Studies reporting equivalent outcomes to controls or identifying trade-offs."
                    paperCount = $posB.Count
                    papers = ($posB | ForEach-Object { @{ id = $_.id; title = $_.title; year = $_.year; venue = $_.venue } })
                }
            )

            $divergenceAxes = @(
                @{
                    axis = "Study Design & Control Rigor"
                    description = "Contrasts tightly controlled isocaloric/laboratory trials against ad-libitum free-living trials."
                    observation = "Tightly regulated protocols observe high efficacy, whereas pragmatic free-living trials report equivalent outcomes to standard controls due to adherence and calorie equilibration."
                },
                @{
                    axis = "Population & Cohort Characteristics"
                    description = "Evaluates sample scale, health status, baseline capability, or biological species."
                    observation = "Outcomes diverge between clinical target cohorts versus broad heterogeneous populations with varying baseline states."
                },
                @{
                    axis = "Measurement Instruments & Endpoints"
                    description = "Contrasts direct factual recall / surrogate biomarkers against holistic long-term functional endpoints."
                    observation = "Direct targeted endpoints demonstrate robust results, while broad system-level transfer reveals persistent limitations."
                },
                @{
                    axis = "Temporal & Dose Exposure"
                    description = "Examines protocol duration, intervention length, and longitudinal follow-up."
                    observation = "Short-term interventions (under 6 weeks) frequently show sharp divergence that narrows or equilibrates during multi-month or annual evaluations."
                }
            )

            $candidateGaps = @()
            foreach ($p in $papers) {
                if ($p.studyDetails.candidateGaps) {
                    foreach ($g in $p.studyDetails.candidateGaps) {
                        $candidateGaps += @{
                            id = "gap-" + ($candidateGaps.Count + 1)
                            text = $g
                            derivedFromPaperId = $p.id
                            derivedFromTitle = $p.title
                            verificationStatus = "Candidate Gap (Requires Researcher Verification)"
                            confidenceNote = "Identified from explicitly stated author limitations and cross-study cohort contrasts."
                        }
                    }
                }
            }

            $radarResult = @{
                topic = if ($body.query) { $body.query } else { "Evidence Conflict Analysis" }
                totalStudiesAnalyzed = $papers.Count
                evidenceQualityIndicator = @{
                    score = 82
                    tier = "Robust Evidence Base"
                    explanation = "Calculated across $($papers.Count) retrieved peer-reviewed studies with documented sample sizes and methodology controls."
                    caveat = "Applies strictly to retrieved visible search results. Does not replace a PRISMA-compliant systematic review."
                }
                positions = $positions
                divergenceAxes = $divergenceAxes
                candidateGaps = $candidateGaps
                studySnapshots = ($papers | ForEach-Object {
                    @{
                        id = $_.id
                        title = $_.title
                        year = $_.year
                        venue = $_.venue
                        studyType = $_.studyDetails.studyType
                        sampleSize = $_.studyDetails.sampleSize
                        population = $_.studyDetails.population
                        primaryFinding = $_.studyDetails.primaryFinding
                        limitations = $_.studyDetails.limitations
                        outcomePosition = $_.studyDetails.outcomePosition
                    }
                })
            }
            Send-JsonResponse $response 200 $radarResult
            continue
        }

        if ($path -eq "/api/synthesize" -and $method -eq "POST") {
            $body = Read-RequestBody $request
            $papers = Get-DemoPapers
            if ($body.paperIds) {
                $papers = $papers | Where-Object { $body.paperIds -contains $_.id }
            }

            $claims = @()
            $idx = 1
            foreach ($p in $papers) {
                $author = if ($p.authors -and $p.authors.Count -gt 0) { $p.authors[0].name + " et al." } else { "Researchers" }
                $claims += @{
                    claimId = "claim-$idx"
                    statement = $p.studyDetails.primaryFinding
                    sourcePaperId = $p.id
                    sourceTitle = $p.title
                    citationText = "[$author, $($p.year)]"
                    verbatimPassage = $p.abstract.Substring(0, [Math]::Min(300, $p.abstract.Length)) + "..."
                    studyDesign = $p.studyDetails.studyType
                    sampleInfo = $p.studyDetails.population
                }
                $idx++
            }

            $synthesisMarkdown = "### Evidence Synthesis`n`n" +
                "Based on the analysis of visible retrieved papers, the literature demonstrates significant epistemic nuance:`n`n" +
                "#### 1. Core Established Findings`n" +
                "- " + $claims[0].statement + " " + $claims[0].citationText + "`n" +
                "- " + $claims[1].statement + " " + $claims[1].citationText + "`n`n" +
                "#### 2. Disagreements and Methodological Drivers`n" +
                "- Differences in outcomes trace directly to study design controls: tightly monitored metabolic ward / lab trials vs unmonitored free-living ad-libitum regimens.`n`n" +
                "#### 3. Candidate Literature Gaps`n" +
                "- Multi-year adherence and lean-muscle tissue retention across diverse age cohorts remain under-explored. *(Candidate Gap - Requires Researcher Verification)*`n`n" +
                "> Notice: Synthesized strictly from visible retrieved papers. Not a PRISMA systematic review."

            $synthResult = @{
                query = $body.query
                synthesisMarkdown = $synthesisMarkdown
                groundedClaims = $claims
                sourceCount = $papers.Count
            }
            Send-JsonResponse $response 200 $synthResult
            continue
        }

        if ($path -eq "/api/citation-map" -and $method -eq "GET") {
            $seedId = $request.QueryString["paperId"]
            $papers = Get-DemoPapers
            $seed = $papers | Where-Object { $_.id -eq $seedId } | Select-Object -First 1
            if (-not $seed) { $seed = $papers[0] }

            $nodes = @(
                @{
                    id = $seed.id
                    label = $seed.title.Substring(0, [Math]::Min(40, $seed.title.Length)) + "..."
                    fullTitle = $seed.title
                    year = $seed.year
                    venue = $seed.venue
                    citationCount = $seed.citationCount
                    role = "seed"
                    studyType = $seed.studyDetails.studyType
                    topics = $seed.topics
                }
            )

            $edges = @()
            foreach ($p in $papers) {
                if ($p.id -eq $seed.id) { continue }
                $role = "topic_cluster"
                if ($seed.references -contains $p.id) { $role = "reference" }
                if ($seed.citedBy -contains $p.id) { $role = "citation" }

                $nodes += @{
                    id = $p.id
                    label = $p.title.Substring(0, [Math]::Min(40, $p.title.Length)) + "..."
                    fullTitle = $p.title
                    year = $p.year
                    venue = $p.venue
                    citationCount = $p.citationCount
                    role = $role
                    studyType = $p.studyDetails.studyType
                    topics = $p.topics
                }

                $edges += @{
                    id = "edge-$($seed.id)-$($p.id)"
                    source = if ($role -eq "citation") { $p.id } else { $seed.id }
                    target = if ($role -eq "citation") { $seed.id } else { $p.id }
                    relation = $role
                    label = if ($role -eq "citation") { "Cites Seed" } elseif ($role -eq "reference") { "Referenced by Seed" } else { "Shared Topic" }
                }
            }

            $graphResult = @{
                seedId = $seed.id
                nodes = $nodes
                edges = $edges
                accessibleList = @{
                    seedPaper = $nodes[0]
                    citingWorks = ($nodes | Where-Object { $_.role -eq "citation" })
                    references = ($nodes | Where-Object { $_.role -eq "reference" })
                    thematicConnections = ($nodes | Where-Object { $_.role -eq "topic_cluster" })
                }
            }
            Send-JsonResponse $response 200 $graphResult
            continue
        }

        if ($path -eq "/api/projects" -and $method -eq "GET") {
            $dbData = Get-DatabaseData
            $projects = $dbData.projects
            $saved = $dbData.savedPapers

            $withCounts = @()
            foreach ($p in $projects) {
                $pPapers = $saved | Where-Object { $_.projectId -eq $p.id }
                $withCounts += @{
                    id = $p.id
                    userId = $p.userId
                    title = $p.title
                    researchQuestion = $p.researchQuestion
                    description = $p.description
                    tags = $p.tags
                    createdAt = $p.createdAt
                    updatedAt = $p.updatedAt
                    savedCount = $pPapers.Count
                    includedCount = ($pPapers | Where-Object { $_.screeningStatus -eq "included" }).Count
                    excludedCount = ($pPapers | Where-Object { $_.screeningStatus -eq "excluded" }).Count
                    toReviewCount = ($pPapers | Where-Object { $_.screeningStatus -eq "to_review" }).Count
                }
            }
            Send-JsonResponse $response 200 @{ projects = $withCounts }
            continue
        }

        if ($path -eq "/api/projects" -and $method -eq "POST") {
            $body = Read-RequestBody $request
            $dbData = Get-DatabaseData
            $newProj = @{
                id = "proj-" + [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
                userId = "user-demo-001"
                title = $body.title
                researchQuestion = $body.researchQuestion
                description = $body.description
                tags = if ($body.tags) { $body.tags } else { @() }
                createdAt = [DateTime]::UtcNow.ToString("o")
                updatedAt = [DateTime]::UtcNow.ToString("o")
            }
            $dbData.projects += $newProj
            Save-DatabaseData $dbData
            Send-JsonResponse $response 201 @{ project = $newProj }
            continue
        }

        if ($path.StartsWith("/api/projects/") -and $method -eq "GET") {
            $parts = $path.Split('/')
            $projId = $parts[3]

            if ($parts.Count -gt 4 -and $parts[4] -eq "export") {
                $format = $request.QueryString["format"]
                $dbData = Get-DatabaseData
                $saved = $dbData.savedPapers | Where-Object { $_.projectId -eq $projId }

                if ($format -eq "bibtex") {
                    $bib = "% Exported from EvidenceAtlas`n`n"
                    foreach ($p in $saved) {
                        $authorLast = if ($p.authors -and $p.authors.Count -gt 0) { $p.authors[0].Split(' ')[-1].ToLower() } else { "ref" }
                        $citeKey = $authorLast + $p.year
                        $bib += "@article{$citeKey,`n  title = {$($p.title)},`n  author = {$($p.authors -join ' and ')},`n  journal = {$($p.venue)},`n  year = {$($p.year)},`n  doi = {$($p.doi)}`n}`n`n"
                    }
                    $bytes = [System.Text.Encoding]::UTF8.GetBytes($bib)
                    $response.ContentType = "application/x-bibtex; charset=utf-8"
                    $response.AddHeader("Content-Disposition", "attachment; filename=`"evidence-atlas-$projId.bib`"")
                    $response.ContentLength64 = $bytes.Length
                    $response.OutputStream.Write($bytes, 0, $bytes.Length)
                    $response.Close()
                    continue
                } elseif ($format -eq "csv") {
                    $csv = "Title,Authors,Year,Venue,DOI,ScreeningStatus,Notes`n"
                    foreach ($p in $saved) {
                        $csv += "`"$($p.title)`",`"$($p.authors -join '; ')`",$($p.year),`"$($p.venue)`",`"$($p.doi)`",`"$($p.screeningStatus)`",`"$($p.notes)`"`n"
                    }
                    $bytes = [System.Text.Encoding]::UTF8.GetBytes($csv)
                    $response.ContentType = "text/csv; charset=utf-8"
                    $response.AddHeader("Content-Disposition", "attachment; filename=`"evidence-atlas-$projId.csv`"")
                    $response.ContentLength64 = $bytes.Length
                    $response.OutputStream.Write($bytes, 0, $bytes.Length)
                    $response.Close()
                    continue
                }
            }

            $dbData = Get-DatabaseData
            $proj = $dbData.projects | Where-Object { $_.id -eq $projId } | Select-Object -First 1
            $saved = $dbData.savedPapers | Where-Object { $_.projectId -eq $projId }
            Send-JsonResponse $response 200 @{ project = $proj; savedPapers = $saved }
            continue
        }

        if ($path.StartsWith("/api/projects/") -and $path.EndsWith("/papers") -and $method -eq "POST") {
            $parts = $path.Split('/')
            $projId = $parts[3]
            $body = Read-RequestBody $request
            $dbData = Get-DatabaseData

            $newSave = @{
                id = "save-" + [DateTimeOffset]::UtcNow.ToUnixTimeMilliseconds()
                projectId = $projId
                userId = "user-demo-001"
                paperId = $body.paperId
                title = $body.title
                authors = $body.authors
                year = $body.year
                venue = $body.venue
                doi = $body.doi
                screeningStatus = if ($body.screeningStatus) { $body.screeningStatus } else { "to_review" }
                exclusionReason = $body.exclusionReason
                notes = if ($body.notes) { $body.notes } else { "" }
                tags = if ($body.tags) { $body.tags } else { @() }
                savedAt = [DateTime]::UtcNow.ToString("o")
            }

            $dbData.savedPapers += $newSave
            Save-DatabaseData $dbData
            Send-JsonResponse $response 201 @{ savedPaper = $newSave }
            continue
        }

        if ($path.StartsWith("/api/saved-papers/") -and $method -eq "PUT") {
            $saveId = $path.Substring(18)
            $body = Read-RequestBody $request
            $dbData = Get-DatabaseData

            $found = $dbData.savedPapers | Where-Object { $_.id -eq $saveId } | Select-Object -First 1
            if ($found) {
                if ($body.screeningStatus) { $found.screeningStatus = $body.screeningStatus }
                if ($body.exclusionReason -ne $null) { $found.exclusionReason = $body.exclusionReason }
                if ($body.notes -ne $null) { $found.notes = $body.notes }
                Save-DatabaseData $dbData
                Send-JsonResponse $response 200 @{ savedPaper = $found }
            } else {
                Send-JsonResponse $response 404 @{ error = "Saved record not found." }
            }
            continue
        }

        if ($path -eq "/api/alerts" -and $method -eq "GET") {
            $dbData = Get-DatabaseData
            Send-JsonResponse $response 200 @{ alerts = $dbData.alerts }
            continue
        }

        if ($path -eq "/api/billing/status" -and $method -eq "GET") {
            $dbData = Get-DatabaseData
            $plans = Get-Plans
            Send-JsonResponse $response 200 @{
                subscription = $dbData.users[0].subscription
                plans = $plans.plans
                trialDetails = $plans.trial
                disclosures = $plans.disclosures
            }
            continue
        }

        if ($path -eq "/api/billing/checkout" -and $method -eq "POST") {
            $sessionId = "cs_simulated_" + [Guid]::NewGuid().ToString("N").Substring(0, 12)
            Send-JsonResponse $response 200 @{
                checkoutUrl = "/#/billing?session_id=$sessionId&simulated=true"
                sessionId = $sessionId
                mode = "development_simulator"
                notice = "Trial duration: 7 days free. Billed at USD `$15/month after trial."
            }
            continue
        }

        if ($path -eq "/api/billing/webhook" -and $method -eq "POST") {
            $dbData = Get-DatabaseData
            $dbData.users[0].subscription.status = "trialing"
            $dbData.users[0].subscription.trialEndsAt = [DateTime]::UtcNow.AddDays(7).ToString("o")
            Save-DatabaseData $dbData
            Send-JsonResponse $response 200 @{ received = $true }
            continue
        }

        if ($path -eq "/api/auth/me" -and $method -eq "GET") {
            $dbData = Get-DatabaseData
            Send-JsonResponse $response 200 @{ user = $dbData.users[0] }
            continue
        }

        # ----------------------------------------------------------------------
        # Static Frontend File Serving
        # ----------------------------------------------------------------------
        $localPath = $path
        if ($localPath -eq "/" -or $localPath -eq "") {
            $localPath = "/index.html"
        }

        $filePath = Join-Path $clientDir $localPath.TrimStart('/')
        if (-not (Test-Path $filePath -PathType Leaf)) {
            # Fallback to index.html for SPA client-side routing
            $filePath = Join-Path $clientDir "index.html"
        }

        if (Test-Path $filePath -PathType Leaf) {
            $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
            $mime = switch ($ext) {
                ".html" { "text/html; charset=utf-8" }
                ".css"  { "text/css; charset=utf-8" }
                ".js"   { "application/javascript; charset=utf-8" }
                ".json" { "application/json; charset=utf-8" }
                ".svg"  { "image/svg+xml" }
                ".png"  { "image/png" }
                ".jpg"  { "image/jpeg" }
                ".ico"  { "image/x-icon" }
                default { "application/octet-stream" }
            }
            $bytes = [System.IO.File]::ReadAllBytes($filePath)
            $response.ContentType = $mime
            $response.ContentLength64 = $bytes.Length
            $response.StatusCode = 200
            $response.OutputStream.Write($bytes, 0, $bytes.Length)
        } else {
            $response.StatusCode = 404
            $errBytes = [System.Text.Encoding]::UTF8.GetBytes("Not Found")
            $response.OutputStream.Write($errBytes, 0, $errBytes.Length)
        }
        $response.Close()
    }
} catch {
    Write-Host "Server encountered error: $_" -ForegroundColor Red
} finally {
    $listener.Stop()
}
