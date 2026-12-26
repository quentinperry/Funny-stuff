# Funny-stuff
Games, projects, random stuff

🔗 Site en ligne : https://quentinperry.github.io/Funny-stuff/

📚 Histoires pour les 2–6 ans : https://quentinperry.github.io/Funny-stuff/histoires/

🏰 Guide de visite du château de Pau : https://quentinperry.github.io/Funny-stuff/chateau-de-pau/

### Audioguide du château de Pau
Le bouton « Écouter » lit des MP3 pré-générés avec Voxtral TTS (voix naturelle, `voxtral-mini-tts-3-0`, voix française par défaut `voice_592`), sans repli sur la voix du navigateur. Ils peuvent être téléchargés depuis l'accueil du guide pour une écoute hors connexion. Les fichiers sont dans `chateau-de-pau/audio/<etape>-<adulte|enfant>.mp3`.

Pour régénérer après une modification des textes dans `chateau-de-pau/data.js` :
```bash
cd chateau-de-pau
MISTRAL_API_KEY=... node generate-audio.mjs          # ne refait que les pistes dont le texte a changé
MISTRAL_API_KEY=... node generate-audio.mjs --force  # régénère tout
node generate-audio.mjs --textes                      # affiche les textes lus, sans clé
# Voix/modèle surchargeables : VOXTRAL_VOICE, VOXTRAL_MODEL
```
