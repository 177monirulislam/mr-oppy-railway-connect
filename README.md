# Railway Status Service

This is a minimal Railway-ready Node.js service.

## Deploy
1. Create a new GitHub repository and upload these files.
2. In Railway, create a new project and deploy from that repository.
3. Railway will detect the Dockerfile and build the service.
4. Open the generated public domain and visit `/health` or `/status`.

## Important limitation
This service only provides health and uptime status. It does not execute, modify,
or remotely control `MR OPPY OB56 V4.apk`, Android apps, or Free Fire gameplay.
