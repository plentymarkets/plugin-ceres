(window["webpackJsonp"] = window["webpackJsonp"] || []).push([[29],{

/***/ "./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/index.js?!./resources/js/src/app/components/customer/Altcha.vue?vue&type=script&lang=js&":
/*!************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/src/app/components/customer/Altcha.vue?vue&type=script&lang=js& ***!
  \************************************************************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! core-js/modules/es.promise.js */ "./node_modules/core-js/modules/es.promise.js");
/* harmony import */ var core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_promise_js__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! core-js/modules/es.object.to-string.js */ "./node_modules/core-js/modules/es.object.to-string.js");
/* harmony import */ var core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(core_js_modules_es_object_to_string_js__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _services_NotificationService__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/NotificationService */ "./resources/js/src/app/services/NotificationService.js");
/* harmony import */ var _services_TranslationService__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/TranslationService */ "./resources/js/src/app/services/TranslationService.js");


//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//


var widgetScript = null;
/**
 * The widget is a prebuilt ES module that is copied to resources/js/dist by `npm run build:altcha`. It is loaded
 * as a plain script, as webpack 4 cannot parse its syntax, and only once, on pages that have the component.
 */

function loadWidgetScript() {
  if (!widgetScript) {
    widgetScript = new Promise(function (resolve, reject) {
      var script = document.createElement("script");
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


/* harmony default export */ __webpack_exports__["default"] = ({
  name: "altcha",
  data: function data() {
    return {
      isLoaded: false,
      payload: ""
    };
  },
  computed: {
    challengeUrl: function challengeUrl() {
      return "/rest/storefront/shop/altcha/challenge";
    },
    language: function language() {
      return (App.language || "en").substring(0, 2);
    }
  },
  mounted: function mounted() {
    var _this = this;

    loadWidgetScript().then(function () {
      _this.isLoaded = true;
    }).catch(function () {
      widgetScript = null;
      _services_NotificationService__WEBPACK_IMPORTED_MODULE_2__["default"].error(_services_TranslationService__WEBPACK_IMPORTED_MODULE_3__["default"].translate("Ceres::Template.contactAltchaLoadFailed"));
    });
    document.addEventListener("altchaReset", this.renew);
  },
  beforeDestroy: function beforeDestroy() {
    document.removeEventListener("altchaReset", this.renew);
  },
  methods: {
    onVerified: function onVerified(event) {
      this.payload = event.detail && event.detail.payload || "";
    },
    onStateChange: function onStateChange(event) {
      if (event.detail && event.detail.state !== "verified") {
        this.payload = "";
      }
    },
    onExpired: function onExpired() {
      this.renew();
    },

    /**
     * Challenges are single use and expire, so a new one is requested after expiry and after every submission.
     */
    renew: function renew() {
      this.payload = "";
      var widget = this.$refs.widget;

      if (widget && typeof widget.reset === "function") {
        widget.reset();
        widget.verify();
      }
    }
  }
});

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/src/app/components/customer/Altcha.vue?vue&type=template&id=6e856002&":
/*!**************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/vue-loader/lib??vue-loader-options!./resources/js/src/app/components/customer/Altcha.vue?vue&type=template&id=6e856002& ***!
  \**************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "div",
    { staticClass: "altcha-wrapper my-3", attrs: { "data-altcha": "" } },
    [
      _vm.isLoaded
        ? _c("altcha-widget", {
            ref: "widget",
            attrs: {
              challenge: _vm.challengeUrl,
              language: _vm.language,
              name: "altchaWidget",
              auto: "onload",
              display: "invisible"
            },
            on: {
              verified: _vm.onVerified,
              expired: _vm.onExpired,
              statechange: _vm.onStateChange
            }
          })
        : _vm._e(),
      _vm._v(" "),
      _c("input", {
        attrs: { type: "hidden", name: "altcha" },
        domProps: { value: _vm.payload }
      })
    ],
    1
  )
}
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ "./resources/js/src/app/components/customer/Altcha.vue":
/*!*************************************************************!*\
  !*** ./resources/js/src/app/components/customer/Altcha.vue ***!
  \*************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Altcha_vue_vue_type_template_id_6e856002___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./Altcha.vue?vue&type=template&id=6e856002& */ "./resources/js/src/app/components/customer/Altcha.vue?vue&type=template&id=6e856002&");
/* harmony import */ var _Altcha_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./Altcha.vue?vue&type=script&lang=js& */ "./resources/js/src/app/components/customer/Altcha.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport *//* harmony import */ var _node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _Altcha_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _Altcha_vue_vue_type_template_id_6e856002___WEBPACK_IMPORTED_MODULE_0__["render"],
  _Altcha_vue_vue_type_template_id_6e856002___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "resources/js/src/app/components/customer/Altcha.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "./resources/js/src/app/components/customer/Altcha.vue?vue&type=script&lang=js&":
/*!**************************************************************************************!*\
  !*** ./resources/js/src/app/components/customer/Altcha.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_index_js_vue_loader_options_Altcha_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/babel-loader/lib!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./Altcha.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js!./node_modules/vue-loader/lib/index.js?!./resources/js/src/app/components/customer/Altcha.vue?vue&type=script&lang=js&");
/* empty/unused harmony star reexport */ /* harmony default export */ __webpack_exports__["default"] = (_node_modules_babel_loader_lib_index_js_node_modules_vue_loader_lib_index_js_vue_loader_options_Altcha_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__["default"]); 

/***/ }),

/***/ "./resources/js/src/app/components/customer/Altcha.vue?vue&type=template&id=6e856002&":
/*!********************************************************************************************!*\
  !*** ./resources/js/src/app/components/customer/Altcha.vue?vue&type=template&id=6e856002& ***!
  \********************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Altcha_vue_vue_type_template_id_6e856002___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../node_modules/vue-loader/lib??vue-loader-options!./Altcha.vue?vue&type=template&id=6e856002& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/vue-loader/lib/index.js?!./resources/js/src/app/components/customer/Altcha.vue?vue&type=template&id=6e856002&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Altcha_vue_vue_type_template_id_6e856002___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_node_modules_vue_loader_lib_index_js_vue_loader_options_Altcha_vue_vue_type_template_id_6e856002___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ })

}]);
//# sourceMappingURL=ceres-client-29.js.map