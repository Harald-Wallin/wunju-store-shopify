window.Shopify.loadFeatures(
    [{
        name: "consent-tracking-api",
        version: "1.0"
    }],
    (error)=>{

        if (error){
            console.error("Could not load privacy API:", error);
            return;
        }

        let analyticsStarted = false;

        function checkAnalyticsConsent(){

            const allowed = window.Shopify.customerPrivacy.analyticsProcessingAllowed();

            if (allowed && !analyticsStarted){
                analyticsStarted = true;

                window.dataLayer.push({event: "analytics_allowed"});

                console.log("Analytics start requested");
            }

            //hantera om besökaren återkallar statistikvalet
            if (!allowed && analyticsStarted){
                gtag("consent", "update",{
                    analytics_storage: "denied"
                });

                window.location.reload();
            }
        }

        document.addEventListener(
            "visitorConsentCollected",
            checkAnalyticsConsent
        );

        checkAnalyticsConsent();
    }
);