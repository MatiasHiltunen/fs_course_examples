# GRPC Esimerkki

## Aloitus

### Kehitysympäristö

1. Luo python virtuaaliympäristö
- python -m venv .venv
2. Aktivoi virtuaaliympäristö
- .venv\Scripts\activate
3. Asenna paketit
- pip install -r requirements.txt

### Python koodin generointi .proto tiedoston mukaisesti

Tämä tehdään aina uudelleen jos .proto tiedostoihin on tullut muutoksia.

- python -m grpc_tools.protoc -I./protos --python_out=. --pyi_out=. --grpc_python_out=. ./protos/laskin.proto

### Käynnistys koodigeneroimisen jälkeen

Server:
- python laskin_server.py

Client:
- python laskin_client.py


