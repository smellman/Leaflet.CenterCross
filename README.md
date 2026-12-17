# Leaflet.CenterCross

Leaflet.CenterCross, a plugin that adds cross image on center to Leaflet powered maps.

Original program is developed by Geospatial Information Authority of Japan.

https://github.com/gsi-cyberjapan/gsimaps

# Supported Leaflet versions

|Leaflet|API|Build|
|-------|---|-----|
|2.0 (2.0.0-beta.6 or later)|`new CenterCross()`, `new CenterCrossControl()`|`dist/leaflet.CenterCross.esm.js`|
|1.9 (1.9.4 or later)|`L.centerCross()`, `L.control.centerCross()`|`dist/leaflet.CenterCross.js`|

# How to use

## Leaflet 2

Install from npm

```
pnpm add leaflet@2.0.0-beta.6 leaflet-center-cross
```

or load the modules with an import map.

```html
<script type="importmap">
  {
    "imports": {
      "leaflet": "https://unpkg.com/leaflet@2.0.0-beta.6/dist/leaflet.js",
      "leaflet-center-cross": "https://unpkg.com/leaflet-center-cross@0.2.0/dist/leaflet.CenterCross.esm.js"
    }
  }
</script>
```

Add follow code:

```javascript
import {LeafletMap} from 'leaflet';
import {CenterCrossControl} from 'leaflet-center-cross';

const map = new LeafletMap('map', {center: [-37.7772, 175.2756], zoom: 15});
new CenterCrossControl().addTo(map);
```

If your page uses the global build of Leaflet 2 (`leaflet-global.js`), load `dist/leaflet.CenterCross.js` after it and use `new L.CenterCross()` and `new L.CenterCrossControl()`.

## Leaflet 1.9

Include javascript after Leaflet.

```html
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
<script src="https://unpkg.com/leaflet-center-cross@0.2.0/dist/leaflet.CenterCross.js"></script>
```

Add follow code:

```javascript
var control = L.control.centerCross();
map.addControl(control);
```

## Upgrading from 0.0.x

`import 'leaflet-center-cross'` no longer adds the plugin to the global `L`. Import the classes instead, or import the script build, which needs a global `L`:

```javascript
import 'leaflet-center-cross/dist/leaflet.CenterCross.js';
```

# CenterCrossControl

CenterCross control provides toggle switch of center cross.

```javascript
// Leaflet 2
new CenterCrossControl({show: true, position: 'topright'}).addTo(map);

// Leaflet 1.9
L.control.centerCross({show: true, position: 'topright'}).addTo(map);
```

## Options

|Option|Type|Default|Description|
|------|----|-------|-----------|
|position|String|'topleft'|See [Control Positions](https://leafletjs.com/reference.html#control-position)|
|toggleText|String|'C'|control's text (HTML)|
|toggleTitle|String|'Toggle Center Cross'|control's title, show on mouse over in control like tooltip|
|show|Boolean|false|If true, show center cross when the control is added|

# CenterCross

Used to put center cross object in center of the map.

```javascript
// Leaflet 2
new CenterCross().addTo(map);

// Leaflet 1.9
L.centerCross().addTo(map);
```

## Options

|Option|Type|Default|Description|
|------|----|-------|-----------|
|visible|Boolean|true|If true, adds center cross to the map.|

## Methods

It also has the methods of [Layer](https://leafletjs.com/reference.html#layer), such as `addTo` and `remove`.

|Method|Returns|Description|
|------|-------|-----------|
|getVisible()|Boolean|Returns true if center cross shows in the map.|
|setVisible(< Boolean > *on*)|this|Updates visible status|

# Development

This project uses [pnpm](https://pnpm.io/) and [Rolldown](https://rolldown.rs/).

```
pnpm install
pnpm run build
```

The build writes to `dist`, which is not committed. The pages in `example` use the files in `dist`, so run the build first. Open them through a local web server, because browsers don't load modules from `file://`.

## Release

1. Update `version` in `package.json` and the unpkg URLs in this file, and merge the change into `master`.
2. Push a tag with the same version, such as `v0.2.0`. The [release workflow](.github/workflows/release.yml) stages it on npm with [trusted publishing](https://docs.npmjs.com/trusted-publishers).
3. Approve the version in the "Staged Packages" tab on npmjs.com, or with `npm stage approve <stage-id>`. It is public only after this [approval](https://docs.npmjs.com/staged-publishing), which needs 2FA.
