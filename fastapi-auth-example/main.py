from datetime import datetime, timedelta

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from jose import JWTError, jwt
from passlib.context import CryptContext
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

# Tämä esimerkki pohjautuu FastAPI:n OAuth2 dokumentaatioon:
# https://fastapi.tiangolo.com/tutorial/security/oauth2-jwt/

# Huom! Älä koskaan säilytä salaisuuksia suoraan koodissa! 
# ks. https://api-kurssi.frostbit.fi/tehtavat/fastapi.html#ymparistomuuttujat 
SECRET_KEY = "09d25e094faa6ca2556c818166b7a9563b93f7099f6f0f4caa6cf63b88e8d3e7"
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

fake_users_db = {
    "testaaja": {
        "username": "testaaja",
        "full_name": "Testi Testaaja",
        "email": "testaaja@test.com",
        "hashed_password": "$2b$12$2ma7rhbBGNGOutFn/J2XG.qdINJH9eq.QLpZ5BnP47QqUktg8mevq",
        "disabled": False,
    }
}


class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: str | None = None

class User(BaseModel):
    username: str
    email: str | None = None
    full_name: str | None = None
    disabled: bool | None = None

class UserInDB(User):
    hashed_password: str

class NewUser(User):
    password: str

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def verify_password(plain_password, hashed_password):
    # Tarkistetaan täsmääkö annettu selväkielinen salasana tiivisteeseen.
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    # Muutetaan selväkielinen salasana tiivisteeksi jota ei ole mahdollista kääntää takaisin selväkieliseksi
    return pwd_context.hash(password)

def get_user(db, username: str):
    # Funktio tarkistaa että löytyykö käyttäjä "tietokannasta" ja palauttaa käyttäjän tiedot jos löytyy.
    if username in db:
        user_dict = db[username]
        return UserInDB(**user_dict)

def authenticate_user(fake_db, username: str, password: str):
    # Tarkistetaan löytyykö käyttäjää "tietokannasta"
    user = get_user(fake_db, username)
    if not user:
        return False
    # Tarkistetaan että täsmääkö annettu selväkielinen salasana tiivisteeseen, 
    # joka on tallennettu käyttäjälle "tietokantaan". Jos salasana täsmää, palautetaan funktiosta käyttäjä, muutoin False.
    if not verify_password(password, user.hashed_password):
        return False
    return user


def create_access_token(data: dict, expires_delta: timedelta | None = None):

    # Data dictissä on käyttäjänimi {"sub": "esimerkki-nimi"}
    to_encode = data.copy()

    # Asetetaan tokenille aikaleima mihin saakka token on voimassa
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=15)

    # Lisätään claimeihin vanhenemisen aikaleima
    to_encode.update({"exp": expire})

    # Luodaan uusi JWT token claimien, salaisuuden ja käyttettävän salausalgoritmin mukaan
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)

    # Palautetaan JWT token
    return encoded_jwt


async def get_current_user(token: str = Depends(oauth2_scheme)):
    
    # Tunnistautumisvirhe asetetaan muuttujaan jotta sitä voidaan käyttää myöhemmin useammassa paikassa
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Tunnistautumistietojen tarkistaminen epäonnistui",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    try:
        # JWT tokenin purkaminen, varmistaa että "clamit" ovat aitoja eli dataa ei ole muutettu clientin toimesta
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        # Otetaan käyttäjätunnus JWT tokenin sisällöstä
        username: str = payload.get("sub")
    
        if username is None:
            raise credentials_exception
        # Lisätään käyttäjänimi tokendata objektiin
        token_data = TokenData(username=username)
    except JWTError:
        # Jos JWT:n purkaminen epäonnistuu, nostetaan tunnistautumisvirhe
        raise credentials_exception
    
    # Tarkistetaan löytyykö JWT claimeistä saadulla käyttäjänimellä myös "tietokannasta" käyttäjää
    user = get_user(fake_users_db, username=token_data.username)
    
    if user is None:
        raise credentials_exception
    return user

# Depends suorittaa sille parametrina annetun funktion ja asettaa palautetun arvon argumenttiin.
async def get_current_active_user(current_user: User = Depends(get_current_user)):
    # Tarkistetaan onko käyttäjätili aktiivinen
    if current_user.disabled:
        raise HTTPException(status_code=400, detail="Käyttäjätili ei ole käytössä")
    return current_user


@app.post("/token", response_model=Token)
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends()):

    # Käyttäjän kirjaaminen sisään
    user = authenticate_user(fake_users_db, form_data.username, form_data.password)
    
    # Jos käyttäjänimeä ei saatu, tiedetään että tunnistautuminen on epäonnistunut
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Käyttäjänimi tai salasana on väärin",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Asetetaan tokenin voimassaoloaika
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    # Luodaan JWT token.
    # Asetetaan claimeihin "sub" arvoksi käyttäjänimi minkä 
    # perusteella voidaan myöhemmin varmentaa token kuuluvaksi hänelle
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )

    return {"access_token": access_token, "token_type": "bearer"}

@app.post("/users")
def create_user(user:NewUser):

    if user.username in fake_users_db: 
        raise HTTPException(
            status_code=409,
            detail="Käyttäjänimi on jo olemassa"
        )

    
    fake_users_db[user.username] = {
        "username": user.username,
        "full_name": user.full_name,
        "email": user.email,
        "hashed_password": get_password_hash(user.password),
        "disabled": False,
    }

    return {"msg": f"Kiitos rekisteröitymisestä {user.full_name}, nyt voit kirjautua sisään."}

@app.get("/users")
def get_users():
    return fake_users_db


@app.get("/users/me/", response_model=User)
async def read_users_me(current_user: User = Depends(get_current_active_user)):
    return current_user


@app.get("/users/me/items/")
async def read_own_items(current_user: User = Depends(get_current_active_user)):
    return [{"item_id": "Foo", "owner": current_user.username}]