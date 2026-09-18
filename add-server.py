import sqlite3
from RFID import read_rfid

url = input("Spotify album URL: ")

parts = url.split("/")

album_id = parts[4]

album = input("Album: ")

artist = input("Artist: ")

print("Please place NFC tag...")
uid = read_rfid()

number = input("Number tag: ")

print("Sending to database...")


connection = sqlite3.connect("spotify.db")
cursor = connection.cursor()
    
cursor.execute("""
    INSERT INTO albums (api_ID, album, artist)
    VALUES (?, ?, ?)
     """, (album_id, album, artist))

cursor.execute("""
    INSERT INTO tags (uid, album_id)
    VALUES (?,?)
    """, (uid, number))

connection.commit()
connection.close()