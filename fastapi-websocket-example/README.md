# fastapi-auth-example

## Aloitus

Kloonaa projekti koneellesi

1. Tee virtuaaliympäristö

>python -m venv .venv

2. Aktivoi venv

> .\\.venv\Scripts\activate

3. Asenna paketit

>pip install -r .\requirements.txt

4. Käynnistä projekti

>uvicorn main:app --reload

- Palvelimen ja portin avaaminen lähiverkkoon:
>uvicorn main:app --reload --host 0.0.0.0
