@echo off
title CineFlix
cd /d "%~dp0frontend"
call npm.cmd run app
pause