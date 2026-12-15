# Wunju Store - Shopify
## Inlämningsuppgift 1, utveckling mot ehandelsplattform.

#### https://shopifie-teststore.myshopify.com

### Förhandsvisning dev (CLI)
shopify theme dev --nodelete

### Varför jag valde Shopify
Mina motiv är inte särskilt avancerade- jag valde att jobba med shopify dels för att jag tidigare arbetat med WordPress, men också att *tid* har spelat in i mitt val: då shopify introducerades först i kursen = mer tid, och jag känner att jag behöver detta för att propert kunna förstå och jämföra nya koncept som introduceras. Jag lär mig hellre fler kontraster mellan få system, än tvärt om- samtidigt kommer jag *titta* på Woo/BigCommerce och försöka förstå hur grunderna likar/skiljer sig. 

### Egen API-integration
Jag har integrerat Frankfurters valuta-API för att visa priser i SEK,
EUR och USD. Valutavalet sparas i webbläsaren och omräknade priser är
uppskattningar- betalningen sker fortfarande i svenska kronor.

### GA4, GTM
Google Analytics 4 är kopplat genom Google Tag Manager.
Koden startar analysen när shopify tillåter statistik utifrån
butikens inställningar och kundens cookieval.