import * as L from 'leaflet';

const iconUrl = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACMAAAAjCAYAAAAe2bNZAAAAAXNSR0IArs4c6QAAAAZiS0dEAP8A/wD/oL2nkwAAAAlwSFlzAAALEwAACxMBAJqcGAAAAHVJREFUWMPt1rENgDAMRNEPi3gERmA0RmAERgmjsAEjhMY0dOBIWHCWTulOL5UN8VmACpRoUdcAU1v19SQaYYQRRhhhhMmIMV//9WGuG/xudmA6C+YApGUGgNF1b0KKjithhBFGGGGE+Rtm9XfL8CHzS8340hzaXWaR1yQVAAAAAABJRU5ErkJggg==';

export class CenterCross extends L.Layer {

	constructor(options) {
		super();
		L.Util.setOptions(this, options);
	}

	getEvents() {
		return {move: this.refresh};
	}

	onAdd() {
		this.refresh();
	}

	onRemove() {
		this._removeMarker();
	}

	refresh() {
		if (!this._map) { return; }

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
			alt: '',
			opacity: 0.8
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
}

// Leaflet 1.x keeps default options on the prototype. Without its own copy,
// mergeOptions would change the defaults of every L.Layer.
if (L.version.startsWith('1.')) {
	CenterCross.prototype.options = Object.create(L.Layer.prototype.options);
}
CenterCross.mergeOptions({visible: true});
