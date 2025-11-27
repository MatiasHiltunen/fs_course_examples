import grpc
from laskin_pb2_grpc import LaskinStub
from laskin_pb2 import LaskuKysely

def run():
    channel = grpc.insecure_channel("localhost:50051")

    stub = LaskinStub(channel)

    while True:
        print("Syötä kaksi kokonaislukua yhteenlaskua varten: ")
        
        eka = input("eka: ")
        toka = input("toka: ")

        request = LaskuKysely(eka=int(eka), toka=int(toka))

        response = stub.LaskeYhteen(request)

        print(f"tulos: {response.tulos}")

if __name__ == "__main__":
    run()