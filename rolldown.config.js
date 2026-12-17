import {defineConfig} from 'rolldown';
import pkg from './package.json' with {type: 'json'};

const postBanner = `/*
	Leaflet.CenterCross ${pkg.version}, a plugin that adds cross image on center to Leaflet powered maps.
	Original program is developed by Geospatial Information Authority of Japan.
	(c) 2015, Taro Matsuzawa and Geospatial Information Authority of Japan

	https://github.com/smellman/Leaflet.CenterCross
	https://leafletjs.com
	Original: https://github.com/gsi-cyberjapan/gsimaps
*/`;

const common = {
	external: ['leaflet'],
	transform: {target: 'es2022'}
};

const script = {format: 'iife', globals: {leaflet: 'L'}, postBanner};

export default defineConfig([
	{
		...common,
		input: 'src/index.js',
		output: {file: 'dist/leaflet.CenterCross.esm.js', format: 'esm', postBanner}
	},
	{
		...common,
		input: 'src/global.js',
		output: [
			{...script, file: 'dist/leaflet.CenterCross-src.js'},
			{...script, file: 'dist/leaflet.CenterCross.js', minify: true, comments: false}
		]
	}
]);
