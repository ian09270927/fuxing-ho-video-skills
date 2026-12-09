$taskNodeArguments = $args
$taskPreviousPath = $env:PATH
$taskPreviousFontConfig = $env:FONTCONFIG_FILE
try {
    $env:PATH = 'C:\Program Files\Git\bin;' + $env:PATH
    $env:FONTCONFIG_FILE = (Join-Path $PSScriptRoot 'windows-fonts.conf').Replace('\', '/')
    & node @taskNodeArguments
    $taskNodeExit = $LASTEXITCODE
} finally {
    $env:PATH = $taskPreviousPath
    $env:FONTCONFIG_FILE = $taskPreviousFontConfig
}
exit $taskNodeExit
