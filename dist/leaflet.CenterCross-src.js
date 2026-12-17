/*
	Leaflet.CenterCross 0.2.0, a plugin that adds cross image on center to Leaflet powered maps.
	Original program is developed by Geospatial Information Authority of Japan.
	(c) 2015, Taro Matsuzawa and Geospatial Information Authority of Japan

	https://github.com/smellman/Leaflet.CenterCross
	https://leafletjs.com
	Original: https://github.com/gsi-cyberjapan/gsimaps
*/
(function(leaflet) {
	// \0rolldown/runtime.js
	var __create = Object.create;
	var __defProp = Object.defineProperty;
	var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
	var __getOwnPropNames = Object.getOwnPropertyNames;
	var __getProtoOf = Object.getPrototypeOf;
	var __hasOwnProp = Object.prototype.hasOwnProperty;
	var __copyProps = (to, from, except, desc) => {
		if (from && typeof from === "object" || typeof from === "function") {
			for (let key of __getOwnPropNames(from)) if (!__hasOwnProp.call(to, key) && key !== except) {
				desc = __getOwnPropDesc(from, key);
				__defProp(to, key, {
					get: desc && desc.get && !desc.configurable ? desc.get : () => from[key],
					enumerable: !desc || desc.enumerable
				});
			}
		}
		return to;
	};
	var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(isNodeMode || !mod || !mod.__esModule || !__hasOwnProp.call(mod, "default") ? __defProp(target, "default", {
		value: mod,
		enumerable: true
	}) : target, mod));
	leaflet = __toESM(leaflet, 1);
	// package.json
	var version = "0.2.0";
	// src/CenterCross.js
	const iconUrl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAjCAYAAAAe2bNZAAAAAXNSR0IArs4c6QAAAAZiS0dEAP8A/wD/oL2nkwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAHVJREFUWMPt1rENgDAMRNEPi3gERmA0RmAERgmjsAEjhMY0dOBIWHCWTulOL5UN8VmACpRoUdcAU1v19SQaYYQRRhhhhMmIMV//9WGuG/xudmA6C+YApGUGgNF1b0KKjithhBFGGGGE+Rtm9XfL8CHzS8340hzaXWaR1yQVAAAAAABJRU5ErkJggg==";
	var CenterCross = class extends leaflet.Layer {
		constructor(options) {
			super();
			leaflet.Util.setOptions(this, options);
		}
		getEvents() {
			return { move: this.refresh };
		}
		onAdd() {
			this.refresh();
		}
		onRemove() {
			this._removeMarker();
		}
		refresh() {
			if (!this._map) return;
			if (!this.options.visible) {
				this._removeMarker();
				return;
			}
			const center = this._map.getCenter();
			if (this.marker) {
				this.marker.setLatLng(center);
				return;
			}
			this.marker = new leaflet.Marker(center, {
				icon: new leaflet.Icon({
					iconUrl,
					iconSize: [32, 32],
					iconAnchor: [16, 16]
				}),
				interactive: false,
				keyboard: false,
				alt: "",
				opacity: .8
			}).addTo(this._map);
		}
		setVisible(on) {
			this.options.visible = on;
			this.refresh();
			return this;
		}
		getVisible() {
			return this.options.visible;
		}
		_removeMarker() {
			this.marker?.remove();
			this.marker = null;
		}
	};
	if (leaflet.version.startsWith("1.")) CenterCross.prototype.options = Object.create(leaflet.Layer.prototype.options);
	CenterCross.mergeOptions({ visible: true });
	// src/CenterCrossControl.js
	var CenterCrossControl = class extends leaflet.Control {
		onAdd(map) {
			const container = leaflet.DomUtil.create("div", "leaflet-center-cross leaflet-bar");
			this._toggleButton = this._createButton(container);
			this._centerCross ??= new CenterCross({ visible: this.options.show });
			this._centerCross.addTo(map);
			this._updateButton();
			return container;
		}
		onRemove() {
			this._centerCross.remove();
		}
		_createButton(container) {
			const link = leaflet.DomUtil.create("a", "leaflet-center-cross-toggle", container);
			link.innerHTML = this.options.toggleText;
			link.href = "#";
			link.title = this.options.toggleTitle;
			leaflet.DomEvent.disableClickPropagation(link);
			leaflet.DomEvent.on(link, "click", leaflet.DomEvent.stop);
			leaflet.DomEvent.on(link, "click", this._toggle, this);
			return link;
		}
		_toggle() {
			this._centerCross.setVisible(!this._centerCross.getVisible());
			this._updateButton();
		}
		_updateButton() {
			this._toggleButton.classList.toggle("leaflet-disabled", this._centerCross.getVisible());
		}
	};
	if (leaflet.version.startsWith("1.")) CenterCrossControl.prototype.options = Object.create(leaflet.Control.prototype.options);
	CenterCrossControl.mergeOptions({
		position: "topleft",
		toggleText: "C",
		toggleTitle: "Toggle Center Cross",
		show: false
	});
	// src/global.js
	const L = window.L;
	L.CenterCross = CenterCross;
	L.CenterCrossControl = CenterCrossControl;
	if (L.version.startsWith("1.")) {
		L.centerCrossVersion = version;
		L.centerCross = (options) => new CenterCross(options);
		L.Control.CenterCross = CenterCrossControl;
		L.control.centerCross = (options) => new CenterCrossControl(options);
		CenterCross.prototype.initialize = function(options) {
			L.Util.setOptions(this, options);
		};
		for (const cls of [CenterCross, CenterCrossControl]) {
			const { extend, include, mergeOptions, addInitHook } = cls;
			Object.assign(cls, {
				extend,
				include,
				mergeOptions,
				addInitHook
			});
		}
	}
})(L);
