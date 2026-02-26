# Description
Run k6 load tests within a docker container

The "tests" are linked to a corresponding directory in the docker container.
Updates to these files are live synced to the docker container.

## Domain configuration
The load tester needs to make requests from inside its docker container to the local machine.
We cannot use "127.0.0.1" or "localhost" as the target address because that address points to inside the docker container.
We need to use an address that indicates that the target is on the host machine. This is different between linux and mac.
- Linux: 172.0.0.1
- macOS: host.docker.internal

Specify whether to use the linux or mac host using an environment variable.
- ```cp sample.env .env```
- set `HOST_OS` to `LINUX` or `MAC`

[host machine configuration reference](https://dev.to/iamrj846/connecting-to-the-host-machines-localhost-from-a-docker-container-a-practical-guide-nc4)

## Target setup
Follow the setup instructions for the project that will be load tested

The basemap test scenario will target the tileserver docker container (Port 8080) of the basemap server.

**Note** The tileserver container in the basemap server repository is configured to only expose host "127.0.0.1". This is for production deployments, where only the server itself should have access to the tilerserver. When doing local load testing, it might be necessary to temporarily remove "127.0.0.1" from the compose.yaml, allowing other hosts to access it.

## Scenarios

The scenarios were created from manual use of ZoLa in the browser. In the developer tools, the network requests were filtered to those made against the basemap server. The har file was then downloaded and the requests were extracted, with the hosts replaced with either the Linux or Mac version.

## Commands
see all available commands
```bash
docker compose run --rm k6 help
```

check the parameters of a test
```bash
docker compose run --rm k6 inspect /tests/basemap.js
```

run a test
```bash
docker compose run --rm k6 run /tests/basemap.js
```
