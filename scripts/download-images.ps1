$ErrorActionPreference = "Stop"

$root = "c:\Users\Administrator\OneDrive\Desktop\funnel"
$target = Join-Path $root "assets\images"
New-Item -ItemType Directory -Force -Path $target | Out-Null

$images = @(
  @{ Name = "hero.jpg"; Url = "https://images.pexels.com/photos/6594782/pexels-photo-6594782.jpeg?auto=compress&cs=tinysrgb&w=1400" },
  @{ Name = "strip-1.jpg"; Url = "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=600" },
  @{ Name = "strip-2.jpg"; Url = "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=600" },
  @{ Name = "strip-3.jpg"; Url = "https://images.pexels.com/photos/3184637/pexels-photo-3184637.jpeg?auto=compress&cs=tinysrgb&w=600" },
  @{ Name = "strip-4.jpg"; Url = "https://images.pexels.com/photos/6594782/pexels-photo-6594782.jpeg?auto=compress&cs=tinysrgb&w=600" },
  @{ Name = "strip-5.jpg"; Url = "https://images.pexels.com/photos/7437499/pexels-photo-7437499.jpeg?auto=compress&cs=tinysrgb&w=600" },
  @{ Name = "strip-6.jpg"; Url = "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=600" },
  @{ Name = "benefits.jpg"; Url = "https://images.pexels.com/photos/7437499/pexels-photo-7437499.jpeg?auto=compress&cs=tinysrgb&w=1400" },
  @{ Name = "thank-you.jpg"; Url = "https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  @{ Name = "booking.jpg"; Url = "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=1200" },
  @{ Name = "training.gif"; Url = "https://media.giphy.com/media/3o7qE1YN7aBOFPRw8E/giphy.gif" }
)

foreach ($img in $images) {
  $outFile = Join-Path $target $img.Name
  Write-Host "Downloading $($img.Name)..."
  Invoke-WebRequest -Uri $img.Url -OutFile $outFile
}

Write-Host "Done. Images saved to $target"
