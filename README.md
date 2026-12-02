# Wunju Store - Shopify
## Inlämningsuppgift 1, utveckling mot ehandelsplattform.

#### https://shopifie-teststore.myshopify.com

### Förhandsvisning dev (CLI)
shopify theme dev --nodelete

### Varför jag valde Shopify
Mina motiv är inte särskilt avancerade- jag valde att jobba med shopify dels för att jag tidigare arbetat med WordPress, men också att *tid* har spelat in i mitt val: då shopify introducerades först i kursen = mer tid, och jag känner att jag behöver detta för att propert kunna förstå och jämföra nya koncept som introduceras. Jag lär mig hellre fler kontraster mellan få system, än tvärt om- samtidigt kommer jag *titta* på Woo/BigCommerce och försöka förstå hur grunderna likar/skiljer sig. 

### Egen API-integration
Jag har valt att integrera frankfurters valuta-omväxlar-API i detta projekt.

### Hur jag märker handelsplattformarna liknar/skiljer sig åt

#### Kodspråk
Shopify: HTML, Liquid, CSS (t.ex "{% ... %}")
WP + WooCommerce: PHP (t.ex "<?php ... ?>") samt HTML-mallar med blockmarkering.
BigCommerce: Handlebars, snarlik Liquid (t.ex "{{...}}")

#### Layout
Shopify: Gemensam layout omsluter sidmallarnas innehåll.
Alla mallar, layouten, CSS och JS utgör själva temat.
WP + WooCommerce: Temat innehåller sidmallar
BigCommerce: