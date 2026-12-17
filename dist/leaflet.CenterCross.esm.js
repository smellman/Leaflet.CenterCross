/*
	Leaflet.CenterCross 0.1.0, a plugin that adds cross image on center to Leaflet powered maps.
	Original program is developed by Geospatial Information Authority of Japan.
	(c) 2015, Taro Matsuzawa and Geospatial Information Authority of Japan

	https://github.com/smellman/Leaflet.CenterCross
	https://leafletjs.com
	Original: https://github.com/gsi-cyberjapan/gsimaps
*/
import * as L from "leaflet";
// src/CenterCross.js
const iconUrl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAjCAYAAAAe2bNZAAAAAXNSR0IArs4c6QAAAAZiS0dEAP8A/wD/oL2nkwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAHVJREFUWMPt1rENgDAMRNEPi3gERmA0RmAERgmjsAEjhMY0dOBIWHCWTulOL5UN8VmACpRoUdcAU1v19SQaYYQRRhhhhMmIMV//9WGuG/xudmA6C+YApGUGgNF1b0KKjithhBFGGGGE+Rtm9XfL8CHzS8340hzaXWaR1yQVAAAAAABJRU5ErkJggg==";
var CenterCross = class extends L.Layer {
	constructor(options) {
		super();
		L.Util.setOptions(this, options);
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
		this.marker = new L.Marker(center, {
			icon: new L.Icon({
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
if (L.version.startsWith("1.")) CenterCross.prototype.options = Object.create(L.Layer.prototype.options);
CenterCross.mergeOptions({ visible: true });
// src/CenterCrossControl.js
var CenterCrossControl = class extends L.Control {
	onAdd(map) {
		const container = L.DomUtil.create("div", "leaflet-center-cross leaflet-bar");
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
		const link = L.DomUtil.create("a", "leaflet-center-cross-toggle", container);
		link.innerHTML = this.options.toggleText;
		link.href = "#";
		link.title = this.options.toggleTitle;
		L.DomEvent.disableClickPropagation(link);
		L.DomEvent.on(link, "click", L.DomEvent.stop);
		L.DomEvent.on(link, "click", this._toggle, this);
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
if (L.version.startsWith("1.")) CenterCrossControl.prototype.options = Object.create(L.Control.prototype.options);
CenterCrossControl.mergeOptions({
	position: "topleft",
	toggleText: "C",
	toggleTitle: "Toggle Center Cross",
	show: false
});
export { CenterCross, CenterCrossControl };
