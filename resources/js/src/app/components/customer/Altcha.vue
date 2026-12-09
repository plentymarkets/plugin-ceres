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
            @verified.native="onVerified"
            @expired.native="onExpired"
            @statechange.native="onStateChange">
        </altcha-widget>
        <input type="hidden" name="altcha" :value="payload">
    </div>
</template>

<script>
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
        // The widget is only needed on pages with a form, so it is loaded on demand.
        import(/* webpackChunkName: "altcha" */ "altcha").then(() =>
        {
            this.isLoaded = true;
        });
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
            this.payload = "";

            // Challenges are single use and expire, so request and solve a new one.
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
