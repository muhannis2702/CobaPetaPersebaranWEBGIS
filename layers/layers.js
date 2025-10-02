var wms_layers = [];


        var lyr_ESRIWorldImagery_0 = new ol.layer.Tile({
            'title': 'ESRI World Imagery',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_PERSEBARANBMKAMPUSTEMBALANG_1 = new ol.format.GeoJSON();
var features_PERSEBARANBMKAMPUSTEMBALANG_1 = format_PERSEBARANBMKAMPUSTEMBALANG_1.readFeatures(json_PERSEBARANBMKAMPUSTEMBALANG_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PERSEBARANBMKAMPUSTEMBALANG_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PERSEBARANBMKAMPUSTEMBALANG_1.addFeatures(features_PERSEBARANBMKAMPUSTEMBALANG_1);
var lyr_PERSEBARANBMKAMPUSTEMBALANG_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PERSEBARANBMKAMPUSTEMBALANG_1, 
                style: style_PERSEBARANBMKAMPUSTEMBALANG_1,
                popuplayertitle: 'PERSEBARAN BM KAMPUS TEMBALANG',
                interactive: true,
                title: '<img src="styles/legend/PERSEBARANBMKAMPUSTEMBALANG_1.png" /> PERSEBARAN BM KAMPUS TEMBALANG'
            });

lyr_ESRIWorldImagery_0.setVisible(true);lyr_PERSEBARANBMKAMPUSTEMBALANG_1.setVisible(true);
var layersList = [lyr_ESRIWorldImagery_0,lyr_PERSEBARANBMKAMPUSTEMBALANG_1];
lyr_PERSEBARANBMKAMPUSTEMBALANG_1.set('fieldAliases', {'Titik BM': 'Titik BM', 'Grid North': 'Grid North', 'Grid Easti': 'Grid Easti', 'Elevation': 'Elevation', 'FOTO': 'FOTO', 'FOTO 2': 'FOTO 2', 'FOTO 3': 'FOTO 3', 'FOTO 4': 'FOTO 4', });
lyr_PERSEBARANBMKAMPUSTEMBALANG_1.set('fieldImages', {'Titik BM': 'TextEdit', 'Grid North': 'TextEdit', 'Grid Easti': 'TextEdit', 'Elevation': 'TextEdit', 'FOTO': 'ExternalResource', 'FOTO 2': 'ExternalResource', 'FOTO 3': 'ExternalResource', 'FOTO 4': 'ExternalResource', });
lyr_PERSEBARANBMKAMPUSTEMBALANG_1.set('fieldLabels', {'Titik BM': 'inline label - visible with data', 'Grid North': 'inline label - visible with data', 'Grid Easti': 'inline label - visible with data', 'Elevation': 'inline label - visible with data', 'FOTO': 'header label - visible with data', 'FOTO 2': 'header label - visible with data', 'FOTO 3': 'header label - visible with data', 'FOTO 4': 'header label - visible with data', });
lyr_PERSEBARANBMKAMPUSTEMBALANG_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});