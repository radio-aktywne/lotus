---
slug: /config
title: Configuration
---

## Environment variables

You can configure the app at runtime using various environment variables:

- `LOTUS__APIS__ICANHAZDADJOKE__HOST` -
  host of the icanhazdadjoke API
  (default: `icanhazdadjoke.com`)
- `LOTUS__APIS__ICANHAZDADJOKE__PATH` -
  path of the icanhazdadjoke API
  (default: ``)
- `LOTUS__APIS__ICANHAZDADJOKE__PORT` -
  port of the icanhazdadjoke API
  (default: ``)
- `LOTUS__APIS__ICANHAZDADJOKE__SCHEME` -
  scheme of the icanhazdadjoke API
  (default: `https`)
- `LOTUS__APIS__PELICAN__HOST` -
  host of the pelican API
  (default: `localhost`)
- `LOTUS__APIS__PELICAN__PATH` -
  path of the pelican API
  (default: ``)
- `LOTUS__APIS__PELICAN__PORT` -
  port of the pelican API
  (default: `10200`)
- `LOTUS__APIS__PELICAN__SCHEME` -
  scheme of the pelican API
  (default: `http`)
- `LOTUS__DEBUG` -
  enable debug mode
  (default: `true`)
- `LOTUS__IDENTITY__USERS__DEBUG__ID` -
  identifier of the debug user
  (default: `debug`)
- `LOTUS__IDENTITY__USERS__DEBUG__TRAITS__LOCALES__PREFERRED` -
  preferred locale of the debug user
  (default: ``)
- `LOTUS__IDENTITY__USERS__DEBUG__TRAITS__NAMES__DISPLAY` -
  display name of the debug user
  (default: `Debug User`)
- `LOTUS__IDENTITY__USERS__DEBUG__TRAITS__PICTURES__PROFILE__URL` -
  profile picture URL of the debug user
  (default: ``)
- `LOTUS__LOCALIZATION__LOCALES__DEFAULT` -
  locale to use when neither the user's preferred locale
  nor the locales accepted by the client are supported
  (default: `pl`)
- `LOTUS__SERVER__HOST` -
  host to run the server on
  (default: `0.0.0.0`)
- `LOTUS__SERVER__PORT` -
  port to run the server on
  (default: `10230`)
- `LOTUS__URLS__ORCHID__HOST` -
  host of the public URL of the orchid app
  (default: `localhost`)
- `LOTUS__URLS__ORCHID__PATH` -
  path of the public URL of the orchid app
  (default: ``)
- `LOTUS__URLS__ORCHID__PORT` -
  port of the public URL of the orchid app
  (default: `20120`)
- `LOTUS__URLS__ORCHID__SCHEME` -
  scheme of the public URL of the orchid app
  (default: `http`)
- `LOTUS__URLS__SUNFLOWER__HOST` -
  host of the public URL of the sunflower app
  (default: `localhost`)
- `LOTUS__URLS__SUNFLOWER__PATH` -
  path of the public URL of the sunflower app
  (default: ``)
- `LOTUS__URLS__SUNFLOWER__PORT` -
  port of the public URL of the sunflower app
  (default: `30000`)
- `LOTUS__URLS__SUNFLOWER__SCHEME` -
  scheme of the public URL of the sunflower app
  (default: `http`)
