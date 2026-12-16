# Startite · Claude Starter Kit (français)

> **Vous débutez ? Commencez par le site : [startite.pages.dev](https://startite.pages.dev)** (en anglais pour l'instant).
> Vous choisissez ce que Claude doit faire, et vous recevez un seul prompt qui installe Claude Code pour vous, sur Mac, Windows ou Linux.
> Gratuit, sans compte, sans pistage. Le code du site est dans [`site/`](site/).

[![Startite : choisissez ce que Claude doit faire, puis recevez un seul prompt qui installe Claude Code pour vous](docs/demo.gif)](https://startite.pages.dev)

**Ce qui se passe après le collage :** une vraie session de Claude Code sous Windows, accélérée. Claude vérifie le dossier, construit l'espace de travail, lit le profil apporté de ChatGPT, pose quelques questions avec une réponse prête pour chacune, écrit la feuille de route, fait le premier save et allume la barre d'état.

![Une vraie session de Claude Code, accélérée : Claude construit l'espace d'un débutant à partir du prompt Startite](docs/setup.gif)

La suite de cette page est le kit qui accompagne le livre.

Tout ce qu'il faut copier-coller en lisant le **Handbook for New Claude Users**.

Le livre explique. Cette page, c'est là où l'on **copie**. (Copier un long prompt depuis un PDF casse les retours à la ligne et les guillemets. Depuis ici, non.)

> Le livre et les prompts sont pour l'instant en anglais. La version française est la prochaine traduction prévue ([feuille de route](docs/ROADMAP.md)). Claude, lui, vous répondra en français si vous lui écrivez en français.

## GitHub en trois phrases

GitHub est un site où l'on range des dossiers de fichiers, surtout du code, pour les partager.
Chaque dossier s'appelle un **dépôt** (« repository », ou « repo »). Vous êtes dans l'un d'eux.
Pas besoin de compte pour lire ou copier quoi que ce soit ici. Il n'en faudra un que plus tard, pour mettre un site en ligne.

## Copier un fichier

1. Cliquez sur le nom du fichier ci-dessous.
2. Cliquez sur le bouton **Copy raw file** (deux carrés superposés, en haut à droite du fichier).
3. Collez-le là où le livre vous le dit.

## Ce qu'il y a dedans

| Dossier | À quoi ça sert | Quand |
|---|---|---|
| `guide/` | Le livre en PDF (éditions Mac, Windows et Linux) | Commencez ici |
| `1-setup/` | Les prompts qui construisent votre base et apprennent à Claude qui vous êtes | Partie 4 |
| `2-status-bar/` | La commande d'une ligne pour votre barre d'état | Partie 5 |
| `3-missions/` | Vos trois premières missions | Partie 6 |
| `4-stacks/` | Les outils à ajouter selon ce que vous voulez faire | Partie 6 |
| `5-skills/` | Quatre petits skills pour débutants : des questions avant de construire, des schémas à la place des longs textes, des leçons courtes pour apprendre un sujet, et `/lvlup`, un petit bilan qui suggère quoi ajouter | Quand vous lancez un projet |
| `CHEATSHEET.md` | Une page avec tout ce qui compte | À garder ouverte |
| `handbook/` | La source du livre, pour le corriger, le traduire ou le personnaliser | Si vous êtes curieux |

## Dans quel ordre

1. Installer Claude Code (livre, partie 2). `claude` introuvable ensuite ? → `1-setup/0-IF-CLAUDE-IS-NOT-FOUND.md`
2. `1-setup/1-IMPORT-FROM-CHATGPT.md` → à coller dans ChatGPT ou Gemini, copiez la réponse
3. `1-setup/2-SETUP-PROMPT.md` → à coller dans Claude Code
4. `2-status-bar/STATUS-BAR.md`
5. Choisissez une mission dans `3-missions/`

## Bloqué ?

Demandez d'abord à Claude : décrivez ce que vous voyez, collez l'erreur. Il est très bon pour ça.
Toujours bloqué ? Écrivez à **contact@kernel.today**.

## Vous aidez quelqu'un à démarrer ?

Vous pouvez lui imprimer un exemplaire du livre **écrit pour lui** : son prénom dans la dédicace, sa ville et ses passions dans les exemples, votre contact sur la page d'aide. Copiez `handbook/editions/example-sam.json`, changez les phrases, puis lancez `python build.py --edition son-prenom.local.json`. Détails dans [CONTRIBUTING.md](CONTRIBUTING.md).

## Contribuer

Vous avez bloqué quelque part ? C'est l'information la plus utile : ouvrez une issue avec le formulaire **I'm stuck**. Corrections, traductions et nouvelles missions sont bienvenues, voir [CONTRIBUTING.md](CONTRIBUTING.md).

## Licence

Livre, prompts et textes : [CC BY 4.0](LICENSE) (partagez et adaptez en citant « Claude Starter Kit by Kernel »). Scripts de fabrication : [MIT](LICENSE-CODE). Photos : licence Unsplash, créditées à la fin du livre.

*Projet indépendant, ni conçu ni approuvé par Anthropic. Claude et Claude Code sont des marques d'Anthropic.*
