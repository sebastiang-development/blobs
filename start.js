// Startseite ohne Sprache: schickt je nach Browsersprache ins deutsche oder englische Wiki.
'use strict';
location.replace((navigator.language || 'en').toLowerCase().startsWith('de') ? 'de/' : 'en/');
