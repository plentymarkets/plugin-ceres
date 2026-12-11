<template>
    <div class="altcha-wrapper my-3" data-altcha>
        <altcha-widget
            v-if="isLoaded"
            ref="widget"
            :challenge="challengeUrl"
            :language="language"
            name="altchaWidget"
            auto="onload"
            display="invisible"
            @verified="onVerified"
            @expired="onExpired"
            @statechange="onStateChange">
        </altcha-widget>
        <input type="hidden" name="altcha" :value="payload">
    </div>
</template>

<script>
import NotificationService from "../../services/NotificationService";
import TranslationService from "../../services/TranslationService";

let widgetScript = null;

/**
 * The widget is a prebuilt ES module that is copied to resources/js/dist by `npm run build:altcha`. It is loaded
 * as a plain script, as webpack 4 cannot parse its syntax, and only once, on pages that have the component.
 */
function loadWidgetScript()
{
    if (!widgetScript)
    {
        widgetScript = new Promise((resolve, reject) =>
        {
            const script = document.createElement("script");

            script.type = "module";
            script.src = window.__loadPluginChunk(App.publicPath + "altcha.min.js");
            script.onload = resolve;
            script.onerror = reject;
            document.head.appendChild(script);
        });
    }

    return widgetScript;
}

/**
 * ALTCHA proof-of-work captcha (https://altcha.org). The challenge is issued by the
 * shop-api microservice; the solved payload is submitted as the form field `altcha`
 * and verified server side.
 */
export default {
    name: "altcha",

    data()
    {
        return {
            isLoaded: false,
            payload: ""
        };
    },

    computed:
    {
        challengeUrl()
        {
            return "/rest/storefront/shop/altcha/challenge";
        },

        language()
        {
            return (App.language || "en").substring(0, 2);
        }
    },

    mounted()
    {
        loadWidgetScript().then(() =>
        {
            this.isLoaded = true;
        }).catch(() =>
        {
            widgetScript = null;
            NotificationService.error(TranslationService.translate("Ceres::Template.contactAltchaLoadFailed"));
        });

        document.addEventListener("altchaReset", this.renew);
    },

    beforeDestroy()
    {
        document.removeEventListener("altchaReset", this.renew);
    },

    methods:
    {
        onVerified(event)
        {
            this.payload = (event.detail && event.detail.payload) || "";
        },

        onStateChange(event)
        {
            if (event.detail && event.detail.state !== "verified")
            {
                this.payload = "";
            }
        },

        onExpired()
        {
            this.renew();
        },

        /**
         * Challenges are single use and expire, so a new one is requested after expiry and after every submission.
         */
        renew()
        {
            this.payload = "";

            const widget = this.$refs.widget;

            if (widget && typeof widget.reset === "function")
            {
                widget.reset();
                widget.verify();
            }
        }
    }
};
</script>
