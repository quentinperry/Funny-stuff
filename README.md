# Funny-stuff
Games, projects, random stuff

🔗 Site en ligne : https://quentinperry.github.io/Funny-stuff/

📚 Histoires pour les 2–6 ans : https://quentinperry.github.io/Funny-stuff/histoires/

🏰 Guide de visite du château de Pau : https://quentinperry.github.io/Funny-stuff/chateau-de-pau/

### Audioguide du château de Pau
Le bouton « Écouter » lit des MP3 pré-générés avec Voxtral TTS (voix naturelle, `voxtral-mini-tts-3-0`, voix française par défaut `voice_592`), sans repli vers la voix robotique du navigateur. Les fichiers sont dans `chateau-de-pau/audio/<etape>-<adulte|enfant>.mp3`. Le service worker contourne le cache HTTP pour déployer rapidement les mises à jour et conserve une copie locale pour une lecture hors ligne.

Pour régénérer après une modification des textes dans `chateau-de-pau/data.js` :
```bash
cd chateau-de-pau
MISTRAL_API_KEY=... node generate-audio.mjs          # n'ajoute que les fichiers manquants
MISTRAL_API_KEY=... node generate-audio.mjs --force  # régénère tout
# Voix/modèle surchargeables : VOXTRAL_VOICE, VOXTRAL_MODEL
```
