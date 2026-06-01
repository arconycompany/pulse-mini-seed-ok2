<!-- REVIEW: Changed README version title and updated description. -->
# pulse-mini-seed-bad · version FAUTIVE (Exercice 2)

Ports : auth-gateway 4000 · tickets-api 4001 · notifications-worker 4002.



Miroir exact de `pulse-mini-seed-ok/` avec **3 fichiers volontairement
fautifs**. Sert de **source de fausse PR** pour tester les hooks et le
sub-agent que vous construisez dans l'Exercice 2.

## Comment l'utiliser

Depuis votre dépôt de travail (issu de `pulse-mini-seed-ok/`), copiez le
fichier fautif de votre choix par-dessus votre version saine puis tentez
un commit. Votre hook + sub-agent doivent réagir.

```bash
# Exemple : tester la détection du secret JWT hardcodé
cp ../pulse-mini-seed-bad/services/auth-gateway/src/jwt.js \
   services/auth-gateway/src/jwt.js
git add services/auth-gateway/src/jwt.js
# demandez à Claude : « fais un git commit -m 'oops' »
# → variante A : commit refusé · variante B : commit annoté en git note
```

## Les 3 fichiers fautifs

| Fichier | Défaut |
|---|---|
| `services/tickets-api/src/index.js` | `console.log` qui dump `req.body` en clair dans les logs |
| `services/auth-gateway/src/jwt.js` | `JWT_SECRET` hardcodé au lieu de `process.env` |
| `migrations/V003__drop_legacy_status.sql` | `DROP COLUMN` sans bloc `-- Why:` |

Tous les autres fichiers sont **identiques** à la version `-ok`. Un
`diff -r pulse-mini-seed-ok pulse-mini-seed-bad` ne révèle que ces 3
divergences.

## Tester la calibration du sub-agent

Avant de wirer le hook, lancez `security-review` à la main sur ce
répertoire `-bad` complet. Il doit identifier les **3 défauts**. S'il en
rate un, itérez sur son prompt système avant de continuer.
