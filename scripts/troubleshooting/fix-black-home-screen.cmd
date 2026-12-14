@echo off
:::: Reference: https://community.adobe.com/t5/photoshop-ecosystem-discussions/how-to-troubleshoot-black-home-screen-issues-in-photoshop-quick-tip/td-p/12815735

:::: Run as administrator, AveYo: ps\vbs version
1>nul 2>nul fltmc || (
	set "_=call "%~dpfx0" %*" & powershell -nop -c start cmd -args '/d/x/r',$env:_ -verb runas || (
	>"%temp%\Elevate.vbs" echo CreateObject^("Shell.Application"^).ShellExecute "%~dpfx0", "%*" , "", "runas", 1
	>nul "%temp%\Elevate.vbs" & del /q "%temp%\Elevate.vbs" )
	exit /b)

setlocal EnableExtensions
set "baseDir=C:\Program Files\Common Files\Adobe"
set "sourceFolder=%baseDir%\UXP"

tasklist /FI "IMAGENAME eq Photoshop.exe" /NH 2>nul | find /I "Photoshop.exe" >nul
if not errorlevel 1 (
	echo [ERROR] Adobe Photoshop is currently running. Please close Photoshop completely and run this script again.
	pause
	exit /b 1
)

if not exist "%sourceFolder%\" (
	echo [INFO] UXP folder was not found at "%sourceFolder%".
	if exist "%baseDir%\UXP.old" (
		echo [INFO] Backup folder "%baseDir%\UXP.old" already exists. No changes were made.
	)
	pause
	exit /b 0
)

set "backupName=UXP.old"
set /a suffix=1

:check_backup
if not exist "%baseDir%\%backupName%" goto do_rename
set /a suffix+=1
set "backupName=UXP.old.%suffix%"
goto check_backup

:do_rename
echo Renaming "%sourceFolder%" to "%backupName%"...
ren "%sourceFolder%" "%backupName%"
if errorlevel 1 (
	echo [ERROR] Failed to rename UXP folder. Make sure all Adobe processes are closed and try again.
	pause
	exit /b 1
)

echo [OK] Renamed successfully to "%baseDir%\%backupName%".
pause
exit /b 0
