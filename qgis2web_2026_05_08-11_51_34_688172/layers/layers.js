var wms_layers = [];

var format_ROADS_0 = new ol.format.GeoJSON();
var features_ROADS_0 = format_ROADS_0.readFeatures(json_ROADS_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ROADS_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ROADS_0.addFeatures(features_ROADS_0);
var lyr_ROADS_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ROADS_0, 
                style: style_ROADS_0,
                popuplayertitle: 'ROADS',
                interactive: true,
                title: '<img src="styles/legend/ROADS_0.png" /> ROADS'
            });
var format_PARKINGSPACES_1 = new ol.format.GeoJSON();
var features_PARKINGSPACES_1 = format_PARKINGSPACES_1.readFeatures(json_PARKINGSPACES_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PARKINGSPACES_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARKINGSPACES_1.addFeatures(features_PARKINGSPACES_1);
var lyr_PARKINGSPACES_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARKINGSPACES_1, 
                style: style_PARKINGSPACES_1,
                popuplayertitle: 'PARKING SPACES',
                interactive: true,
                title: '<img src="styles/legend/PARKINGSPACES_1.png" /> PARKING SPACES'
            });
var format_GRADUATIONAREA_2 = new ol.format.GeoJSON();
var features_GRADUATIONAREA_2 = format_GRADUATIONAREA_2.readFeatures(json_GRADUATIONAREA_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GRADUATIONAREA_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GRADUATIONAREA_2.addFeatures(features_GRADUATIONAREA_2);
var lyr_GRADUATIONAREA_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GRADUATIONAREA_2, 
                style: style_GRADUATIONAREA_2,
                popuplayertitle: 'GRADUATION AREA',
                interactive: true,
                title: '<img src="styles/legend/GRADUATIONAREA_2.png" /> GRADUATION AREA'
            });
var format_PARKINGSPACES_3 = new ol.format.GeoJSON();
var features_PARKINGSPACES_3 = format_PARKINGSPACES_3.readFeatures(json_PARKINGSPACES_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PARKINGSPACES_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PARKINGSPACES_3.addFeatures(features_PARKINGSPACES_3);
var lyr_PARKINGSPACES_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PARKINGSPACES_3, 
                style: style_PARKINGSPACES_3,
                popuplayertitle: 'PARKING SPACES',
                interactive: true,
                title: '<img src="styles/legend/PARKINGSPACES_3.png" /> PARKING SPACES'
            });
var format_BOUNDARY_4 = new ol.format.GeoJSON();
var features_BOUNDARY_4 = format_BOUNDARY_4.readFeatures(json_BOUNDARY_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BOUNDARY_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BOUNDARY_4.addFeatures(features_BOUNDARY_4);
var lyr_BOUNDARY_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BOUNDARY_4, 
                style: style_BOUNDARY_4,
                popuplayertitle: 'BOUNDARY',
                interactive: true,
                title: '<img src="styles/legend/BOUNDARY_4.png" /> BOUNDARY'
            });

lyr_ROADS_0.setVisible(true);lyr_PARKINGSPACES_1.setVisible(true);lyr_GRADUATIONAREA_2.setVisible(true);lyr_PARKINGSPACES_3.setVisible(true);lyr_BOUNDARY_4.setVisible(true);
var layersList = [lyr_ROADS_0,lyr_PARKINGSPACES_1,lyr_GRADUATIONAREA_2,lyr_PARKINGSPACES_3,lyr_BOUNDARY_4];
lyr_ROADS_0.set('fieldAliases', {'id': 'id', 'ROADS': 'ROADS', });
lyr_PARKINGSPACES_1.set('fieldAliases', {'id': 'id', 'GROUNDS': 'GROUNDS', });
lyr_GRADUATIONAREA_2.set('fieldAliases', {'id': 'id', 'MAIN GROUN': 'MAIN GROUN', });
lyr_PARKINGSPACES_3.set('fieldAliases', {'id': 'id', 'PARKING LO': 'PARKING LO', });
lyr_BOUNDARY_4.set('fieldAliases', {'id': 'id', 'BOUNDARY': 'BOUNDARY', });
lyr_ROADS_0.set('fieldImages', {'id': 'TextEdit', 'ROADS': 'TextEdit', });
lyr_PARKINGSPACES_1.set('fieldImages', {'id': 'TextEdit', 'GROUNDS': '', });
lyr_GRADUATIONAREA_2.set('fieldImages', {'id': 'TextEdit', 'MAIN GROUN': 'TextEdit', });
lyr_PARKINGSPACES_3.set('fieldImages', {'id': 'TextEdit', 'PARKING LO': 'TextEdit', });
lyr_BOUNDARY_4.set('fieldImages', {'id': 'TextEdit', 'BOUNDARY': 'TextEdit', });
lyr_ROADS_0.set('fieldLabels', {'id': 'no label', 'ROADS': 'header label - visible with data', });
lyr_PARKINGSPACES_1.set('fieldLabels', {'id': 'no label', 'GROUNDS': 'header label - visible with data', });
lyr_GRADUATIONAREA_2.set('fieldLabels', {'id': 'no label', 'MAIN GROUN': 'header label - visible with data', });
lyr_PARKINGSPACES_3.set('fieldLabels', {'id': 'header label - visible with data', 'PARKING LO': 'no label', });
lyr_BOUNDARY_4.set('fieldLabels', {'id': 'header label - visible with data', 'BOUNDARY': 'header label - visible with data', });
lyr_BOUNDARY_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});