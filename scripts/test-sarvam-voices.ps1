param(
    [string]$OutputDirectory = ".\voice-samples"
)

$ErrorActionPreference = "Stop"
$apiKey = $env:SARVAM_API_KEY
if ([string]::IsNullOrWhiteSpace($apiKey)) {
    throw "SARVAM_API_KEY is not set. Set it in this PowerShell session before running this script."
}

New-Item -ItemType Directory -Force -Path $OutputDirectory | Out-Null
$endpoint = "https://api.sarvam.ai/text-to-speech"
$model = if ($env:SARVAM_TTS_MODEL) { $env:SARVAM_TTS_MODEL } else { "bulbul:v4-flash" }

$tests = @(
    @{
        File = "Milo-English-Aparna.wav"
        Language = "en-IN"
        Speaker = "aparna_en_edtech"
        Text = "Hey, little superstar! Today we are exploring Artificial Intelligence. A computer can learn patterns from examples. Ready for a fun experiment? Let's try it together!"
        Pace = 0.90; Pitch = 0.12; Temperature = 0.72
    },
    @{
        File = "Milo-English-Sanchita-Comparison.wav"
        Language = "en-IN"
        Speaker = "sanchita_en_companion"
        Text = "Hey, little superstar! Today we are exploring Artificial Intelligence. A computer can learn patterns from examples. Ready for a fun experiment? Let's try it together!"
        Pace = 0.90; Pitch = 0.12; Temperature = 0.72
    },
    @{
        File = "Milo-Tamil-Gokul.wav"
        Language = "ta-IN"
        Speaker = "gokul_ta_narration"
        Text = "ஹாய் குட்டி நண்பா! இன்னைக்கு நாம Artificial Intelligence பற்றி ஜாலியா கத்துக்கப் போறோம். Computer examples-லிருந்து patterns கத்துக்குமா? சூப்பர்! சேர்ந்து ஒரு சின்ன experiment பண்ணலாம்!"
        Pace = 0.88; Pitch = 0.10; Temperature = 0.72
    },
    @{
        File = "Milo-Developer-English-Simran.wav"
        Language = "en-IN"
        Speaker = "simran_en_customer"
        Text = "A neural network contains interconnected computational units called neurons. Each neuron combines weighted inputs and applies an activation function to produce an output."
        Pace = 0.98; Pitch = 0.0; Temperature = 0.58
    }
)

foreach ($test in $tests) {
    Write-Host "Generating $($test.File) using $($test.Speaker)..."
    $body = @{
        text = $test.Text
        language_code = $test.Language
        model = $model
        speaker = $test.Speaker
        pace = $test.Pace
        pitch = $test.Pitch
        loudness = 1.0
        temperature = $test.Temperature
        output_audio_codec = "wav"
    } | ConvertTo-Json -Depth 5

    $response = Invoke-RestMethod -Method Post -Uri $endpoint `
        -Headers @{ "api-subscription-key" = $apiKey } `
        -ContentType "application/json; charset=utf-8" -Body ([System.Text.Encoding]::UTF8.GetBytes($body))

    if (-not $response.audios -or [string]::IsNullOrWhiteSpace($response.audios[0])) {
        throw "Sarvam returned no audio for $($test.File)."
    }
    $path = Join-Path $OutputDirectory $test.File
    [System.IO.File]::WriteAllBytes($path, [Convert]::FromBase64String($response.audios[0]))
    Write-Host "Saved $path"
}

Write-Host "Completed. Listen to the WAV files and compare pronunciation, pacing, pauses and expression."
