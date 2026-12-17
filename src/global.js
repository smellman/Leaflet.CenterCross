// Entry of the <script> build: adds the plugin to the global L.
import {version} from '../package.json';
import {CenterCross, CenterCrossControl} from './index.js';

const L = window.L;

L.CenterCross = CenterCross;
L.CenterCrossControl = CenterCrossControl;

// Leaflet 2 has no factory functions, so the classic API exists only on 1.x
if (L.version.startsWith('1.')) {
	L.centerCrossVersion = version;

	L.centerCross = options => new CenterCross(options);
	L.Control.CenterCross = CenterCrossControl;
	L.control.centerCross = options => new CenterCrossControl(options);

	// Keep L.CenterCross.extend({...}) working: 1.x subclasses call initialize()
	// instead of the constructor, and inherit only the own statics of their parent
	CenterCross.prototype.initialize = function (options) {
		L.Util.setOptions(this, options);
	};
	for (const cls of [CenterCross, CenterCrossControl]) {
		const {extend, include, mergeOptions, addInitHook} = cls;
		Object.assign(cls, {extend, include, mergeOptions, addInitHook});
	}
}
