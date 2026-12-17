import * as L from 'leaflet';
import {CenterCross} from './CenterCross.js';

export class CenterCrossControl extends L.Control {

	onAdd(map) {
		const container = L.DomUtil.create('div', 'leaflet-center-cross leaflet-bar');

		this._toggleButton = this._createButton(container);
		// Reuse the layer, so that setPosition() keeps the current visibility
		this._centerCross ??= new CenterCross({visible: this.options.show});
		this._centerCross.addTo(map);
		this._updateButton();

		return container;
	}

	onRemove() {
		this._centerCross.remove();
	}

	_createButton(container) {
		const link = L.DomUtil.create('a', 'leaflet-center-cross-toggle', container);
		link.innerHTML = this.options.toggleText;
		link.href = '#';
		link.title = this.options.toggleTitle;

		L.DomEvent.disableClickPropagation(link);
		L.DomEvent.on(link, 'click', L.DomEvent.stop);
		L.DomEvent.on(link, 'click', this._toggle, this);

		return link;
	}

	_toggle() {
		this._centerCross.setVisible(!this._centerCross.getVisible());
		this._updateButton();
	}

	_updateButton() {
		this._toggleButton.classList.toggle('leaflet-disabled', this._centerCross.getVisible());
	}
}

// See CenterCross.js
if (L.version.startsWith('1.')) {
	CenterCrossControl.prototype.options = Object.create(L.Control.prototype.options);
}
CenterCrossControl.mergeOptions({
	position: 'topleft',
	toggleText: 'C',
	toggleTitle: 'Toggle Center Cross',
	show: false
});
